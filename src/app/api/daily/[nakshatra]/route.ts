import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { NAKSHATRA_NAMES } from "@/lib/astronomy/constants";
import { generateDailyInsight } from "@/lib/daily/generate";
import type { DailyInsight, DailyInsightDB } from "@/types/daily";

function dbToInsight(db: DailyInsightDB, nakshatraName: string): DailyInsight {
  const luckyHoursParts = db.lucky_hours?.split(" - ") || ["9:00 AM", "11:00 AM"];
  
  return {
    id: String(db.id),
    nakshatraId: db.nakshatra_id,
    nakshatraName,
    date: db.date,
    vibe: db.vibe,
    vibeEmoji: db.vibe_emoji || "✨",
    vibeScore: db.vibe_score || 7,
    vibeCategory: "high_energy",
    luckyHours: {
      start: luckyHoursParts[0],
      end: luckyHoursParts[1] || luckyHoursParts[0],
      reason: "Cosmic alignment favors you",
    },
    color: db.color || "Gold",
    colorHex: db.color_hex || "#FFD700",
    colorReason: "Aligned with your ruling planet",
    tip: db.tip || "Take one small step toward your goal today",
    tipCategory: (db.tip_category as DailyInsight["tipCategory"]) || "personal",
    affirmation: db.affirmation || "I am exactly where I need to be",
    luckyNumber: db.lucky_number || 7,
    isFallback: false,
  };
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ nakshatra: string }> }
) {
  try {
    const resolvedParams = await params;
    const nakshatraId = parseInt(resolvedParams.nakshatra, 10);

    if (isNaN(nakshatraId) || nakshatraId < 1 || nakshatraId > 27) {
      return NextResponse.json(
        { error: "Invalid nakshatra ID. Must be 1-27." },
        { status: 400 }
      );
    }

    const today = new Date().toISOString().split("T")[0];
    const nakshatraName = NAKSHATRA_NAMES[nakshatraId - 1];

    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("daily_insights")
        .select("*")
        .eq("nakshatra_id", nakshatraId)
        .eq("date", today)
        .single();

      if (!error && data) {
        return NextResponse.json({
          success: true,
          data: dbToInsight(data as DailyInsightDB, nakshatraName),
        });
      }
    } catch (dbError) {
      console.error("Daily insight DB error:", dbError);
    }

    const generatedInsight = generateDailyInsight(nakshatraId, today);
    
    return NextResponse.json({
      success: true,
      data: {
        ...generatedInsight,
        isFallback: true,
      },
    });
  } catch (error) {
    console.error("Daily insight error:", error);
    return NextResponse.json(
      { error: "Failed to fetch daily insight" },
      { status: 500 }
    );
  }
}
