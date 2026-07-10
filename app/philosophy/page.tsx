import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Philosophy | Annabel's Early Years",
  description:
    "Discover Annabel's play-led, relationship-centred approach to early years education in Bangkok.",
};

const principles = [
  {
    note: "Principle one",
    title: "Curiosity leads",
    copy: "Children learn deeply when ideas begin with their own questions, interests, and discoveries — so we follow their lead, and extend it with intention.",
  },
  {
    note: "Principle two",
    title: "Relationships carry learning",
    copy: "Warm, trusted relationships give every child the confidence to explore, communicate, and belong. Nothing we do works without them.",
  },
  {
    note: "Principle three",
    title: "Nature is a teacher",
    copy: "Our garden invites movement, wonder, thoughtful risk, and care for living things — lessons no worksheet can offer.",
  },
];

const fieldNotes = [
  {
    quote: "If I water the stone, will it grow?",
    caption: "The planting beds, 9:20 — a week of experiments followed",
  },
  {
    quote: "The ants are going to work, like Papa.",
    caption: "Under the shade trees, 10:05 — mapped the ant trail together",
  },
  {
    quote: "My tower needs a door, so the wind can visit.",
    caption: "The block corner, 14:10 — engineering, and hospitality",
  },
];

export default function PhilosophyPage() {
  return (
    <main>
      <section className="page-head" aria-labelledby="philosophy-title">
        <div className="wrap">
          <p className="eyebrow">Our philosophy</p>
          <figure className="child-quote quote-hero">
            <blockquote id="philosophy-title">
              Why do snails carry their houses?
            </blockquote>
            <figcaption>Asked at the mud kitchen, 9:40 on a Wednesday</figcaption>
          </figure>
          <p className="lede">
            We take questions like this seriously. At Annabel&apos;s, a
            child&apos;s curiosity is not a detour from learning — it is the
            curriculum, and our job is to give it room.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="traditions-title">
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">How children learn</p>
            <h2 id="traditions-title">
              Two traditions, <em>one approach.</em>
            </h2>
            <p className="body-copy">
              The British Early Years Foundation Stage gives our days a strong
              developmental backbone — clear goals for communication, movement,
              thinking, and wellbeing from age one to six.
            </p>
            <p className="body-copy">
              Reggio Emilia-inspired practice shapes how we get there. Children
              are capable, curious participants in their own learning. Our
              educators observe closely, listen carefully, and build
              experiences that extend each child&apos;s thinking without
              rushing the process.
            </p>
          </div>
          <div className="arch-frame split-media-first">
            <Image
              src="/images/hero.jpg"
              alt="Two children playing a row of hanging brass pans in the garden music area"
              width={1800}
              height={1200}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">The garden orchestra, 11:00</p>
          </div>
        </div>
      </section>

      <section className="section section-wash" aria-labelledby="principles-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">What guides us</p>
            <h2 id="principles-title">
              Learning with heart, purpose, and <em>room to grow.</em>
            </h2>
          </div>
          <div className="pillar-grid">
            {principles.map((principle) => (
              <article className="pillar" key={principle.title}>
                <span className="pillar-note">{principle.note}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="fieldnotes-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Documentation</p>
            <h2 id="fieldnotes-title">
              We listen, watch, and <em>write it down.</em>
            </h2>
            <p className="body-copy">
              Our educators keep field notes — the questions, theories, and
              small triumphs of each day. They shape what we plan next, and
              they become a record families treasure.
            </p>
          </div>
          <div className="fieldnote-grid">
            {fieldNotes.map((note) => (
              <figure className="fieldnote" key={note.quote}>
                <blockquote>{note.quote}</blockquote>
                <figcaption>{note.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="philosophy-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">See it in action</p>
          <h2 id="philosophy-cta-title">
            Come and experience an <em>Annabel&apos;s day.</em>
          </h2>
          <p>
            The best way to understand our approach is to watch it happen —
            join us for a morning tour.
          </p>
          <Link className="btn btn-paper" href="/book-a-tour">
            Book a tour
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
