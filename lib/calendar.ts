/**
 * The published school events calendar for academic year 2026–2027.
 *
 * Dates live here; the wording lives in `messages/*.json` under
 * `CalendarPage.events.<id>`, so every locale shares one source of truth for
 * when things happen. `id` is the translation key — keep the two in step.
 *
 * The printable sheet offered for download is the school's own artwork in
 * `public/downloads/`, not generated from this data — keep the two in step by
 * hand when the school reissues it.
 */

export type CalendarEvent = {
  /** Translation key under `CalendarPage.events`. Must be unique site-wide. */
  id: string;
  /** First day, as an ISO date. Drives ordering and the "up next" marker. */
  start: string;
  /** Last day, when the event runs longer than one day. Inclusive. */
  end?: string;
  /**
   * Set when the event carries a strapline, translated at
   * `CalendarPage.events.<id>.note`. Kept here rather than probed per-locale so
   * the line either shows in every language or in none.
   */
  note?: true;
};

export type CalendarMonth = {
  /** Any day inside the month — used only to name it in the reader's locale. */
  anchor: string;
  events: CalendarEvent[];
};

/**
 * One column of the school's sheet: a run of months under a date range, e.g.
 * "September 2026 — January 2027". The school does not divide the published
 * calendar into terms, so neither does this.
 */
export type CalendarRange = {
  /** Translation key under `CalendarPage.ranges`. */
  id: string;
  months: CalendarMonth[];
};

export const academicYear = "2026-2027";

export const calendarRanges: CalendarRange[] = [
  {
    id: "range1",
    months: [
      {
        anchor: "2026-09-01",
        events: [
          { id: "k2CurriculumMorning", start: "2026-09-22" },
          { id: "k1CurriculumMorning", start: "2026-09-23" },
          { id: "y1CurriculumMorning", start: "2026-09-24" },
        ],
      },
      {
        anchor: "2026-10-01",
        events: [
          { id: "preNurseryCurriculumMorning", start: "2026-10-05" },
          { id: "nurseryCurriculumMorningOct", start: "2026-10-06" },
          { id: "internationalDay", start: "2026-10-09", note: true },
          { id: "foodTastingVegetarian", start: "2026-10-26" },
          { id: "foodTastingNonVegetarian", start: "2026-10-28" },
          { id: "transitionToY1Workshop", start: "2026-10-29", note: true },
          { id: "halloweenDay", start: "2026-10-30", note: true },
        ],
      },
      {
        anchor: "2026-11-01",
        events: [
          { id: "nurserySportsDay", start: "2026-11-12" },
          { id: "earlyYearsSportsDay", start: "2026-11-13" },
          { id: "loyKrathong", start: "2026-11-23", end: "2026-11-24", note: true },
        ],
      },
      {
        anchor: "2026-12-01",
        events: [
          { id: "earlyYearsChristmasShow", start: "2026-12-04" },
          { id: "nurseryChristmasShow", start: "2026-12-08" },
        ],
      },
    ],
  },
  {
    id: "range2",
    months: [
      {
        anchor: "2027-02-01",
        events: [
          { id: "lunarNewYear", start: "2027-02-05" },
          { id: "schoolPhotoNursery", start: "2027-02-08", end: "2027-02-09" },
          { id: "schoolPhotoEarlyYears", start: "2027-02-10", end: "2027-02-12" },
          { id: "artWeekNursery", start: "2027-02-23", end: "2027-02-24" },
          { id: "artWeekEarlyYears", start: "2027-02-25", end: "2027-02-26" },
        ],
      },
      {
        anchor: "2027-03-01",
        events: [
          { id: "bookWeekNursery", start: "2027-03-09", end: "2027-03-10", note: true },
          { id: "bookWeekEarlyYears", start: "2027-03-11", end: "2027-03-12", note: true },
          { id: "stayAndPlayPreNursery", start: "2027-03-22" },
          { id: "stayAndPlayNursery", start: "2027-03-23" },
        ],
      },
      {
        anchor: "2027-04-01",
        events: [
          // Straddles the month boundary; listed under April, as on the sheet.
          { id: "songkranFestival", start: "2027-03-31", end: "2027-04-01" },
          { id: "splashDay", start: "2027-04-01", note: true },
          { id: "nurseryCurriculumMorningApr", start: "2027-04-21" },
          { id: "learningJourneyK1", start: "2027-04-26" },
          { id: "learningJourneyK2", start: "2027-04-27" },
          { id: "learningJourneyY1", start: "2027-04-28" },
        ],
      },
      {
        anchor: "2027-05-01",
        events: [{ id: "schoolAssembly", start: "2027-05-26", note: true }],
      },
      {
        anchor: "2027-06-01",
        events: [{ id: "k2Graduation", start: "2027-06-16" }],
      },
      {
        anchor: "2027-07-01",
        events: [{ id: "summerSchool", start: "2027-07-05", end: "2027-07-30" }],
      },
    ],
  },
];

/** Every event in the year, in the order the sheet lists them. */
function allCalendarEvents(): CalendarEvent[] {
  return calendarRanges.flatMap((range) =>
    range.months.flatMap((month) => month.events),
  );
}

/**
 * The next event that has not finished yet, or null once the year is over.
 * Compared on the event's last day so a week-long event stays "up next"
 * while it is running.
 */
export function nextCalendarEvent(now: Date): CalendarEvent | null {
  const today = now.toISOString().slice(0, 10);

  return (
    allCalendarEvents()
      .filter((event) => (event.end ?? event.start) >= today)
      .sort((a, b) => a.start.localeCompare(b.start))[0] ?? null
  );
}

/** ISO dates are noon UTC so a reader's timezone can never shift the day. */
function toDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`);
}

/**
 * The month heading, split into its parts so the year can be set apart
 * typographically without hard-coding an order: English wants
 * "September 2026", Japanese "2026年9月". Intl decides which comes first and
 * what sits between them; the page just styles each part.
 */
export function formatMonthHeading(anchor: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
    // The school brands the year as 2026–2027, so keep Gregorian years even
    // where the locale would otherwise default to another calendar.
    calendar: "gregory",
  }).formatToParts(toDate(anchor));
}

/**
 * The date as it appears beside an event. The month heading already supplies
 * the month, so a single day inside it needs only its number; a span that
 * crosses into another month spells both out.
 */
export function formatEventDate(
  event: CalendarEvent,
  monthAnchor: string,
  locale: string,
) {
  const day = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    timeZone: "UTC",
  });
  const dayAndMonth = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

  const month = monthAnchor.slice(0, 7);
  const spansMonths =
    event.start.slice(0, 7) !== month ||
    (event.end !== undefined && event.end.slice(0, 7) !== month);

  const format = spansMonths ? dayAndMonth : day;

  // Non-breaking spaces hold "Mar 31" together, so a span that is too wide for
  // the date column breaks after the dash rather than between month and day.
  const one = (iso: string) => format.format(toDate(iso)).replace(/ /g, "\u00a0");

  if (!event.end) return one(event.start);

  return `${one(event.start)} – ${one(event.end)}`;
}

/** `dateTime` for <time>: a single day, or an ISO interval for a span. */
export function machineDate(event: CalendarEvent) {
  return event.end ? `${event.start}/${event.end}` : event.start;
}
