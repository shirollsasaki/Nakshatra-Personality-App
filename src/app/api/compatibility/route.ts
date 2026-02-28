import { NextRequest, NextResponse } from "next/server";
import { calculateCompatibility } from "@/lib/compatibility";
import { createClient } from "@/lib/supabase/server";

interface CompatibilityRequestBody {
  nakshatraA: number;
  nakshatraB: number;
  userId?: string;
  sessionId?: string;
}

function isValidNakshatra(n: unknown): n is number {
  return typeof n === "number" && n >= 1 && n <= 27 && Number.isInteger(n);
}

export async function POST(request: NextRequest) {
  try {
    const body: CompatibilityRequestBody = await request.json();

    if (!isValidNakshatra(body.nakshatraA)) {
      return NextResponse.json(
        { error: "Invalid nakshatraA: must be integer 1-27" },
        { status: 400 }
      );
    }

    if (!isValidNakshatra(body.nakshatraB)) {
      return NextResponse.json(
        { error: "Invalid nakshatraB: must be integer 1-27" },
        { status: 400 }
      );
    }

    const result = calculateCompatibility(body.nakshatraA, body.nakshatraB);

    try {
      const supabase = createClient();
      await supabase.from("compatibility_checks").insert({
        user_id: body.userId || null,
        session_id: body.sessionId || null,
        person_a_nakshatra: body.nakshatraA,
        person_b_nakshatra: body.nakshatraB,
        score: result.totalScore,
      });
    } catch (dbError) {
      console.error("Compatibility save error:", dbError);
    }

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Compatibility error:", error);
    return NextResponse.json(
      { error: "Compatibility calculation failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Compatibility API",
    usage: "POST with { nakshatraA: 1-27, nakshatraB: 1-27 }",
    example: { nakshatraA: 4, nakshatraB: 17 },
  });
}
