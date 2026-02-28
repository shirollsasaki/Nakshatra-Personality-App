import type {
  DailyInsight,
  LuckyHours,
  TipCategory,
  VibeCategory,
} from "@/types/daily";
import { nakshatras } from "@/content/nakshatras";
import { NAKSHATRA_RULING_PLANETS } from "@/lib/astronomy/constants";
import {
  vibeTemplates,
  vibeEmojis,
  affirmationTemplates,
  affirmationCategories,
  tipTemplates,
  colorsByPlanet,
  luckyHourReasons,
  elementVibes,
  gunaInfluence,
} from "@/content/dailyInsightsTemplates";

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state / 0x7fffffff;
  };
}

function hashDateAndNakshatra(date: string, nakshatraId: number): number {
  const str = `${date}-${nakshatraId}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function pickFromArray<T>(arr: T[], random: () => number): T {
  return arr[Math.floor(random() * arr.length)];
}

function selectVibeCategory(
  element: string,
  dayOfWeek: number,
  random: () => number
): VibeCategory {
  const weights = elementVibes[element]?.vibeWeights || {
    high_energy: 0.2,
    creative: 0.2,
    social: 0.2,
    introspective: 0.2,
    challenging: 0.2,
  };

  const dayModifiers: Record<number, Partial<Record<VibeCategory, number>>> = {
    0: { introspective: 0.1, social: 0.05 },
    1: { high_energy: 0.1, challenging: 0.05 },
    2: { creative: 0.1, social: 0.05 },
    3: { high_energy: 0.05, creative: 0.05 },
    4: { social: 0.1, high_energy: 0.05 },
    5: { social: 0.15, creative: 0.05 },
    6: { introspective: 0.05, creative: 0.1 },
  };

  const modifiers = dayModifiers[dayOfWeek] || {};
  const adjustedWeights: Record<VibeCategory, number> = {
    high_energy: weights.high_energy + (modifiers.high_energy || 0),
    creative: weights.creative + (modifiers.creative || 0),
    social: weights.social + (modifiers.social || 0),
    introspective: weights.introspective + (modifiers.introspective || 0),
    challenging: weights.challenging + (modifiers.challenging || 0),
  };

  const total = Object.values(adjustedWeights).reduce((a, b) => a + b, 0);
  const normalizedWeights = Object.fromEntries(
    Object.entries(adjustedWeights).map(([k, v]) => [k, v / total])
  ) as Record<VibeCategory, number>;

  const rand = random();
  let cumulative = 0;

  for (const [category, weight] of Object.entries(normalizedWeights)) {
    cumulative += weight;
    if (rand <= cumulative) {
      return category as VibeCategory;
    }
  }

  return "high_energy";
}

function generateVibeScore(
  vibeCategory: VibeCategory,
  random: () => number
): number {
  const baseScores: Record<VibeCategory, [number, number]> = {
    high_energy: [7, 10],
    creative: [6, 9],
    social: [6, 9],
    introspective: [5, 8],
    challenging: [3, 6],
  };

  const [min, max] = baseScores[vibeCategory];
  return Math.floor(random() * (max - min + 1)) + min;
}

function generateLuckyHours(
  rulingPlanet: string,
  random: () => number
): LuckyHours {
  const planetHourPreferences: Record<string, number[]> = {
    Sun: [6, 7, 12, 13],
    Moon: [18, 19, 20, 21],
    Mars: [6, 7, 14, 15],
    Mercury: [9, 10, 15, 16],
    Jupiter: [8, 9, 16, 17],
    Venus: [10, 11, 17, 18],
    Saturn: [5, 6, 19, 20],
    Rahu: [12, 13, 0, 1],
    Ketu: [4, 5, 22, 23],
  };

  const preferredHours = planetHourPreferences[rulingPlanet] || [9, 10, 14, 15];
  const startHour = pickFromArray(preferredHours, random);
  const duration = Math.floor(random() * 2) + 2;
  const endHour = (startHour + duration) % 24;

  const formatHour = (h: number) => {
    const period = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 || 12;
    return `${hour12}:00 ${period}`;
  };

  return {
    start: formatHour(startHour),
    end: formatHour(endHour),
    reason: pickFromArray(luckyHourReasons, random),
  };
}

function selectTipCategory(guna: string, random: () => number): TipCategory {
  const preferences =
    gunaInfluence[guna]?.tipPreference || Object.keys(tipTemplates);
  return pickFromArray(preferences, random) as TipCategory;
}

function selectAffirmationCategory(guna: string, random: () => number): string {
  const preferences =
    gunaInfluence[guna]?.affirmationPreference || affirmationCategories;
  return pickFromArray([...preferences], random);
}

function generateLuckyNumber(nakshatraId: number, random: () => number): number {
  const baseNumbers = [1, 2, 3, 5, 7, 8, 9];
  const nakshatraModifier = nakshatraId % 9;
  const randomOffset = Math.floor(random() * 9);
  return ((nakshatraModifier + randomOffset) % 9) + 1;
}

function generateCompatibleNakshatras(
  nakshatraId: number,
  random: () => number
): number[] {
  const compatibles: number[] = [];
  const numCompatible = Math.floor(random() * 2) + 2;

  for (let i = 0; i < numCompatible; i++) {
    const offset = Math.floor(random() * 13) + 1;
    const compatId = ((nakshatraId - 1 + offset) % 27) + 1;
    if (!compatibles.includes(compatId) && compatId !== nakshatraId) {
      compatibles.push(compatId);
    }
  }

  return compatibles;
}

export function generateDailyInsight(
  nakshatraId: number,
  date: string
): DailyInsight {
  const seed = hashDateAndNakshatra(date, nakshatraId);
  const random = seededRandom(seed);

  const nakshatra = nakshatras.find((n) => n.id === nakshatraId);
  if (!nakshatra) {
    throw new Error(`Nakshatra with id ${nakshatraId} not found`);
  }

  const element = nakshatra.element || "Fire";
  const guna = nakshatra.guna || "Rajas";
  const rulingPlanet = NAKSHATRA_RULING_PLANETS[nakshatraId - 1] || "Sun";

  const dateObj = new Date(date);
  const dayOfWeek = dateObj.getDay();

  const vibeCategory = selectVibeCategory(element, dayOfWeek, random);
  const vibe = pickFromArray(vibeTemplates[vibeCategory], random);
  const vibeEmoji = pickFromArray(vibeEmojis[vibeCategory], random);
  const vibeScore = generateVibeScore(vibeCategory, random);

  const luckyHours = generateLuckyHours(rulingPlanet, random);

  const planetColors = colorsByPlanet[rulingPlanet] || colorsByPlanet["Sun"];
  const colorIndex = Math.floor(random() * planetColors.colors.length);
  const color = planetColors.colors[colorIndex];
  const colorHex = planetColors.hexes[colorIndex];
  const colorReason = planetColors.reasons[colorIndex];

  const tipCategory = selectTipCategory(guna, random);
  const tip = pickFromArray(tipTemplates[tipCategory], random);

  const affirmationCategory = selectAffirmationCategory(guna, random);
  const affirmation = pickFromArray(
    affirmationTemplates[affirmationCategory],
    random
  );

  const luckyNumber = generateLuckyNumber(nakshatraId, random);
  const compatibleNakshatras = generateCompatibleNakshatras(nakshatraId, random);

  return {
    nakshatraId,
    nakshatraName: nakshatra.name,
    date,
    vibe,
    vibeEmoji,
    vibeScore,
    vibeCategory,
    luckyHours,
    color,
    colorHex,
    colorReason,
    tip,
    tipCategory,
    affirmation,
    luckyNumber,
    compatibleNakshatras,
  };
}

export function generateWeeklyInsights(
  nakshatraId: number,
  startDate: string
): DailyInsight[] {
  const insights: DailyInsight[] = [];
  const start = new Date(startDate);

  for (let i = 0; i < 7; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];
    insights.push(generateDailyInsight(nakshatraId, dateStr));
  }

  return insights;
}

export function generateAllNakshatrasForDate(date: string): DailyInsight[] {
  return Array.from({ length: 27 }, (_, i) =>
    generateDailyInsight(i + 1, date)
  );
}
