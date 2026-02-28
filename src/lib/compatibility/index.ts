import { NAKSHATRA_NAMES } from "@/lib/astronomy/constants";

export interface CompatibilityResult {
  personA: { nakshatra: number; name: string };
  personB: { nakshatra: number; name: string };
  totalScore: number;
  maxScore: number;
  percentage: number;
  category: "excellent" | "good" | "average" | "challenging";
  breakdown: {
    varna: { score: number; max: number; description: string };
    vashya: { score: number; max: number; description: string };
    tara: { score: number; max: number; description: string };
    yoni: { score: number; max: number; description: string };
    grahaMaitri: { score: number; max: number; description: string };
    gana: { score: number; max: number; description: string };
    bhakoot: { score: number; max: number; description: string };
    nadi: { score: number; max: number; description: string };
  };
  advice: string;
}

const VARNA_ORDER = [
  "Brahmin",
  "Kshatriya",
  "Vaishya",
  "Shudra",
] as const;

const NAKSHATRA_VARNA: Record<number, (typeof VARNA_ORDER)[number]> = {
  1: "Vaishya", 2: "Shudra", 3: "Brahmin", 4: "Shudra", 5: "Vaishya",
  6: "Shudra", 7: "Brahmin", 8: "Kshatriya", 9: "Shudra", 10: "Shudra",
  11: "Brahmin", 12: "Kshatriya", 13: "Vaishya", 14: "Shudra", 15: "Shudra",
  16: "Brahmin", 17: "Shudra", 18: "Vaishya", 19: "Shudra", 20: "Brahmin",
  21: "Kshatriya", 22: "Shudra", 23: "Vaishya", 24: "Shudra", 25: "Brahmin",
  26: "Kshatriya", 27: "Shudra",
};

const NAKSHATRA_GANA: Record<number, "Deva" | "Manushya" | "Rakshasa"> = {
  1: "Deva", 2: "Manushya", 3: "Rakshasa", 4: "Manushya", 5: "Deva",
  6: "Manushya", 7: "Deva", 8: "Deva", 9: "Rakshasa", 10: "Rakshasa",
  11: "Manushya", 12: "Manushya", 13: "Deva", 14: "Rakshasa", 15: "Deva",
  16: "Rakshasa", 17: "Deva", 18: "Rakshasa", 19: "Rakshasa", 20: "Manushya",
  21: "Manushya", 22: "Deva", 23: "Rakshasa", 24: "Rakshasa", 25: "Manushya",
  26: "Manushya", 27: "Deva",
};

const NAKSHATRA_YONI: Record<number, string> = {
  1: "Horse", 2: "Elephant", 3: "Sheep", 4: "Serpent", 5: "Serpent",
  6: "Dog", 7: "Cat", 8: "Sheep", 9: "Cat", 10: "Rat",
  11: "Rat", 12: "Cow", 13: "Buffalo", 14: "Tiger", 15: "Buffalo",
  16: "Tiger", 17: "Deer", 18: "Deer", 19: "Dog", 20: "Monkey",
  21: "Mongoose", 22: "Monkey", 23: "Lion", 24: "Horse", 25: "Lion",
  26: "Cow", 27: "Elephant",
};

const NAKSHATRA_NADI: Record<number, "Aadi" | "Madhya" | "Antya"> = {
  1: "Aadi", 2: "Madhya", 3: "Antya", 4: "Antya", 5: "Madhya",
  6: "Aadi", 7: "Aadi", 8: "Madhya", 9: "Antya", 10: "Antya",
  11: "Madhya", 12: "Aadi", 13: "Aadi", 14: "Madhya", 15: "Antya",
  16: "Antya", 17: "Madhya", 18: "Aadi", 19: "Aadi", 20: "Madhya",
  21: "Antya", 22: "Antya", 23: "Madhya", 24: "Aadi", 25: "Aadi",
  26: "Madhya", 27: "Antya",
};

function calculateVarna(nA: number, nB: number): number {
  const varnaA = VARNA_ORDER.indexOf(NAKSHATRA_VARNA[nA]);
  const varnaB = VARNA_ORDER.indexOf(NAKSHATRA_VARNA[nB]);
  if (varnaA <= varnaB) return 1;
  return 0;
}

function calculateVashya(nA: number, nB: number): number {
  const rashiA = Math.ceil(nA / 2.25);
  const rashiB = Math.ceil(nB / 2.25);
  if (rashiA === rashiB) return 2;
  const diff = Math.abs(rashiA - rashiB);
  if (diff === 6) return 0;
  if ([1, 5, 9].includes(diff) || diff === 0) return 2;
  return 1;
}

function calculateTara(nA: number, nB: number): number {
  const diff = ((nB - nA + 27) % 27) + 1;
  const taraGroup = Math.ceil(diff / 3) % 9;
  if ([1, 3, 5, 7].includes(taraGroup)) return 3;
  return 0;
}

function calculateYoni(nA: number, nB: number): number {
  const yoniA = NAKSHATRA_YONI[nA];
  const yoniB = NAKSHATRA_YONI[nB];
  
  const enemies: Record<string, string> = {
    Horse: "Buffalo", Buffalo: "Horse",
    Elephant: "Lion", Lion: "Elephant",
    Sheep: "Monkey", Monkey: "Sheep",
    Serpent: "Mongoose", Mongoose: "Serpent",
    Dog: "Deer", Deer: "Dog",
    Cat: "Rat", Rat: "Cat",
    Cow: "Tiger", Tiger: "Cow",
  };
  
  if (yoniA === yoniB) return 4;
  if (enemies[yoniA] === yoniB) return 0;
  return 2;
}

function calculateGrahaMaitri(nA: number, nB: number): number {
  const lordA = Math.ceil(nA / 3) % 9;
  const lordB = Math.ceil(nB / 3) % 9;
  if (lordA === lordB) return 5;
  const diff = Math.abs(lordA - lordB);
  if (diff <= 2) return 4;
  if (diff <= 4) return 2;
  return 0;
}

function calculateGana(nA: number, nB: number): number {
  const ganaA = NAKSHATRA_GANA[nA];
  const ganaB = NAKSHATRA_GANA[nB];
  
  if (ganaA === ganaB) return 6;
  if (ganaA === "Deva" && ganaB === "Manushya") return 5;
  if (ganaA === "Manushya" && ganaB === "Deva") return 5;
  if (ganaA === "Rakshasa" || ganaB === "Rakshasa") return 0;
  return 3;
}

function calculateBhakoot(nA: number, nB: number): number {
  const rashiA = Math.ceil((nA * 30 / 27) / 30);
  const rashiB = Math.ceil((nB * 30 / 27) / 30);
  const diff = Math.abs(rashiA - rashiB);
  
  if ([2, 6, 8, 12].includes(diff) || [2, 6, 8, 12].includes(12 - diff)) return 0;
  return 7;
}

function calculateNadi(nA: number, nB: number): number {
  const nadiA = NAKSHATRA_NADI[nA];
  const nadiB = NAKSHATRA_NADI[nB];
  if (nadiA === nadiB) return 0;
  return 8;
}

function getCategory(score: number): CompatibilityResult["category"] {
  if (score >= 30) return "excellent";
  if (score >= 24) return "good";
  if (score >= 18) return "average";
  return "challenging";
}

function getAdvice(category: CompatibilityResult["category"]): string {
  switch (category) {
    case "excellent":
      return "Stars align perfectly! This is a highly compatible match with natural harmony.";
    case "good":
      return "A solid foundation for partnership. Minor differences can be worked through with understanding.";
    case "average":
      return "A workable match that requires effort and communication from both sides.";
    case "challenging":
      return "Significant differences exist. Success requires exceptional commitment and understanding.";
  }
}

export function calculateCompatibility(
  nakshatraA: number,
  nakshatraB: number
): CompatibilityResult {
  if (nakshatraA < 1 || nakshatraA > 27 || nakshatraB < 1 || nakshatraB > 27) {
    throw new Error("Nakshatra must be between 1 and 27");
  }

  const varna = calculateVarna(nakshatraA, nakshatraB);
  const vashya = calculateVashya(nakshatraA, nakshatraB);
  const tara = calculateTara(nakshatraA, nakshatraB);
  const yoni = calculateYoni(nakshatraA, nakshatraB);
  const grahaMaitri = calculateGrahaMaitri(nakshatraA, nakshatraB);
  const gana = calculateGana(nakshatraA, nakshatraB);
  const bhakoot = calculateBhakoot(nakshatraA, nakshatraB);
  const nadi = calculateNadi(nakshatraA, nakshatraB);

  const totalScore = varna + vashya + tara + yoni + grahaMaitri + gana + bhakoot + nadi;
  const maxScore = 36;
  const percentage = Math.round((totalScore / maxScore) * 100);
  const category = getCategory(totalScore);

  return {
    personA: { nakshatra: nakshatraA, name: NAKSHATRA_NAMES[nakshatraA - 1] },
    personB: { nakshatra: nakshatraB, name: NAKSHATRA_NAMES[nakshatraB - 1] },
    totalScore,
    maxScore,
    percentage,
    category,
    breakdown: {
      varna: { score: varna, max: 1, description: "Social compatibility" },
      vashya: { score: vashya, max: 2, description: "Mutual attraction" },
      tara: { score: tara, max: 3, description: "Destiny alignment" },
      yoni: { score: yoni, max: 4, description: "Physical compatibility" },
      grahaMaitri: { score: grahaMaitri, max: 5, description: "Mental wavelength" },
      gana: { score: gana, max: 6, description: "Temperament match" },
      bhakoot: { score: bhakoot, max: 7, description: "Emotional harmony" },
      nadi: { score: nadi, max: 8, description: "Health & genes" },
    },
    advice: getAdvice(category),
  };
}
