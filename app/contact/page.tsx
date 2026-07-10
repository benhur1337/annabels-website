import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact | Annabel's Early Years",
  description:
    "Contact Annabel's Early Years in Ekkamai, Bangkok by email, telephone, or message.",
};

const mapQuery =
  "19 Ekamai Soi 10, Sukhumvit 63 Road, Phrakhanong Nua, Wattana, Bangkok 10110";

export default function ContactPage() {
  return (
    <main>
      <section className="page-head" aria-labelledby="contact-title">
        <div className="wrap">
          <p className="eyebrow">Contact us</p>
          <h1 id="contact-title">
            We would love to <em>hear from you.</em>
          </h1>
          <p className="lede">
            Whether you are considering Annabel&apos;s or are already part of
            our community, our team is here to help.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-form-title">
        <div className="wrap form-layout">
          <aside className="form-aside">
            <p className="eyebrow">Come and say hello</p>
            <h2>Find us in the heart of Ekkamai.</h2>
            <div className="contact-methods">
              <a href="mailto:annabels@annabels.ac.th">
                <span className="method-icon">
                  <Mail aria-hidden="true" />
                </span>
                <span className="method-body">
                  <small>Email</small>
                  annabels@annabels.ac.th
                </span>
              </a>
              <a href="tel:+6623918181">
                <span className="method-icon">
                  <Phone aria-hidden="true" />
                </span>
                <span className="method-body">
                  <small>Telephone</small>
                  02 391 8181
                </span>
              </a>
              <div>
                <span className="method-icon">
                  <MapPin aria-hidden="true" />
                </span>
                <span className="method-body">
                  <small>Address</small>
                  {mapQuery}
                </span>
              </div>
            </div>
            <div className="photo-frame aside-photo">
              <Image
                src="/images/placeholders/contact.svg"
                alt="Placeholder for a photograph of Annabel's front gate on Ekamai Soi 10"
                width={1600}
                height={1000}
                sizes="(max-width: 960px) 92vw, 37vw"
              />
            </div>
          </aside>
          <div className="form-panel">
            <h2 id="contact-form-title">Send us a message</h2>
            <p>Complete the form and our team will be ready to help.</p>
            <InquiryForm kind="contact" />
          </div>
        </div>
      </section>

      <section className="section section-wash" aria-labelledby="map-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Our location</p>
            <h2 id="map-title">
              A green sanctuary in <em>central Bangkok.</em>
            </h2>
          </div>
          <div className="map-frame">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
              title="Google Map showing Annabel's Early Years"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}
