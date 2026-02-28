import { SearchRiseSet, Body, Observer, MakeTime } from "astronomy-engine";
import type { SunriseResult } from "@/types/astronomy";
import {
  LAHIRI_REFERENCE_DATE,
  LAHIRI_REFERENCE_AYANAMSA,
  PRECESSION_PER_YEAR,
} from "./constants";

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

export function calculateLahiriAyanamsa(date: Date): number {
  const yearsSinceReference =
    (date.getTime() - LAHIRI_REFERENCE_DATE.getTime()) / MS_PER_YEAR;
  return LAHIRI_REFERENCE_AYANAMSA + PRECESSION_PER_YEAR * yearsSinceReference;
}

export function convertToUTC(
  year: number,
  month: number,
  day: number,
  time: string,
  timezone: string
): Date {
  const [hours, minutes] = time.split(":").map(Number);

  const offsetMinutes = getTimezoneOffsetMinutesForDate(year, month, day, hours, timezone);
  
  const utcYear = year;
  const utcMonth = month;
  const utcDay = day;
  const utcHours = hours;
  const utcMinutes = minutes - offsetMinutes;
  
  return new Date(Date.UTC(utcYear, utcMonth - 1, utcDay, utcHours, utcMinutes, 0));
}

function getTimezoneOffsetMinutesForDate(
  year: number,
  month: number,
  day: number,
  hour: number,
  timezone: string
): number {
  const jan = new Date(year, 0, 1);
  const jul = new Date(year, 6, 1);
  
  const janOffset = -jan.getTimezoneOffset();
  const julOffset = -jul.getTimezoneOffset();
  
  const isDST = month >= 4 && month <= 9;
  const localOffset = isDST ? Math.max(janOffset, julOffset) : Math.min(janOffset, julOffset);
  
  const targetOffset = getFixedTimezoneOffset(timezone);
  if (targetOffset !== null) {
    return targetOffset;
  }
  
  return localOffset;
}

function getFixedTimezoneOffset(timezone: string): number | null {
  const offsets: Record<string, number> = {
    "Asia/Kolkata": 330,
    "Asia/Calcutta": 330,
    "Asia/Mumbai": 330,
    "Asia/Delhi": 330,
    "Asia/Chennai": 330,
    "IST": 330,
    "UTC": 0,
    "GMT": 0,
  };
  
  return offsets[timezone] ?? null;
}

export function getTimezoneOffsetMinutes(date: Date, timezone: string): number {
  const utcDate = new Date(date.toLocaleString("en-US", { timeZone: "UTC" }));
  const tzDate = new Date(date.toLocaleString("en-US", { timeZone: timezone }));
  return (tzDate.getTime() - utcDate.getTime()) / (1000 * 60);
}

function tryGetSunrise(
  observer: Observer,
  astroTime: ReturnType<typeof MakeTime>
): Date | null {
  try {
    const event = SearchRiseSet(Body.Sun, observer, +1, astroTime, 1);
    return event?.date ?? null;
  } catch {
    return null;
  }
}

export function calculateSunrise(
  date: Date,
  lat: number,
  lng: number,
  timezone: string
): SunriseResult {
  const observer = new Observer(lat, lng, 0);
  const offsetMinutes = getTimezoneOffsetMinutes(date, timezone);
  
  const startOfDayLocal = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    0,
    0,
    0
  );
  const startOfDayUTC = new Date(
    startOfDayLocal.getTime() - offsetMinutes * 60 * 1000
  );

  const astroTime = MakeTime(startOfDayUTC);
  const sunriseDate = tryGetSunrise(observer, astroTime);

  if (sunriseDate) {
    return { sunrise: sunriseDate, isFallback: false };
  }

  const fallbackSunrise = new Date(
    startOfDayLocal.getTime() + 6 * 60 * 60 * 1000
  );
  const fallbackUTC = new Date(
    fallbackSunrise.getTime() - offsetMinutes * 60 * 1000
  );

  return { sunrise: fallbackUTC, isFallback: true };
}

export function normalizeLongitude(longitude: number): number {
  let normalized = longitude % 360;
  if (normalized < 0) normalized += 360;
  return normalized;
}

export function degreesToDMS(degrees: number): string {
  const d = Math.floor(degrees);
  const mFloat = (degrees - d) * 60;
  const m = Math.floor(mFloat);
  const s = Math.round((mFloat - m) * 60);
  return `${d}°${m}'${s}"`;
}
