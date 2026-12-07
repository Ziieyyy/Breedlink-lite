import { io } from "next/cache";

/** Formats a cat's age from its birth date, e.g. "2 years old" or "8 months old". */
export async function calculateAge(birthDate: string): Promise<string> {
  await io();
  const birth = new Date(birthDate);
  const now = new Date();
  const months = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
  if (months < 0) return "Less than a month old";
  if (months < 12) return months === 1 ? "1 month old" : `${months} months old`;
  const years = Math.floor(months / 12);
  return years === 1 ? "1 year old" : `${years} years old`;
}
