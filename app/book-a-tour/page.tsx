import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Book a Tour | Annabel's Early Years",
  description:
    "Arrange a personal tour of Annabel's Early Years campus in Ekkamai, Bangkok.",
};

export default function BookATourPage() {
  return (
    <main>
      <section className="page-head" aria-labelledby="tour-title">
        <div className="wrap">
          <p className="eyebrow">Book a tour</p>
          <h1 id="tour-title">
            Come and <em>meet us.</em>
          </h1>
          <p className="lede">
            Walk the garden, peek into the atelier, and talk with the people
            who would care for your child. Mornings show us at our busiest and
            best.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="tour-form-title">
        <div className="wrap form-layout">
          <aside className="form-aside">
            <p className="eyebrow">Your visit</p>
            <h2>A personal introduction to Annabel&apos;s.</h2>
            <p className="body-copy">
              Tours are unhurried and one family at a time — a chance to talk
              about your child, understand our approach, and see our classrooms
              and garden in action.
            </p>
            <ul className="detail-list">
              <li>
                <CalendarDays aria-hidden="true" />
                <span>Weekday appointments</span>
              </li>
              <li>
                <Clock3 aria-hidden="true" />
                <span>Allow around 45 minutes</span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>19 Ekamai Soi 10, Bangkok</span>
              </li>
            </ul>
            <div className="arch-frame aside-photo">
              <Image
                src="/images/placeholders/tour.svg"
                alt="Placeholder for a photograph of the garden path leading to Annabel's gate"
                width={1200}
                height={1500}
                sizes="(max-width: 960px) 92vw, 37vw"
              />
              <p className="arch-frame-caption">The garden path to our gate</p>
            </div>
          </aside>
          <div className="form-panel">
            <h2 id="tour-form-title">Request a tour</h2>
            <p>Tell us a little about your family and preferred visit time.</p>
            <InquiryForm kind="tour" />
          </div>
        </div>
      </section>
    </main>
  );
}
