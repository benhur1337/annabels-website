export const RUNNER_FEE_BAHT = 500;
export const MAX_RUNNERS = 50;
export const MAX_RECEIPT_BYTES = 3 * 1024 * 1024;
export const RECEIPT_ACCEPT = "image/jpeg,image/png,application/pdf";

export const AGE_GROUPS = ["under6", "age6To12", "age13To17", "adult"] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];
// "K" sizes are children's sizes by age, labelled with the kidsSize message.
export const TSHIRT_SIZES = ["K4", "K6", "K8", "K10", "K12", "XS", "S", "M", "L", "XL", "XXL"] as const;
export type TshirtSize = (typeof TSHIRT_SIZES)[number];
export const DISTANCES = ["3k", "5k"] as const;
export type Distance = (typeof DISTANCES)[number];
export type Runner = { name: string; category: "adult" | "child"; ageGroup: AgeGroup; distance: Distance; tshirtSize: TshirtSize };

export function runnerFee(ageGroup: AgeGroup) {
  return ageGroup === "under6" ? 0 : RUNNER_FEE_BAHT;
}

export function readRunners(form: FormData): Runner[] | null {
  const names = form.getAll("runnerName");
  const ageGroups = form.getAll("ageGroup");
  const distances = form.getAll("distance");
  const sizes = form.getAll("tshirtSize");
  if (!names.length || names.length > MAX_RUNNERS || [ageGroups, distances, sizes].some(list => list.length !== names.length)) return null;

  const runners: Runner[] = [];
  for (const [i, entry] of names.entries()) {
    const name = typeof entry === "string" ? entry.trim() : "";
    const ageGroup = AGE_GROUPS.find(group => group === ageGroups[i]);
    const distance = DISTANCES.find(option => option === distances[i]);
    const tshirtSize = TSHIRT_SIZES.find(size => size === sizes[i]);
    if (!ageGroup || !distance || !tshirtSize || !name || name.length > 120 || /\p{Cc}/u.test(name)) return null;
    runners.push({ name, ageGroup, distance, tshirtSize, category: ageGroup === "adult" ? "adult" : "child" });
  }
  return runners;
}
