import { NextRequest, NextResponse } from "next/server";
import { calculateNakshatra } from "@/lib/astronomy/calculate";
import { createClient } from "@/lib/supabase/server";
import type { City } from "@/types/astronomy";

interface CalculateRequestBody {
  date: string;
  year?: number;
  month?: number;
  day?: number;
  time?: string;
  timeUnknown?: boolean;
  city: City;
  saveSession?: boolean;
  deviceFingerprint?: string;
}

function validateCity(city: unknown): city is City {
  if (!city || typeof city !== "object") return false;
  const c = city as Record<string, unknown>;
  return (
    typeof c.name === "string" &&
    typeof c.state === "string" &&
    typeof c.lat === "number" &&
    typeof c.lng === "number" &&
    typeof c.timezone === "string" &&
    c.lat >= -90 &&
    c.lat <= 90 &&
    c.lng >= -180 &&
    c.lng <= 180
  );
}

function validateTime(time: string): boolean {
  const timeRegex = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
  return timeRegex.test(time);
}

interface ParsedDate {
  year: number;
  month: number;
  day: number;
}

function validateDate(dateStr: string): ParsedDate | null {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return null;

  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);

  if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
  if (year < 1900 || year > 2100) return null;
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > 31) return null;

  return { year, month, day };
}

export async function POST(request: NextRequest) {
  try {
    const body: CalculateRequestBody = await request.json();

    if (!body.date) {
      return NextResponse.json(
        { error: "Missing required field: date" },
        { status: 400 }
      );
    }

    if (!body.city) {
      return NextResponse.json(
        { error: "Missing required field: city" },
        { status: 400 }
      );
    }

    const parsedDate = validateDate(body.date);
    if (!parsedDate) {
      return NextResponse.json(
        { error: "Invalid date format or out of range (1900-2100)" },
        { status: 400 }
      );
    }

    if (!validateCity(body.city)) {
      return NextResponse.json(
        { error: "Invalid city data: requires name, state, lat, lng, timezone" },
        { status: 400 }
      );
    }

    const timeUnknown = body.timeUnknown ?? !body.time;
    const time = body.time ?? "06:00";

    if (!timeUnknown && !validateTime(time)) {
      return NextResponse.json(
        { error: "Invalid time format. Expected HH:MM (24-hour)" },
        { status: 400 }
      );
    }

    const result = calculateNakshatra({
      year: parsedDate.year,
      month: parsedDate.month,
      day: parsedDate.day,
      time,
      timeUnknown,
      city: body.city,
    });

    let sessionId: string | null = null;

    if (body.saveSession) {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("sessions")
          .insert({
            device_fingerprint: body.deviceFingerprint || null,
            birth_date: body.date,
            birth_time: timeUnknown ? null : time,
            birth_time_unknown: timeUnknown,
            birth_city: body.city.name,
            birth_lat: body.city.lat,
            birth_lng: body.city.lng,
            nakshatra_id: result.nakshatra,
            nakshatra_pada: result.pada,
          })
          .select("id")
          .single();

        sessionId = data?.id ?? null;
      } catch (dbError) {
        console.error("Session save error:", dbError);
      }
    }

    return NextResponse.json({
      success: true,
      data: result,
      sessionId,
      meta: {
        timeUnknown,
        disclaimer: timeUnknown
          ? "Birth time unknown - sunrise time used. Results may vary."
          : undefined,
      },
    });
  } catch (error) {
    console.error("Calculation error:", error);
    return NextResponse.json(
      { error: "Calculation failed. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      message: "Nakshatra Calculator API",
      usage: "POST with { date, time?, timeUnknown?, city }",
      example: {
        date: "1990-05-15",
        time: "14:30",
        timeUnknown: false,
        city: {
          name: "Mumbai",
          state: "Maharashtra",
          lat: 19.076,
          lng: 72.8777,
          timezone: "Asia/Kolkata",
        },
      },
    },
    { status: 200 }
  );
}
