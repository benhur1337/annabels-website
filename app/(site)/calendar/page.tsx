import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import {
  academicYear,
  calendarRanges,
  formatEventDate,
  formatMonthHeading,
  machineDate,
  nextCalendarEvent,
} from "@/lib/calendar";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

/** The school's own events sheet in `public/downloads/`. */
const printableCalendar = `/downloads/annabels-school-events-${academicYear}.pdf`;

/** The school's own calendar of term dates and holidays, also a PDF. */
const schoolCalendar = `/downloads/annabels-school-calendar-${academicYear}.pdf`;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("CalendarPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/calendar" },
  };
}

export default async function CalendarPage() {
  const t = await getTranslations("CalendarPage");
  const locale = await getLocale();
  // The locale comes from a cookie, so this route renders per request and the
  // "up next" marker is always current without any revalidation config.
  const upNext = nextCalendarEvent(new Date());

  return (
    <main>
      <section
        className="page-head leafy leaf-canopy-tr"
        aria-labelledby="calendar-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <h1 id="calendar-title">{t.rich("head.title", { em })}</h1>
          <p className="lede">{t("head.lede")}</p>
          <p className="calendar-head-actions">
            <a
              className="btn btn-outline"
              href={printableCalendar}
              download
            >
              <Download aria-hidden="true" />
              {t("download.button")}
            </a>
            <a className="btn btn-outline" href={schoolCalendar} download>
              <Download aria-hidden="true" />
              {t("download.schoolButton")}
            </a>
            <span className="calendar-head-note">{t("download.hint")}</span>
          </p>
        </div>
      </section>

      <section
        className="section leafy leaf-fern-br"
        aria-labelledby="calendar-year-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("year.eyebrow", { year: "2026–2027" })}</p>
            <h2 id="calendar-year-title">{t.rich("year.title", { em })}</h2>
            <p className="body-copy">{t("year.body")}</p>
          </div>

          <div className="range-columns">
            {calendarRanges.map((range) => (
              <section
                key={range.id}
                className="range"
                aria-labelledby={`range-${range.id}`}
              >
                <h3 className="range-head" id={`range-${range.id}`}>
                  {t(`ranges.${range.id}`)}
                </h3>

                {range.months.map((month) => (
                  <div className="month" key={month.anchor}>
                    <h4 className="month-head">
                      {formatMonthHeading(month.anchor, locale).map(
                        (part, index) => (
                          <span
                            className={`month-${part.type}`}
                            key={`${part.type}-${index}`}
                          >
                            {part.value}
                          </span>
                        ),
                      )}
                    </h4>

                    <ol className="event-list">
                      {month.events.map((event) => {
                        const isNext = event.id === upNext?.id;

                        return (
                          <li
                            className="event"
                            key={event.id}
                            aria-current={isNext ? "date" : undefined}
                          >
                            <time
                              className="event-date"
                              dateTime={machineDate(event)}
                            >
                              {formatEventDate(event, month.anchor, locale)}
                            </time>
                            <div className="event-body">
                              <p className="event-title">
                                {t(`events.${event.id}.title`)}
                              </p>
                              {event.note && (
                                <p className="event-note">
                                  {t(`events.${event.id}.note`)}
                                </p>
                              )}
                            </div>
                            {isNext && (
                              <span className="event-flag">
                                {t("year.upNext")}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
              </section>
            ))}
          </div>

          <p className="calendar-footnote">
            <span aria-hidden="true" />
            {t("year.confirmed")}
          </p>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-grass-br"
        aria-labelledby="calendar-download-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("printable.eyebrow")}</p>
            <h2 id="calendar-download-title">
              {t.rich("printable.title", { em })}
            </h2>
            <p className="body-copy">{t("printable.body")}</p>
            <p className="calendar-head-actions">
              <a className="btn btn-solid" href={printableCalendar} download>
                <Download aria-hidden="true" />
                {t("download.button")}
              </a>
              <a className="btn btn-outline" href={schoolCalendar} download>
                <Download aria-hidden="true" />
                {t("download.schoolButton")}
              </a>
            </p>
          </div>
          <a
            className="printable-card"
            href={printableCalendar}
            download
            aria-label={t("printable.cardAria")}
          >
            <span className="printable-sheet" aria-hidden="true">
              <span className="printable-bar" />
              <span className="printable-rule" />
              <span className="printable-rule" />
              <span className="printable-rule" />
              <span className="printable-rule" />
              <span className="printable-rule" />
              <span className="printable-rule" />
            </span>
            <span className="printable-meta">
              <strong>{t("printable.fileName")}</strong>
              <span>{t("printable.fileMeta")}</span>
            </span>
          </a>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="calendar-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="calendar-cta-title">{t.rich("cta.title", { em })}</h2>
          <p>{t("cta.body")}</p>
          <Link className="btn btn-paper" href="/book-a-tour">
            {t("cta.button")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
