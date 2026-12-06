import type { Cat } from "@/lib/types";

export type MatchScore = {
  score: number;
  reasons: string[];
};

/**
 * Compatibility score between the viewer's cat and another cat.
 * Same breed 45, same city 25, same state 15, age within 2 years 10,
 * vaccination verified 5 — capped at 100.
 */
export function computeMatchScore(mine: Cat, theirs: Cat): MatchScore {
  let score = 0;
  const reasons: string[] = [];

  if (mine.breed === theirs.breed) {
    score += 45;
    reasons.push(`Same breed (${theirs.breed})`);
  }

  if (mine.city.toLowerCase() === theirs.city.toLowerCase()) {
    score += 25;
    reasons.push(`Same city (${theirs.city})`);
  } else if (mine.state.toLowerCase() === theirs.state.toLowerCase()) {
    score += 15;
    reasons.push(`Same state (${theirs.state})`);
  }

  if (mine.birth_date && theirs.birth_date) {
    const months = (a: string, b: string) =>
      Math.abs((new Date(a).getFullYear() - new Date(b).getFullYear()) * 12 +
        (new Date(a).getMonth() - new Date(b).getMonth()));
    if (months(mine.birth_date, theirs.birth_date) <= 24) {
      score += 10;
      reasons.push("Similar age");
    }
  }

  if (theirs.vaccination_status === "verified") {
    score += 5;
    reasons.push("Vaccination verified");
  }

  return { score: Math.min(score, 100), reasons };
}
