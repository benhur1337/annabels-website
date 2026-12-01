export const RUNNER_FEE_BAHT = 500;
export const MAX_RUNNERS = 50;
export const MAX_RECEIPT_BYTES = 3 * 1024 * 1024;
export const RECEIPT_ACCEPT = "image/jpeg,image/png,application/pdf";

export const AGE_GROUPS = ["under6", "age6To12", "age13To17", "adult"] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];
export type Runner = { name: string; category: "adult" | "child"; ageGroup: AgeGroup };

export function runnerFee(ageGroup: AgeGroup) {
  return ageGroup === "under6" ? 0 : RUNNER_FEE_BAHT;
}

export function readRunners(form: FormData): Runner[] | null {
  const names = form.getAll("runnerName");
  const ageGroups = form.getAll("ageGroup");
  if (!names.length || names.length > MAX_RUNNERS || names.length !== ageGroups.length) return null;

  const runners: Runner[] = [];
  for (const [i, entry] of names.entries()) {
    const name = typeof entry === "string" ? entry.trim() : "";
    const ageGroup = AGE_GROUPS.find(group => group === ageGroups[i]);
    if (!ageGroup || !name || name.length > 120 || /\p{Cc}/u.test(name)) return null;
    runners.push({ name, ageGroup, category: ageGroup === "adult" ? "adult" : "child" });
  }
  return runners;
}
