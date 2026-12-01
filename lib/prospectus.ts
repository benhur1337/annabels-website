import source from "./prospectus-source.json";

export const prospectusSource = source;
export const prospectusPages = [
  "Where children grow — front cover",
  "From Our Founder",
  "Our Vision",
  "Curriculum & Prime Areas of Learning",
  "Specific Areas of Learning",
  "Effective Learning — Playing and Exploring",
  "Effective Learning — Active Learning & Creative Thinking",
  "Reggio Emilia Inspiration — Curious, Capable, Confident",
  "Reggio Emilia Inspiration — Collaboration & Making Learning Visible",
  "Outdoor Space",
  "Outdoor Space — continued",
  "Indoor Spaces & Atelier",
  "Our Annabel’s Team",
  "Our Community",
  "Extra Curricular Activities & Fuel for Fun",
  "Saturday Playgroup",
  "Where Children Grow — Annabel’s Nursery",
  "A Parent’s Perspective",
  "Find Us — Ekkamai",
  "Where Children Grow — contact details",
] as const;

export const LAST_SPREAD = prospectusPages.length / 2;
export const pageImage = (index: number) =>
  `/media/prospectus/page-${String(index + 1).padStart(2, "0")}.webp`;

export function spreadForPage(page: number) {
  return Math.ceil(page / 2);
}

export function pagesForSpread(spread: number): [number | null, number | null] {
  return [spread === 0 ? null : spread * 2 - 1,
    spread === LAST_SPREAD ? null : spread * 2];
}
