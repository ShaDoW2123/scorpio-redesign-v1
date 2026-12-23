"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { COMPANY_INFO, TESTIMONIALS } from "@/data/scorpio";
import {
  ABOUT_CLIENT_ROSTER,
  ABOUT_CORE_CAPABILITIES,
  ABOUT_PILLARS,
  BLOG_POSTS,
  WORK_CASE_STUDIES,
} from "@/data/scorpio-pages";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SmoothMotionController } from "./SmoothMotionController";
import { SplitText } from "./reactbits/SplitText";
import { Magnet } from "./reactbits/Magnet";
import "@/app/regional-landing.css";
import "@/app/subpages.css";

export function AboutPageClient() {
  const formId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [touched, setTouched] = useState<{ name?: boolean; phone?: boolean; email?: boolean }>({});
  const [submitted, setSubmitted] = useState(false);
  const [liveStatus, setLiveStatus] = useState("");

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const featuredCases = WORK_CASE_STUDIES.slice(0, 4);
  const recentPosts = BLOG_POSTS.slice(0, 3);

  const validateField = (key: "name" | "phone" | "email", val: string) => {
    const v = val.trim();
    if (key === "name") {
      return v.length >= 2 ? "" : "Please enter your name (at least 2 characters).";
    }
    if (key === "phone") {
      const digits = v.replace(/[^\d]/g, "");
      return digits.length >= 7 ? "" : "Enter a valid phone or WhatsApp number.";
    }
    if (key === "email" && v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? ""
        : "Enter an email address in the format name@company.com.";
    }
    return "";
  };

  const handleBlur = (key: "name" | "phone" | "email", val: string) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, val);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) {
        next[key] = err;
        setLiveStatus(err);
      } else {
        delete next[key];
      }
      return next;
    });
  };

  const handleChangeClear = (key: "name" | "phone" | "email", val: string) => {
    if (touched[key] && errors[key]) {
      if (!validateField(key, val)) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
        setLiveStatus("");
      }
    }
  };

  const handleCallbackSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; email?: string } = {};
    const nameErr = validateField("name", name);
    const phoneErr = validateField("phone", phone);
    const emailErr = validateField("email", email);
    if (nameErr) nextErrors.name = nameErr;
    if (phoneErr) nextErrors.phone = phoneErr;
    if (emailErr) nextErrors.email = emailErr;

    setTouched({ name: true, phone: true, email: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = nextErrors.name
        ? "name"
        : nextErrors.phone
          ? "phone"
          : "email";
      setLiveStatus(nextErrors[firstKey] || "Please review highlighted fields.");
      document.getElementById(`${formId}-${firstKey}`)?.focus();
      return;
    }

    setSubmitted(true);
    setLiveStatus("Callback brief prepared. Choose WhatsApp or Email to send.");
  };

  const callbackText = `Hello Scorpio Technologies,%0APlease arrange a callback.%0AName: ${encodeURIComponent(
    name.trim()
  )}%0APhone: ${encodeURIComponent(phone.trim())}${
    email.trim() ? `%0AEmail: ${encodeURIComponent(email.trim())}` : ""
  }`;
  const callbackWhatsAppHref = `https://api.whatsapp.com/send/?phone=919710445243&text=${callbackText}&type=phone_number&app_absent=0`;
  const callbackMailHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Callback Request — ${name.trim()}`
  )}&body=${callbackText}`;

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <>
      <SmoothMotionController />
      <a href="#main-content" className="visually-hidden skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        {/* 1. Marino-Inspired Split Hero anchored in Scorpio's Chennai heritage */}
        <section className="marino-about-hero" aria-labelledby="about-hero-heading">
          <div className="atlas-container marino-hero-grid">
            <div className="marino-hero-copy">
              <h1 id="about-hero-heading" className="atlas-hero-h1">
                <SplitText text="About" />{" "}
                <span className="atlas-hero-highlight">Scorpio.</span>
              </h1>

              <div className="marino-hero-intro-row">
                <span className="marino-est-pill">Est. 1999</span>
                <p className="marino-hero-desc">
                  Scorpio&apos;s Technologies India Pvt Ltd was established in 1999 in
                  Chennai to deliver high-quality web design, custom application
                  development, hosting, networking, staffing, and search engine
                  optimization built around real commercial outcomes.
                </p>
              </div>

              <div className="marino-hero-actions">
                <Magnet>
                  <a href="/contact" className="atlas-primary-cta hero-cta-quote">
                    <span className="pill-cta-label">Work with us</span>
                    <span className="pill-cta-arrow" aria-hidden="true">
                      <ArrowRight size={16} strokeWidth={2.2} />
                    </span>
                  </a>
                </Magnet>

                <div className="marino-direct-links">
                  <a href={`mailto:${COMPANY_INFO.email}`} className="marino-direct-link">
                    <Mail size={15} aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <a href="tel:+919710445243" className="marino-direct-link">
                    <Phone size={15} aria-hidden="true" />
                    <span>+91 97104 45243</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="marino-hero-visual">
              <span className="marino-float-badge">
                Proudly from Chennai
              </span>
              <figure className="marino-hero-frame">
                <img
                  src="/assets/plates/showcase-garc.webp"
                  alt="Global Automotive Research Centre (GARC) digital platform built by Scorpio Technologies"
                />
                <figcaption className="marino-frame-caption">
                  25+ Years · Kodambakkam, Chennai HQ · 1200+ Projects Delivered
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 2. Mission Statement + Heritage Split Band */}
        <section className="marino-mission-band" aria-labelledby="mission-heading">
          <div className="atlas-container marino-mission-grid">
            <div className="marino-mission-copy" data-reveal>
              <h2 id="mission-heading" className="atlas-h2">
                Our mission? Help your business reach its online potential.
              </h2>
              <p className="marino-body-copy">
                Whether launching a B2B engineering brand, higher-education institution,
                hospitality group, or heritage storefront, we make sure your
                requirements are clearly understood and defined first so websites,
                automation, and SEO channels produce real inquiries rather than wasted spend.
              </p>
              <a href="/contact" className="atlas-inline-link">
                <span>Contact Chennai office</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <figure className="marino-mission-frame" data-reveal>
              <img
                src="/assets/plates/showcase-hayagrivas.webp"
                alt="Hayagrivas Silk House storefront supported by Scorpio Technologies SEO"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* 3. Elevated White Rounded Story & Interactive "Request Call Back" Card */}
        <section className="marino-card-wrap" aria-labelledby="story-callback-heading">
          <div className="marino-white-card marino-story-grid" data-reveal>
            <div className="marino-callback-col">
              <h2 id="story-callback-heading" className="marino-card-h2">
                Built on consistency, competitive craft, and timely delivery.
              </h2>

              <div role="status" aria-live="polite" className="visually-hidden">
                {liveStatus}
              </div>

              {submitted ? (
                <div className="marino-callback-ready">
                  <p className="marino-callback-ready-title">
                    Callback request prepared for {name.trim()}
                  </p>
                  <p className="marino-body-copy">
                    Our Kodambakkam team responds within 24 hours. Send directly via
                    WhatsApp or open your pre-filled email below.
                  </p>
                  <div className="marino-callback-actions">
                    <a
                      href={callbackWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="submit-lime-btn"
                    >
                      <span>Send via WhatsApp</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <a href={callbackMailHref} className="marino-dark-pill">
                      <span>Open in Email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="marino-reset-link"
                  >
                    Edit callback details
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleCallbackSubmit}
                  noValidate
                  aria-labelledby="story-callback-heading"
                  className="marino-callback-form"
                >
                  <div className="marino-field">
                    <label htmlFor={`${formId}-name`} className="marino-label">
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-name`}
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        handleChangeClear("name", e.target.value);
                      }}
                      onBlur={(e) => handleBlur("name", e.target.value)}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                      placeholder="Your full name"
                      className={`marino-input ${errors.name ? "is-invalid" : ""}`}
                    />
                    {errors.name && (
                      <p id={`${formId}-name-err`} className="marino-err">
                        Error: {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="marino-field">
                    <label htmlFor={`${formId}-phone`} className="marino-label">
                      Phone / WhatsApp <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        handleChangeClear("phone", e.target.value);
                      }}
                      onBlur={(e) => handleBlur("phone", e.target.value)}
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
                      placeholder="+91 98400 00000"
                      className={`marino-input ${errors.phone ? "is-invalid" : ""}`}
                    />
                    {errors.phone && (
                      <p id={`${formId}-phone-err`} className="marino-err">
                        Error: {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="marino-field">
                    <label htmlFor={`${formId}-email`} className="marino-label">
                      Business Email
                    </label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        handleChangeClear("email", e.target.value);
                      }}
                      onBlur={(e) => handleBlur("email", e.target.value)}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                      placeholder="you@company.com"
                      className={`marino-input ${errors.email ? "is-invalid" : ""}`}
                    />
                    {errors.email && (
                      <p id={`${formId}-email-err`} className="marino-err">
                        Error: {errors.email}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="submit-lime-btn">
                    <span>Request Call Back</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            <div className="marino-story-col">
              <p className="marino-body-copy">
                Since 1999, Scorpio&apos;s Technologies India Pvt Ltd has redefined standards
                for custom website designing, web application engineering, web hosting,
                networking, staffing, and ethical SEO from Kodambakkam, Chennai. Our
                solutions span diversified industries rather than locking clients into one
                vertical or bloated template tier.
              </p>

              <div className="marino-story-divider">
                <h3 className="marino-sub-h3">Ready to grow?</h3>
                <p className="marino-body-copy">
                  With more than 25+ years in Chennai and over 1200+ completed projects for
                  1020+ satisfied clients across India and Bhubaneswar, our team pairs direct
                  technical ownership with transparent reporting.
                </p>
                <a href="/contact" className="marino-dark-pill">
                  <span>Contact</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Four Operating Principles Row (live about.php pillars) */}
        <section className="marino-pillars-band" aria-labelledby="pillars-heading">
          <div className="atlas-container">
            <h2 id="pillars-heading" className="visually-hidden">
              Why clients choose Scorpio Technologies
            </h2>
            <div className="marino-pillars-grid">
              {ABOUT_PILLARS.map((pillar) => (
                <article key={pillar.id} className="marino-pillar-card" data-reveal>
                  <h3 className="marino-pillar-title">{pillar.title}</h3>
                  <p className="marino-pillar-desc">{pillar.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Verified Client Roster Marquee */}
        <section className="marino-roster-band" aria-label="Verified Scorpio clients">
          <div className="marino-roster-track">
            {[...ABOUT_CLIENT_ROSTER, ...ABOUT_CLIENT_ROSTER].map((client, idx) => (
              <span
                key={`${client}-${idx}`}
                className="marino-roster-item"
                aria-hidden={idx >= ABOUT_CLIENT_ROSTER.length}
              >
                {client}
              </span>
            ))}
          </div>
        </section>

        {/* 6. Services Capability Rounded White Card */}
        <section className="marino-card-wrap" aria-labelledby="about-services-heading">
          <div className="marino-white-card" data-reveal>
            <h2 id="about-services-heading" className="marino-card-h2">
              Our Services
            </h2>
            <p className="marino-body-copy marino-services-lead">
              From our Chennai studio supporting businesses across Tamil Nadu, Odisha
              (Bhubaneswar), India, and abroad, we deliver focused digital marketing and IT
              infrastructure under one roof.
            </p>
            <ul className="marino-capability-pills">
              {ABOUT_CORE_CAPABILITIES.map((cap) => (
                <li key={cap.label}>
                  <a href={cap.href} className="marino-outline-pill">
                    {cap.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Dark Rounded Case Studies & Interactive Testimonial Switcher */}
        <section className="marino-dark-wrap" aria-labelledby="about-results-heading">
          <div className="marino-dark-panel">
            <div className="marino-results-header" data-reveal>
              <h2 id="about-results-heading" className="atlas-h2-light">
                We let our results do the talking.
              </h2>
              <div className="marino-results-aside">
                <p className="marino-results-desc">
                  From accredited automotive testing campuses and higher-education colleges
                  to heritage silk houses and hospitality groups, our work focuses on
                  measurable visibility and durable digital craft.
                </p>
                <a href="/work" className="atlas-all-services-link">
                  <span>Explore full portfolio</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="marino-case-grid">
              {featuredCases.map((project) => (
                <article key={project.id} className="marino-case-card" data-reveal>
                  <div className="marino-case-media">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                  </div>
                  <div className="marino-case-body">
                    <h3 className="marino-case-title">{project.name}</h3>
                    <p className="marino-case-summary">{project.outcomeNote}</p>
                    <div className="marino-case-footer">
                      <a href="/work" className="marino-case-link">
                        <span>View work</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </a>
                      <ul className="marino-case-tags">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Testimonial Switcher */}
            <div className="marino-testimonial-box" aria-live="polite">
              <div className="marino-testimonial-content">
                <blockquote className="marino-testimonial-quote">
                  “{currentTestimonial.quote}”
                </blockquote>
                <p className="marino-testimonial-author">
                  {currentTestimonial.name} · {currentTestimonial.organization}
                </p>
              </div>
              <div className="marino-testimonial-controls">
                <div className="marino-circle-btns">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Previous testimonial"
                    className="marino-circle-btn"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label="Next testimonial"
                    className="marino-circle-btn"
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
                <span className="marino-counter">
                  {testimonialIdx + 1} / {TESTIMONIALS.length}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Kinetic Credentials Marquee & Mid-Page CTA */}
        <section className="marino-kinetic-band" aria-label="Company track record">
          <div className="marino-kinetic-wrap">
            <div className="marino-kinetic-badges">
              <span className="marino-kinetic-badge is-left">25+ Years Experience</span>
              <span className="marino-kinetic-badge is-right">1200+ Projects Done</span>
            </div>
            <div className="marino-kinetic-track" aria-hidden="true">
              <span>
                25+ Years Experience · 1200+ Projects Done · 1020+ Satisfied Clients · 17+
                Awards · Established 1999 Chennai ·
              </span>
              <span>
                25+ Years Experience · 1200+ Projects Done · 1020+ Satisfied Clients · 17+
                Awards · Established 1999 Chennai ·
              </span>
            </div>
          </div>

          <div className="marino-mid-cta">
            <p className="marino-mid-cta-text">
              Send us your requirements and let&apos;s talk
            </p>
            <a href="/contact" className="submit-lime-btn">
              <span>Contact Us</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 9. Latest Insights Preview Band (links into /blog) */}
        <section className="marino-insights-band" aria-labelledby="about-blog-heading">
          <div className="atlas-container">
            <div className="marino-insights-head">
              <h2 id="about-blog-heading" className="atlas-h2-light">
                What&apos;s new in Scorpio Insights?
              </h2>
              <a href="/blog" className="atlas-all-services-link">
                <span>View all articles</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="marino-insights-grid">
              {recentPosts.map((post) => (
                <article key={post.id} className="marino-insight-card" data-reveal>
                  <div className="marino-insight-meta">
                    <span>{post.date}</span>
                    <span>{post.category}</span>
                  </div>
                  <h3 className="marino-insight-title">{post.title}</h3>
                  <p className="marino-insight-summary">{post.summary}</p>
                  <a href={`/blog#${post.id}`} className="marino-case-link">
                    <span>Read article</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="subpage" />
    </>
  );
}
