// src/types/index.ts

export interface NakshatraProfile {
  id: number;
  name: string;
  nameHindi: string;
  meaning: string;

  // Astronomical
  degreeRange: string;
  rashi: string;
  rulingPlanet: string;
  deity: string;
  symbol: string;
  animalSymbol: string;

  // Characteristics
  element: "Fire" | "Earth" | "Air" | "Water";
  guna: "Sattva" | "Rajas" | "Tamas";
  gana: "Deva" | "Manushya" | "Rakshasa";

  // Personality Content (HINGLISH)
  tagline: string;
  oneLiner: string;

  traits: string[];
  strengths: string[];
  weaknesses: string[];

  loveStyle: string;
  careerFit: string[];

  compatibility: {
    bestMatches: string[];
    goodMatches: string[];
    challenging: string[];
  };

  famousPeople: string[];

  // Visuals
  primaryColor: string;
  gradient: string;
  emoji: string;
}
