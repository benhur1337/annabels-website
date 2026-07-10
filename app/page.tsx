import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";

const dayRhythm = [
  { time: "8:00", label: "Arrival, and the garden wakes up with us" },
  { time: "9:00", label: "Circle time, songs, and plans for the day" },
  { time: "9:45", label: "Atelier, projects, and purposeful play" },
  { time: "11:30", label: "Lunch together, family-style" },
  { time: "12:30", label: "Rest, stories, and quiet play" },
  { time: "14:00", label: "Back outdoors for discovery and movement" },
  { time: "15:00", label: "Home time, full of things to tell" },
];

const pillars = [
  {
    note: "How we teach",
    title: "Play-led learning",
    copy: "A British EYFS foundation enriched by Reggio Emilia principles, where ideas begin with children's own questions and every discovery has meaning.",
  },
  {
    note: "How it feels",
    title: "Known and cared for",
    copy: "Warm, experienced educators build trusted relationships, so every child arrives to a place where they are recognised, heard, and free to explore.",
  },
  {
    note: "Where it happens",
    title: "The garden as teacher",
    copy: "A green sanctuary in the heart of Ekkamai — mud kitchens, climbing logs, and shade trees made for movement, imagination, and wonder.",
  },
];

const testimonials = [
  {
    quote: "Our daughter runs through the gate every morning — she thinks the garden is hers.",
    source: "Parent of a 3-year-old",
  },
  {
    quote: "The teachers knew our son's whole personality within a fortnight.",
    source: "Father of a 2-year-old",
  },
  {
    quote: "We came for the green space and stayed for the people.",
    source: "Mother of two Annabel's graduates",
  },
  {
    quote: "Every pick-up comes with a story about something they discovered.",
    source: "Parent of a 4-year-old",
  },
  {
    quote: "It felt like family from the very first visit.",
    source: "Mother of a 1-year-old",
  },
];

const accreditations = [
  {
    name: "ISAT",
    description: "Member of the International Schools Association of Thailand",
  },
  {
    name: "ONESQA",
    description:
      "Recognised by Thailand's Office for National Education Standards and Quality Assessment",
  },
];

export default function Home() {
  return (
    <main>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="eyebrow">
            International kindergarten · Ekkamai, Bangkok · Ages 1–6
          </p>
          <h1 id="hero-title">
            Childhood, given <em>room to grow.</em>
          </h1>
          <p className="lede">
            Annabel&apos;s is a nature-connected early years community in a
            leafy corner of Ekkamai. Since 2002, children have learned here the
            way children learn best — through play, relationships, and time
            outdoors.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-solid" href="/book-a-tour">
              Book a tour
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/philosophy">
              Our philosophy
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="hero-media">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero.jpg"
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <p className="media-note">The garden at Ekamai Soi 10</p>
      </div>

      <section className="section" aria-labelledby="rhythm-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">The rhythm of a day</p>
            <h2 id="rhythm-title">
              Unhurried, <em>and full.</em>
            </h2>
            <p className="body-copy">
              No two days look the same, but every day keeps a gentle shape —
              time to dig, to build, to ask, and to rest.
            </p>
          </div>
          <div className="rhythm-track">
            {dayRhythm.map((moment) => (
              <div className="rhythm-item" key={moment.time}>
                <time>{moment.time}</time>
                <p>{moment.label}</p>
              </div>
            ))}
          </div>
          <p className="rhythm-note">
            A typical day for our older children — our youngest keep their own,
            slower rhythm.
          </p>
        </div>
      </section>

      <section className="section section-wash" aria-labelledby="approach-title">
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-title">
              Play is the work <em>of childhood.</em>
            </h2>
            <p className="body-copy">
              We bring together the British Early Years Foundation Stage and a
              Reggio Emilia-inspired approach: a strong developmental
              foundation, and deep respect for children as capable, curious
              people. Our educators watch closely, listen carefully, and write
              down what they hear.
            </p>
            <figure className="child-quote">
              <blockquote>
                Look — the rain made the garden smell green.
              </blockquote>
              <figcaption>
                Overheard under the rain tree, age 3
              </figcaption>
            </figure>
            <Link className="text-link" href="/philosophy">
              Explore our philosophy
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="arch-frame">
            <Image
              src="/images/learning.jpg"
              alt="A child balancing barefoot on a log in Annabel's leafy garden"
              width={1200}
              height={1500}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">Balancing practice, 10:15</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Why Annabel&apos;s</p>
            <h2 id="pillars-title">
              The roots of a lifelong <em>love of learning.</em>
            </h2>
          </div>
          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article className="pillar" key={pillar.title}>
                <span className="pillar-note">{pillar.note}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-wash" aria-labelledby="accreditation-title">
        <div className="wrap split">
          <div className="plaque" aria-hidden="true">
            <Award />
            <span>Quality Counts</span>
            <strong>Platinum</strong>
            <small>NDNA</small>
          </div>
          <div className="split-copy">
            <p className="eyebrow">Internationally recognised</p>
            <h2 id="accreditation-title">
              The highest standard in <em>early years care.</em>
            </h2>
            <p className="body-copy">
              Annabel&apos;s holds the National Day Nurseries Association
              Quality Counts Platinum award — independent recognition of
              excellence across learning, safeguarding, leadership, and care.
            </p>
            <div className="recognition-list" aria-label="Additional accreditations">
              {accreditations.map((accreditation) => (
                <article key={accreditation.name}>
                  <strong>{accreditation.name}</strong>
                  <p>{accreditation.description}</p>
                </article>
              ))}
            </div>
            <Link className="text-link" href="/accreditation">
              About our accreditation
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="marquee-section" aria-labelledby="families-title">
        <div className="wrap">
          <p className="eyebrow">From our families</p>
          <h2 id="families-title" className="marquee-heading">
            Taken to heart, <em>told to friends.</em>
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
          <p className="eyebrow">Come and say hello</p>
          <h2 id="visit-title">
            See a morning <em>unfold.</em>
          </h2>
          <p>
            Walk through our garden, meet the educators, and see whether
            Annabel&apos;s feels like the right beginning for your family.
          </p>
          <Link className="btn btn-paper" href="/book-a-tour">
            Book your visit
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
