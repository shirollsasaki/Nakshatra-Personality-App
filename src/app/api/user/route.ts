import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface CreateUserBody {
  authProvider?: "google" | "apple" | "anonymous";
  authId?: string;
  email?: string;
  name?: string;
  birthDate?: string;
  birthTime?: string;
  birthTimeUnknown?: boolean;
  birthCity?: string;
  birthLat?: number;
  birthLng?: number;
  birthTimezone?: string;
  nakshatraId?: number;
  nakshatraPada?: number;
  rashiId?: number;
  moonLongitude?: number;
}

interface UpdateUserBody extends Partial<CreateUserBody> {
  userId: string;
  language?: "hinglish" | "english" | "hindi";
  notificationsEnabled?: boolean;
  notificationTime?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateUserBody = await request.json();

    const supabase = createClient();
    const { data, error } = await supabase
      .from("users")
      .insert({
        auth_provider: body.authProvider || null,
        auth_id: body.authId || null,
        email: body.email || null,
        name: body.name || null,
        birth_date: body.birthDate || null,
        birth_time: body.birthTime || null,
        birth_time_unknown: body.birthTimeUnknown ?? false,
        birth_city: body.birthCity || null,
        birth_lat: body.birthLat || null,
        birth_lng: body.birthLng || null,
        birth_timezone: body.birthTimezone || null,
        nakshatra_id: body.nakshatraId || null,
        nakshatra_pada: body.nakshatraPada || null,
        rashi_id: body.rashiId || null,
        moon_longitude: body.moonLongitude || null,
      })
      .select("id, created_at")
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "User with this auth_id already exists" },
          { status: 409 }
        );
      }
      console.error("User create error:", error);
      return NextResponse.json(
        { error: "Failed to create user" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { userId: data.id, createdAt: data.created_at },
    });
  } catch (error) {
    console.error("User create error:", error);
    return NextResponse.json(
      { error: "User creation failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body: UpdateUserBody = await request.json();

    if (!body.userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = { updated_at: new Date().toISOString() };
    
    if (body.name !== undefined) updateData.name = body.name;
    if (body.email !== undefined) updateData.email = body.email;
    if (body.birthDate !== undefined) updateData.birth_date = body.birthDate;
    if (body.birthTime !== undefined) updateData.birth_time = body.birthTime;
    if (body.birthTimeUnknown !== undefined) updateData.birth_time_unknown = body.birthTimeUnknown;
    if (body.birthCity !== undefined) updateData.birth_city = body.birthCity;
    if (body.birthLat !== undefined) updateData.birth_lat = body.birthLat;
    if (body.birthLng !== undefined) updateData.birth_lng = body.birthLng;
    if (body.birthTimezone !== undefined) updateData.birth_timezone = body.birthTimezone;
    if (body.nakshatraId !== undefined) updateData.nakshatra_id = body.nakshatraId;
    if (body.nakshatraPada !== undefined) updateData.nakshatra_pada = body.nakshatraPada;
    if (body.rashiId !== undefined) updateData.rashi_id = body.rashiId;
    if (body.moonLongitude !== undefined) updateData.moon_longitude = body.moonLongitude;
    if (body.language !== undefined) updateData.language = body.language;
    if (body.notificationsEnabled !== undefined) updateData.notifications_enabled = body.notificationsEnabled;
    if (body.notificationTime !== undefined) updateData.notification_time = body.notificationTime;

    const supabase = createClient();
    const { error } = await supabase
      .from("users")
      .update(updateData)
      .eq("id", body.userId);

    if (error) {
      console.error("User update error:", error);
      return NextResponse.json(
        { error: "Failed to update user" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("User update error:", error);
    return NextResponse.json(
      { error: "User update failed" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("id");
  const authId = request.nextUrl.searchParams.get("authId");

  if (!userId && !authId) {
    return NextResponse.json(
      { error: "Either id or authId query param required" },
      { status: 400 }
    );
  }

  try {
    const supabase = createClient();
    let query = supabase.from("users").select("*");

    if (userId) {
      query = query.eq("id", userId);
    } else if (authId) {
      query = query.eq("auth_id", authId);
    }

    const { data, error } = await query.single();

    if (error || !data) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("User fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
