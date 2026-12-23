"use client";

import { Mail, MapPin, MessageSquare, Phone, Plus } from "lucide-react";
import { COMPANY_INFO, FAQS } from "@/data/scorpio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SmoothMotionController } from "./SmoothMotionController";
import { QuoteSection } from "./QuoteSection";
import { SplitText } from "./reactbits/SplitText";
import "@/app/regional-landing.css";
import "@/app/subpages.css";

export function ContactPageClient() {
  return (
    <>
      <SmoothMotionController />
      <a href="#main-content" className="visually-hidden skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="subpage-hero" aria-labelledby="contact-hero-heading">
          <div className="atlas-container">
            <h1 id="contact-hero-heading" className="atlas-hero-h1">
              <SplitText text="Let's Work" />{" "}
              <span className="atlas-hero-highlight">Together.</span>
            </h1>
            <p className="subpage-lead">
              <strong>Reply within 24 hours.</strong> Reach {COMPANY_INFO.legalName}{" "}
              at our Kodambakkam, Chennai headquarters by phone, email, WhatsApp,
              or the structured quote inquiry form below.
            </p>
          </div>
        </section>

        <section
          className="section-shell section-mist"
          aria-labelledby="contact-channels-heading"
        >
          <div className="atlas-container">
            <h2 id="contact-channels-heading" className="visually-hidden">
              Direct office and phone contact details
            </h2>

            <div className="contact-cards-grid">
              <article className="contact-channel-card" data-reveal>
                <span className="atlas-icon-badge" style={{ background: "#3b0a0e" }}>
                  <MapPin size={19} aria-hidden="true" />
                </span>
                <h3 className="contact-channel-title">Chennai Headquarters</h3>
                <p className="marino-body-copy" style={{ marginTop: 0 }}>
                  {COMPANY_INFO.address}
                </p>
                <p className="marino-body-copy" style={{ marginTop: 0, fontSize: "0.9rem" }}>
                  Supporting regional projects across Chennai, Tamil Nadu,
                  Bhubaneswar (Odisha), and national India.
                </p>
              </article>

              <article className="contact-channel-card" data-reveal>
                <span className="atlas-icon-badge" style={{ background: "#3b0a0e" }}>
                  <Phone size={19} aria-hidden="true" />
                </span>
                <h3 className="contact-channel-title">Direct Phone Lines</h3>
                <ul className="contact-channel-list">
                  {COMPANY_INFO.phones.map((phone) => (
                    <li key={phone.label}>
                      <a href={phone.href}>{phone.label}</a>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="contact-channel-card" data-reveal>
                <span className="atlas-icon-badge" style={{ background: "#3b0a0e" }}>
                  <Mail size={19} aria-hidden="true" />
                </span>
                <h3 className="contact-channel-title">Email &amp; WhatsApp</h3>
                <ul className="contact-channel-list">
                  <li>
                    <a href={`mailto:${COMPANY_INFO.email}`}>
                      {COMPANY_INFO.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageSquare size={15} style={{ flexShrink: 0, marginRight: "0.4rem" }} aria-hidden="true" />
                      <span>WhatsApp: +91 97104 45243</span>
                    </a>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <QuoteSection />

        <section
          className="section-shell"
          aria-labelledby="contact-faq-heading"
        >
          <div className="atlas-container atlas-faq-split">
            <div className="atlas-faq-intro" data-reveal>
              <h2 id="contact-faq-heading" className="atlas-h2">
                Helpful answers before reaching out.
              </h2>
              <p className="section-lead">
                Prefer speaking directly right now? Call our Kodambakkam desk
                between working hours across five days.
              </p>
            </div>

            <div className="atlas-faq-stack" data-reveal>
              {FAQS.slice(0, 3).map((faq, idx) => (
                <details
                  key={faq.id}
                  name="contact-faq"
                  className="atlas-faq-item"
                  open={idx === 0}
                >
                  <summary className="atlas-faq-summary">
                    <span className="atlas-faq-q-wrap">
                      <span className="atlas-faq-num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="atlas-faq-q">{faq.question}</span>
                    </span>
                    <span className="atlas-faq-toggle" aria-hidden="true">
                      <Plus size={16} strokeWidth={2.2} />
                    </span>
                  </summary>
                  <div className="atlas-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="subpage" />
    </>
  );
}
