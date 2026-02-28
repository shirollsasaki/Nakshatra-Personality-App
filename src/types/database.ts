export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AuthProvider = "google" | "apple" | "anonymous";
export type Language = "hinglish" | "english" | "hindi";

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          auth_provider: AuthProvider | null;
          auth_id: string | null;
          email: string | null;
          name: string | null;
          birth_date: string | null;
          birth_time: string | null;
          birth_time_unknown: boolean;
          birth_city: string | null;
          birth_lat: number | null;
          birth_lng: number | null;
          birth_timezone: string | null;
          nakshatra_id: number | null;
          nakshatra_pada: number | null;
          rashi_id: number | null;
          moon_longitude: number | null;
          language: Language;
          notifications_enabled: boolean;
          notification_time: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          updated_at?: string;
          auth_provider?: AuthProvider | null;
          auth_id?: string | null;
          email?: string | null;
          name?: string | null;
          birth_date?: string | null;
          birth_time?: string | null;
          birth_time_unknown?: boolean;
          birth_city?: string | null;
          birth_lat?: number | null;
          birth_lng?: number | null;
          birth_timezone?: string | null;
          nakshatra_id?: number | null;
          nakshatra_pada?: number | null;
          rashi_id?: number | null;
          moon_longitude?: number | null;
          language?: Language;
          notifications_enabled?: boolean;
          notification_time?: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          updated_at?: string;
          auth_provider?: AuthProvider | null;
          auth_id?: string | null;
          email?: string | null;
          name?: string | null;
          birth_date?: string | null;
          birth_time?: string | null;
          birth_time_unknown?: boolean;
          birth_city?: string | null;
          birth_lat?: number | null;
          birth_lng?: number | null;
          birth_timezone?: string | null;
          nakshatra_id?: number | null;
          nakshatra_pada?: number | null;
          rashi_id?: number | null;
          moon_longitude?: number | null;
          language?: Language;
          notifications_enabled?: boolean;
          notification_time?: string;
        };
      };
      sessions: {
        Row: {
          id: string;
          created_at: string;
          device_fingerprint: string | null;
          birth_date: string | null;
          birth_time: string | null;
          birth_time_unknown: boolean;
          birth_city: string | null;
          birth_lat: number | null;
          birth_lng: number | null;
          nakshatra_id: number | null;
          nakshatra_pada: number | null;
          converted_to_user_id: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          device_fingerprint?: string | null;
          birth_date?: string | null;
          birth_time?: string | null;
          birth_time_unknown?: boolean;
          birth_city?: string | null;
          birth_lat?: number | null;
          birth_lng?: number | null;
          nakshatra_id?: number | null;
          nakshatra_pada?: number | null;
          converted_to_user_id?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          device_fingerprint?: string | null;
          birth_date?: string | null;
          birth_time?: string | null;
          birth_time_unknown?: boolean;
          birth_city?: string | null;
          birth_lat?: number | null;
          birth_lng?: number | null;
          nakshatra_id?: number | null;
          nakshatra_pada?: number | null;
          converted_to_user_id?: string | null;
        };
      };
      compatibility_checks: {
        Row: {
          id: string;
          created_at: string;
          user_id: string | null;
          session_id: string | null;
          person_a_nakshatra: number;
          person_b_nakshatra: number;
          score: number;
          shared: boolean;
          share_platform: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          user_id?: string | null;
          session_id?: string | null;
          person_a_nakshatra: number;
          person_b_nakshatra: number;
          score: number;
          shared?: boolean;
          share_platform?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          user_id?: string | null;
          session_id?: string | null;
          person_a_nakshatra?: number;
          person_b_nakshatra?: number;
          score?: number;
          shared?: boolean;
          share_platform?: string | null;
        };
      };
      events: {
        Row: {
          id: string;
          created_at: string;
          event_type: string;
          user_id: string | null;
          session_id: string | null;
          metadata: Json;
        };
        Insert: {
          id?: string;
          created_at?: string;
          event_type: string;
          user_id?: string | null;
          session_id?: string | null;
          metadata?: Json;
        };
        Update: {
          id?: string;
          created_at?: string;
          event_type?: string;
          user_id?: string | null;
          session_id?: string | null;
          metadata?: Json;
        };
      };
      daily_insights: {
        Row: {
          id: number;
          nakshatra_id: number;
          date: string;
          vibe: string;
          lucky_hours: string | null;
          color: string | null;
          tip: string | null;
          affirmation: string | null;
        };
        Insert: {
          id?: number;
          nakshatra_id: number;
          date: string;
          vibe: string;
          lucky_hours?: string | null;
          color?: string | null;
          tip?: string | null;
          affirmation?: string | null;
        };
        Update: {
          id?: number;
          nakshatra_id?: number;
          date?: string;
          vibe?: string;
          lucky_hours?: string | null;
          color?: string | null;
          tip?: string | null;
          affirmation?: string | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
