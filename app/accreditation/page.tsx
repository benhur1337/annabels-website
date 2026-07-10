import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Accreditation | Annabel's Early Years",
  description:
    "Learn about Annabel's Quality Counts Platinum recognition, ISAT membership, ONESQA recognition, and commitment to outstanding early years care.",
};

const standards = [
  "Purposeful, child-centred learning",
  "Safe and effective safeguarding practice",
  "Strong leadership and reflective improvement",
  "Consistent care and family partnerships",
];

const accreditations = [
  {
    name: "ISAT",
    description: "Member of the International Schools Association of Thailand.",
  },
  {
    name: "ONESQA",
    description:
      "Recognised through Thailand's Office for National Education Standards and Quality Assessment.",
  },
];

export default function AccreditationPage() {
  return (
    <main>
      <section className="page-head" aria-labelledby="accreditation-title">
        <div className="wrap">
          <p className="eyebrow">Accreditation</p>
          <h1 id="accreditation-title">
            Standards you <em>can see.</em>
          </h1>
          <p className="lede">
            Warmth is easy to feel on a visit. Accreditation is how we show it
            is matched by rigour — independent reviews of the standards that
            shape every part of life at Annabel&apos;s.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="award-title">
        <div className="wrap split">
          <div className="plaque" aria-hidden="true">
            <Award />
            <span>Quality Counts</span>
            <strong>Platinum</strong>
            <small>NDNA</small>
          </div>
          <div className="split-copy">
            <p className="eyebrow">The highest standard</p>
            <h2 id="award-title">
              A culture of quality, reflected in <em>everyday practice.</em>
            </h2>
            <p className="body-copy">
              Annabel&apos;s has achieved Platinum recognition through the
              National Day Nurseries Association Quality Counts programme — the
              programme&apos;s highest level. The award reflects a whole-school
              commitment to children&apos;s learning, wellbeing, safety, and
              care.
            </p>
            <p className="body-copy">
              For families, it offers valuable external assurance: our
              policies, environments, leadership, and teaching practice are
              reviewed against a rigorous early years framework.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-wash" aria-labelledby="standards-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">What it represents</p>
            <h2 id="standards-title">
              Quality that can be seen, felt, <em>and sustained.</em>
            </h2>
          </div>
          <div className="standard-list">
            {standards.map((standard) => (
              <div key={standard}>
                <CheckCircle2 aria-hidden="true" />
                <span>{standard}</span>
              </div>
            ))}
          </div>
          <div className="assurance-note">
            <ShieldCheck aria-hidden="true" />
            <p>
              Our commitment goes beyond an award. We continue to review,
              reflect, and improve so children receive the strongest possible
              start.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="memberships-title">
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">Memberships &amp; recognition</p>
            <h2 id="memberships-title">
              Part of Thailand&apos;s international <em>school community.</em>
            </h2>
            <div className="recognition-list" aria-label="Memberships and recognition">
              {accreditations.map((accreditation) => (
                <article key={accreditation.name}>
                  <strong>{accreditation.name}</strong>
                  <p>{accreditation.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="arch-frame">
            <Image
              src="/images/placeholders/accreditation.svg"
              alt="Placeholder for a photograph of Annabel's accreditation certificates"
              width={1200}
              height={1500}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">Our accreditation wall</p>
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="accreditation-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">Visit Annabel&apos;s</p>
          <h2 id="accreditation-cta-title">
            See our standards <em>brought to life.</em>
          </h2>
          <p>
            Certificates tell one part of the story. A morning in the garden
            tells the rest.
          </p>
          <Link className="btn btn-paper" href="/book-a-tour">
            Arrange a visit
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
