import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { generateDailyInsight } from "@/lib/daily/generate";

const DAYS_AHEAD = 7;
const TOTAL_NAKSHATRAS = 27;

function getDateString(daysFromNow: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split("T")[0];
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = createServiceClient();
    const insights: Array<{
      nakshatra_id: number;
      date: string;
      vibe: string;
      vibe_emoji: string;
      vibe_score: number;
      lucky_hours: string;
      color: string;
      color_hex: string;
      tip: string;
      tip_category: string;
      affirmation: string;
      lucky_number: number;
    }> = [];

    for (let day = 0; day < DAYS_AHEAD; day++) {
      const dateStr = getDateString(day);

      for (let nakshatraId = 1; nakshatraId <= TOTAL_NAKSHATRAS; nakshatraId++) {
        const insight = generateDailyInsight(nakshatraId, dateStr);

        insights.push({
          nakshatra_id: insight.nakshatraId,
          date: insight.date,
          vibe: insight.vibe,
          vibe_emoji: insight.vibeEmoji,
          vibe_score: insight.vibeScore,
          lucky_hours: `${insight.luckyHours.start} - ${insight.luckyHours.end}`,
          color: insight.color,
          color_hex: insight.colorHex,
          tip: insight.tip,
          tip_category: insight.tipCategory,
          affirmation: insight.affirmation,
          lucky_number: insight.luckyNumber,
        });
      }
    }

    const { error } = await supabase.from("daily_insights").upsert(insights, {
      onConflict: "nakshatra_id,date",
      ignoreDuplicates: false,
    });

    if (error) {
      console.error("Supabase upsert error:", error);
      return NextResponse.json(
        {
          success: false,
          error: "Failed to save insights to database",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Generated ${insights.length} daily insights`,
      daysGenerated: DAYS_AHEAD,
      nakshatrasPerDay: TOTAL_NAKSHATRAS,
      dateRange: {
        start: getDateString(0),
        end: getDateString(DAYS_AHEAD - 1),
      },
    });
  } catch (error) {
    console.error("Daily generate error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate daily insights",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
