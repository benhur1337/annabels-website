import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteImages } from "@/lib/site-images";
import {
  RhythmOfTheDay,
  type RhythmProgram,
} from "@/components/RhythmOfTheDay";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

const pillarPhotos = [
  { file: "messy-painting", key: "painting" },
  { file: "small-world-play", key: "smallWorld" },
  { file: "garden-together", key: "garden" },
] as const;

/*
 * The day's shape per class, youngest first — the order here is the order of
 * the tabs, and the first entry is what loads. Times and wording are plain
 * strings rather than translations, so they read in English in every locale.
 * Add `caption` to any entry to show an age range under its tab.
 */
const rhythmPrograms: RhythmProgram[] = [
  {
    key: "nursery",
    label: "Nursery",
    items: [
      { time: "8:15am", label: "Arrival" },
      { time: "9:30am", label: "Circle Time" },
      { time: "10:00am", label: "Snack" },
      { time: "10:30am", label: "Outdoor Play" },
      { time: "11:30am", label: "Lunch" },
      { time: "12:00pm", label: "Nap/Quiet Time" },
      { time: "1:00pm", label: "Home Time" },
    ],
  },
  {
    key: "k1",
    label: "K1",
    items: [
      { time: "8:15am", label: "Arrival" },
      { time: "9:00am", label: "Circle Time" },
      { time: "9:30am", label: "Snack" },
      { time: "10:00am", label: "Outdoor Play" },
      { time: "11:30am", label: "Lunch" },
      { time: "1:30pm", label: "Outdoor Play" },
      { time: "2:00pm", label: "Home Time" },
    ],
  },
  {
    key: "k2",
    label: "K2",
    items: [
      { time: "8:15am", label: "Arrival" },
      { time: "9:00am", label: "Circle Time" },
      { time: "9:30am", label: "Snack" },
      { time: "10:00am", label: "Outdoor Play" },
      { time: "11:30am", label: "Lunch" },
      { time: "1:30pm", label: "Outdoor Play" },
      { time: "2:30pm", label: "Home Time" },
    ],
  },
  {
    key: "y1",
    label: "Y1",
    items: [
      { time: "8:15am", label: "Arrival" },
      { time: "9:00am", label: "Circle Time" },
      { time: "9:30am", label: "Snack" },
      { time: "10:00am", label: "Outdoor Play" },
      { time: "11:30am", label: "Lunch" },
      { time: "1:30pm", label: "Outdoor Play" },
      { time: "2:45pm", label: "Home Time" },
    ],
  },
];

export default function Home() {
  const t = useTranslations("HomePage");
  const tPhotos = useTranslations("PlaygroupsPage.photos");
  const pillars = t.raw("pillars.items") as {
    note: string;
    title: string;
    copy: string;
  }[];
  const testimonials = t.raw("families.items") as {
    quote: string;
    source: string;
  }[];
  const accreditations = t.raw("accreditation.items") as {
    name: string;
    description: string;
  }[];

  return (
    <main>
      <section className="home-hero" aria-labelledby="hero-title">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          poster={siteImages.guidedSandPlay}
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="eyebrow">{t("hero.eyebrow")}</p>
          <h1 id="hero-title">{t.rich("hero.title", { em })}</h1>
          <p className="lede">{t("hero.lede")}</p>
          <div className="hero-actions">
            <Link className="btn btn-paper" href="/book-a-tour">
              {t("hero.bookATour")}
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="text-link text-link-light" href="/philosophy">
              {t("hero.ourPhilosophy")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <p className="media-note">{t("mediaNote")}</p>
        </div>
      </section>

      <section
        className="section home-pillars leafy leaf-monstera-r"
        aria-labelledby="pillars-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("pillars.eyebrow")}</p>
            <h2 id="pillars-title">{t.rich("pillars.title", { em })}</h2>
          </div>
          <div className="pillar-grid">
            {pillars.map((pillar, index) => (
              <article className="pillar" key={pillar.title}>
                <div className="pillar-image">
                  <ProtectedPhoto
                    src={`/media/playgroups/${pillarPhotos[index].file}.webp`}
                    alt={tPhotos(`${pillarPhotos[index].key}.alt`)}
                    fill
                    sizes="(max-width: 960px) 92vw, (max-width: 1348px) 29vw, 390px"
                  />
                </div>
                <span className="pillar-note">{pillar.note}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-cluster-bl"
        aria-labelledby="approach-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("approach.eyebrow")}</p>
            <h2 id="approach-title">{t.rich("approach.title", { em })}</h2>
            <p className="body-copy">{t("approach.body")}</p>
            <figure className="child-quote">
              <blockquote>{t("approach.quote")}</blockquote>
              <figcaption>{t("approach.quoteCaption")}</figcaption>
            </figure>
            <Link className="text-link" href="/philosophy">
              {t("approach.exploreLink")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="arch-frame arch-vine">
            <ProtectedPhoto
              src={siteImages.outdoorKitchen}
              alt={t("approach.imageAlt")}
              width={2400}
              height={3603}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">{t("approach.imageCaption")}</p>
          </div>
        </div>
      </section>

      <section
        className="section leafy leaf-grass-b"
        aria-labelledby="accreditation-title"
      >
        <div className="wrap split">
          <div className="quality-counts-logo">
            <div
              className="quality-counts-mark"
              role="img"
              aria-label="NDNA Quality Counts Platinum Award"
            />
            <span aria-hidden="true">Quality Counts</span>
          </div>
          <div className="split-copy">
            <p className="eyebrow">{t("accreditation.eyebrow")}</p>
            <h2 id="accreditation-title">
              {t.rich("accreditation.title", { em })}
            </h2>
            <p className="body-copy">{t("accreditation.body")}</p>
            <div
              className="recognition-list"
              aria-label={t("accreditation.listAria")}
            >
              {accreditations.map((accreditation) => (
                <article key={accreditation.name}>
                  <strong>{accreditation.name}</strong>
                  <p>{accreditation.description}</p>
                </article>
              ))}
            </div>
            <Link className="text-link" href="/accreditation">
              {t("accreditation.aboutLink")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section section-wash home-rhythm leafy leaf-fern-tr"
        aria-labelledby="rhythm-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("rhythm.eyebrow")}</p>
            <h2 id="rhythm-title">{t.rich("rhythm.title", { em })}</h2>
            <p className="body-copy">{t("rhythm.body")}</p>
          </div>
          <RhythmOfTheDay
            programs={rhythmPrograms}
            label={t("rhythm.programsAria")}
          />
          <p className="rhythm-note">{t("rhythm.note")}</p>
        </div>
      </section>

      <section
        className="marquee-section leafy leaf-canopy-tr"
        aria-labelledby="families-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("families.eyebrow")}</p>
          <h2 id="families-title" className="marquee-heading">
            {t.rich("families.title", { em })}
          </h2>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            <ul className="marquee-group">
              {testimonials.map((testimonial) => (
                <li className="marquee-item" key={testimonial.quote}>
                  <q>{testimonial.quote}</q>
                  <cite>{testimonial.source}</cite>
                </li>
              ))}
            </ul>
            <ul className="marquee-group" aria-hidden="true">
              {testimonials.map((testimonial) => (
                <li className="marquee-item" key={testimonial.quote}>
                  <q>{testimonial.quote}</q>
                  <cite>{testimonial.source}</cite>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="visit-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="visit-title">{t.rich("cta.title", { em })}</h2>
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
