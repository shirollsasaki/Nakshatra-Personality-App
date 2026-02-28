export interface City {
  name: string;
  state: string;
  lat: number;
  lng: number;
  timezone: string;
}

export interface BirthDetails {
  year: number;
  month: number;
  day: number;
  time: string;
  timeUnknown: boolean;
  city: City;
}

export interface NakshatraResult {
  nakshatra: number;
  nakshatraName: string;
  nakshatraNameHindi: string;
  pada: number;
  rashi: number;
  rashiName: string;
  rashiNameEnglish: string;
  moonLongitude: number;
  moonLongitudeTropical: number;
  ayanamsaUsed: number;
  calculationTime: string;
}

export interface SunriseResult {
  sunrise: Date;
  isFallback: boolean;
}
