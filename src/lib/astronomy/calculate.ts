import { GeoVector, Ecliptic, Body, MakeTime } from "astronomy-engine";
import type { BirthDetails, NakshatraResult } from "@/types/astronomy";
import {
  NAKSHATRA_NAMES,
  NAKSHATRA_NAMES_HINDI,
  RASHI_NAMES,
  RASHI_NAMES_ENGLISH,
  NAKSHATRA_SPAN_DEGREES,
  PADA_SPAN_DEGREES,
  RASHI_SPAN_DEGREES,
} from "./constants";
import {
  calculateLahiriAyanamsa,
  convertToUTC,
  calculateSunrise,
  normalizeLongitude,
} from "./utils";

export function calculateNakshatra(birth: BirthDetails): NakshatraResult {
  let utcDate: Date;

  if (birth.timeUnknown) {
    const birthDate = new Date(birth.year, birth.month - 1, birth.day);
    const sunriseResult = calculateSunrise(
      birthDate,
      birth.city.lat,
      birth.city.lng,
      birth.city.timezone
    );
    utcDate = sunriseResult.sunrise;
  } else {
    utcDate = convertToUTC(
      birth.year,
      birth.month,
      birth.day,
      birth.time,
      birth.city.timezone
    );
  }

  const astroTime = MakeTime(utcDate);
  const moonVector = GeoVector(Body.Moon, astroTime, true);
  const moonEcliptic = Ecliptic(moonVector);

  const tropicalLongitude = moonEcliptic.elon;
  const ayanamsa = calculateLahiriAyanamsa(utcDate);
  const siderealLongitude = normalizeLongitude(tropicalLongitude - ayanamsa);

  const nakshatraIndex = Math.floor(siderealLongitude / NAKSHATRA_SPAN_DEGREES);
  const nakshatra = nakshatraIndex + 1;

  const positionInNakshatra = siderealLongitude % NAKSHATRA_SPAN_DEGREES;
  const pada = Math.min(Math.floor(positionInNakshatra / PADA_SPAN_DEGREES) + 1, 4);

  const rashiIndex = Math.floor(siderealLongitude / RASHI_SPAN_DEGREES);
  const rashi = rashiIndex + 1;

  return {
    nakshatra,
    nakshatraName: NAKSHATRA_NAMES[nakshatraIndex],
    nakshatraNameHindi: NAKSHATRA_NAMES_HINDI[nakshatraIndex],
    pada,
    rashi,
    rashiName: RASHI_NAMES[rashiIndex],
    rashiNameEnglish: RASHI_NAMES_ENGLISH[rashiIndex],
    moonLongitude: siderealLongitude,
    moonLongitudeTropical: tropicalLongitude,
    ayanamsaUsed: ayanamsa,
    calculationTime: utcDate.toISOString(),
  };
}

export function getNakshatraFromLongitude(siderealLongitude: number): {
  nakshatra: number;
  nakshatraName: string;
  pada: number;
} {
  const normalized = normalizeLongitude(siderealLongitude);
  const nakshatraIndex = Math.floor(normalized / NAKSHATRA_SPAN_DEGREES);
  const positionInNakshatra = normalized % NAKSHATRA_SPAN_DEGREES;
  const pada = Math.min(Math.floor(positionInNakshatra / PADA_SPAN_DEGREES) + 1, 4);

  return {
    nakshatra: nakshatraIndex + 1,
    nakshatraName: NAKSHATRA_NAMES[nakshatraIndex],
    pada,
  };
}

export function getRashiFromLongitude(siderealLongitude: number): {
  rashi: number;
  rashiName: string;
  rashiNameEnglish: string;
} {
  const normalized = normalizeLongitude(siderealLongitude);
  const rashiIndex = Math.floor(normalized / RASHI_SPAN_DEGREES);

  return {
    rashi: rashiIndex + 1,
    rashiName: RASHI_NAMES[rashiIndex],
    rashiNameEnglish: RASHI_NAMES_ENGLISH[rashiIndex],
  };
}
