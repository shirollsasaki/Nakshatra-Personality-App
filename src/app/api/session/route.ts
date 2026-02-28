import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface CreateSessionBody {
  deviceFingerprint?: string;
  birthDate?: string;
  birthTime?: string;
  birthTimeUnknown?: boolean;
  birthCity?: string;
  birthLat?: number;
  birthLng?: number;
  nakshatraId?: number;
  nakshatraPada?: number;
}

interface UpdateSessionBody {
  sessionId: string;
  nakshatraId?: number;
  nakshatraPada?: number;
  convertedToUserId?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateSessionBody = await request.json();

    const supabase = createClient();
    const { data, error } = await supabase
      .from("sessions")
      .insert({
        device_fingerprint: body.deviceFingerprint || null,
        birth_date: body.birthDate || null,
        birth_time: body.birthTime || null,
        birth_time_unknown: body.birthTimeUnknown ?? false,
        birth_city: body.birthCity || null,
        birth_lat: body.birthLat || null,
        birth_lng: body.birthLng || null,
        nakshatra_id: body.nakshatraId || null,
        nakshatra_pada: body.nakshatraPada || null,
      })
      .select("id, created_at")
      .single();

    if (error) {
      console.error("Session create error:", error);
      return NextResponse.json(
        { error: "Failed to create session" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { sessionId: data.id, createdAt: data.created_at },
    });
  } catch (error) {
    console.error("Session error:", error);
    return NextResponse.json(
      { error: "Session operation failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body: UpdateSessionBody = await request.json();

    if (!body.sessionId) {
      return NextResponse.json(
        { error: "sessionId is required" },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = {};
    if (body.nakshatraId !== undefined) updateData.nakshatra_id = body.nakshatraId;
    if (body.nakshatraPada !== undefined) updateData.nakshatra_pada = body.nakshatraPada;
    if (body.convertedToUserId) updateData.converted_to_user_id = body.convertedToUserId;

    const supabase = createClient();
    const { error } = await supabase
      .from("sessions")
      .update(updateData)
      .eq("id", body.sessionId);

    if (error) {
      console.error("Session update error:", error);
      return NextResponse.json(
        { error: "Failed to update session" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Session update error:", error);
    return NextResponse.json(
      { error: "Session update failed" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("id");

  if (!sessionId) {
    return NextResponse.json(
      { error: "Session ID required as query param: ?id=xxx" },
      { status: 400 }
    );
  }

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .eq("id", sessionId)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "Session not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Session fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch session" },
      { status: 500 }
    );
  }
}
