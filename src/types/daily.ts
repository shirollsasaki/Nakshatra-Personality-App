export type TipCategory = "career" | "relationships" | "health" | "finance" | "personal";

export type VibeCategory = "high_energy" | "creative" | "introspective" | "social" | "challenging";

export interface LuckyHours {
  start: string;
  end: string;
  reason: string;
}

export interface DailyInsight {
  id?: string;
  nakshatraId: number;
  nakshatraName?: string;
  date: string;

  vibe: string;
  vibeEmoji: string;
  vibeScore: number;
  vibeCategory: VibeCategory;

  luckyHours: LuckyHours;

  color: string;
  colorHex: string;
  colorReason: string;

  tip: string;
  tipCategory: TipCategory;

  affirmation: string;

  luckyNumber: number;
  compatibleNakshatras?: number[];
  isFallback?: boolean;
}

export interface DailyInsightDB {
  id: number;
  nakshatra_id: number;
  date: string;
  vibe: string;
  vibe_emoji?: string;
  vibe_score?: number;
  lucky_hours: string | null;
  color: string | null;
  color_hex?: string;
  tip: string | null;
  tip_category?: string;
  affirmation: string | null;
  lucky_number?: number;
}
