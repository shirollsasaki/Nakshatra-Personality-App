import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface EventBody {
  eventType: string;
  userId?: string;
  sessionId?: string;
  metadata?: Record<string, unknown>;
}

const VALID_EVENT_TYPES = [
  "page_view",
  "calculate_nakshatra",
  "share_result",
  "share_instagram",
  "share_whatsapp",
  "share_twitter",
  "share_copy_link",
  "share_download",
  "compatibility_check",
  "daily_insight_view",
  "signup_start",
  "signup_complete",
  "login",
  "logout",
  "notification_enable",
  "notification_disable",
  "error",
] as const;

export async function POST(request: NextRequest) {
  try {
    const body: EventBody = await request.json();

    if (!body.eventType) {
      return NextResponse.json(
        { error: "eventType is required" },
        { status: 400 }
      );
    }

    if (!VALID_EVENT_TYPES.includes(body.eventType as (typeof VALID_EVENT_TYPES)[number])) {
      console.warn(`Unknown event type: ${body.eventType}`);
    }

    try {
      const supabase = createClient();
      await supabase.from("events").insert({
        event_type: body.eventType,
        user_id: body.userId || null,
        session_id: body.sessionId || null,
        metadata: body.metadata || {},
      });
    } catch (dbError) {
      console.error("Event tracking DB error:", dbError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Event tracking error:", error);
    return NextResponse.json({ success: false });
  }
}

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  const sessionId = request.nextUrl.searchParams.get("sessionId");
  const eventType = request.nextUrl.searchParams.get("eventType");
  const limit = parseInt(request.nextUrl.searchParams.get("limit") || "50", 10);

  if (!userId && !sessionId) {
    return NextResponse.json({
      message: "Events API",
      usage: "POST { eventType, userId?, sessionId?, metadata? }",
      validEventTypes: VALID_EVENT_TYPES,
    });
  }

  try {
    const supabase = createClient();
    let query = supabase
      .from("events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(Math.min(limit, 100));

    if (userId) query = query.eq("user_id", userId);
    if (sessionId) query = query.eq("session_id", sessionId);
    if (eventType) query = query.eq("event_type", eventType);

    const { data, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch events" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Events fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}
