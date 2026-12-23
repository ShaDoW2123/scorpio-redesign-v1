"use client";

import { useEffect, useId, useRef, useState, FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/scorpio";

interface QuoteSectionProps {
  selectedService?: string;
}

type FieldKey = "name" | "email" | "phone" | "website" | "service" | "message";

export function QuoteSection({ selectedService }: QuoteSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const idPrefix = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [service, setService] = useState(selectedService || "SEO Optimization");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const validateField = (key: FieldKey, value: string): string => {
    const v = value.trim();
    if (key === "name") {
      return v.length >= 2 ? "" : "Please enter your name (at least 2 characters).";
    }
    if (key === "email") {
      if (!v) return "Please enter your business email address.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? ""
        : "Enter an email address in the format name@company.com.";
    }
    if (key === "phone") {
      if (!v) return "";
      const digits = v.replace(/[^\d]/g, "");
      return digits.length >= 7
        ? ""
        : "Enter a valid contact number with at least 7 digits.";
    }
    if (key === "website") {
      if (!v) return "";
      return v.includes(".")
        ? ""
        : "Enter a valid domain or URL (for example, yoursite.com).";
    }
    return "";
  };

  const handleBlur = (key: FieldKey, value: string) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) {
        next[key] = err;
        setLiveAnnouncement(err);
      } else {
        delete next[key];
      }
      return next;
    });
  };

  const handleChangeClear = (key: FieldKey, value: string) => {
    if (touched[key] && errors[key]) {
      const err = validateField(key, value);
      if (!err) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
        setLiveAnnouncement("");
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    const fields: [FieldKey, string][] = [
      ["name", name],
      ["email", email],
      ["phone", phone],
      ["website", website],
    ];
    let firstInvalidId: string | null = null;

    for (const [k, val] of fields) {
      const err = validateField(k, val);
      if (err) {
        nextErrors[k] = err;
        if (!firstInvalidId) firstInvalidId = `${idPrefix}-${k}`;
      }
    }

    setTouched({ name: true, email: true, phone: true, website: true });
    setErrors(nextErrors);

    if (firstInvalidId) {
      const firstErrMsg = Object.values(nextErrors)[0] || "Please review the highlighted fields.";
      setLiveAnnouncement(firstErrMsg);
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setSubmitted(true);
    setLiveAnnouncement(
      "Your inquiry summary is ready to send via WhatsApp or Email."
    );
  };

  const inquirySummary = `Hello Scorpio Technologies,%0AName: ${encodeURIComponent(
    name.trim()
  )}%0AEmail: ${encodeURIComponent(email.trim())}${
    phone.trim() ? `%0APhone: ${encodeURIComponent(phone.trim())}` : ""
  }${website.trim() ? `%0AWebsite: ${encodeURIComponent(website.trim())}` : ""}%0AService: ${encodeURIComponent(
    service
  )}${message.trim() ? `%0ADetails: ${encodeURIComponent(message.trim())}` : ""}`;

  const whatsappDispatchHref = `https://api.whatsapp.com/send/?phone=919710445243&text=${inquirySummary}&type=phone_number&app_absent=0`;
  const mailtoDispatchHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Quote Request: ${service} — ${name.trim()}`
  )}&body=${inquirySummary}`;

  return (
    <section
      id="quote"
      className="section-shell section-dark-wrap"
      aria-labelledby="quote-heading"
    >
      <div className="dark-grid-card quote-card">
        <div className="quote-grid">
          <div className="quote-info">
            <h2 id="quote-heading" className="section-heading-light">
              Need a free quote? Talk directly with our Chennai team.
            </h2>
            <p className="quote-lead">
              Reply within 24 hours. Share your website URL and target service, or
              reach our Kodambakkam office directly by phone or WhatsApp.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-row">
                <MapPin size={18} aria-hidden="true" className="contact-icon" />
                <div>
                  <p className="contact-label">Chennai Office</p>
                  <p className="contact-value">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="contact-detail-row">
                <Phone size={18} aria-hidden="true" className="contact-icon" />
                <div>
                  <p className="contact-label">Direct Telephone</p>
                  <p className="contact-links-inline">
                    {COMPANY_INFO.phones.map((p, i) => (
                      <span key={p.label}>
                        <a href={p.href} className="contact-inline-link">
                          {p.label}
                        </a>
                        {i < COMPANY_INFO.phones.length - 1 ? " / " : ""}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="contact-detail-row">
                <Mail size={18} aria-hidden="true" className="contact-icon" />
                <div>
                  <p className="contact-label">Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="contact-inline-link"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-direct-btn"
            >
              <MessageSquare size={16} aria-hidden="true" />
              <span>Chat on WhatsApp (+91 97104 45243)</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="quote-form-wrap">
            <div aria-live="polite" className="visually-hidden">
              {liveAnnouncement}
            </div>

            {submitted ? (
              <div className="quote-ready-panel" role="status">
                <h3 className="quote-ready-title">Your inquiry brief is ready</h3>
                <p className="quote-ready-copy">
                  Prepared for <strong>{service}</strong> ({name.trim()} —{" "}
                  {email.trim()}). Send it straight to our team via WhatsApp or
                  your email client:
                </p>
                <div className="quote-ready-actions">
                  <a
                    href={whatsappDispatchHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="submit-lime-btn"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <a href={mailtoDispatchHref} className="secondary-light-btn">
                    <span>Open in Email ({COMPANY_INFO.email})</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="edit-inquiry-btn"
                >
                  Edit inquiry details
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="quote-form-title"
                className="quote-form"
              >
                <h3 id="quote-form-title" className="quote-form-title">
                  Request a Free Quote
                </h3>

                <div className="form-field">
                  <label htmlFor={`${idPrefix}-name`} className="form-label">
                    Your Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={`${idPrefix}-name`}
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
                    aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
                    placeholder="e.g. Karthik Sundaram"
                    className={`form-input ${errors.name ? "is-invalid" : ""}`}
                  />
                  {errors.name && (
                    <p id={`${idPrefix}-name-err`} className="form-error">
                      Error: {errors.name}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor={`${idPrefix}-email`} className="form-label">
                    Business Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={`${idPrefix}-email`}
                    name="email"
                    type="email"
                    required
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
                    aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
                    placeholder="you@company.com"
                    className={`form-input ${errors.email ? "is-invalid" : ""}`}
                  />
                  {errors.email && (
                    <p id={`${idPrefix}-email-err`} className="form-error">
                      Error: {errors.email}
                    </p>
                  )}
                </div>

                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor={`${idPrefix}-phone`} className="form-label">
                      Phone / WhatsApp
                    </label>
                    <input
                      id={`${idPrefix}-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        handleChangeClear("phone", e.target.value);
                      }}
                      onBlur={(e) => handleBlur("phone", e.target.value)}
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={
                        errors.phone ? `${idPrefix}-phone-err` : undefined
                      }
                      placeholder="+91 98400 00000"
                      className={`form-input ${errors.phone ? "is-invalid" : ""}`}
                    />
                    {errors.phone && (
                      <p id={`${idPrefix}-phone-err`} className="form-error">
                        Error: {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor={`${idPrefix}-website`} className="form-label">
                      Website URL
                    </label>
                    <input
                      id={`${idPrefix}-website`}
                      name="website"
                      type="url"
                      autoComplete="url"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={website}
                      onChange={(e) => {
                        setWebsite(e.target.value);
                        handleChangeClear("website", e.target.value);
                      }}
                      onBlur={(e) => handleBlur("website", e.target.value)}
                      aria-invalid={errors.website ? "true" : "false"}
                      aria-describedby={
                        errors.website ? `${idPrefix}-website-err` : undefined
                      }
                      placeholder="https://yourcompany.com"
                      className={`form-input ${errors.website ? "is-invalid" : ""}`}
                    />
                    {errors.website && (
                      <p id={`${idPrefix}-website-err`} className="form-error">
                        Error: {errors.website}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor={`${idPrefix}-service`} className="form-label">
                    Service Needed
                  </label>
                  <select
                    id={`${idPrefix}-service`}
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="form-input form-select"
                  >
                    <option value="SEO Optimization">SEO Optimization</option>
                    <option value="Google Ads & PPC">Google Ads &amp; PPC</option>
                    <option value="Social Media Marketing">
                      Social Media Marketing (SMO)
                    </option>
                    <option value="Full Digital Marketing Growth">
                      Full Digital Marketing Growth
                    </option>
                    <option value="Web Design, Hosting, Networking or Staffing">
                      Web Design, Hosting, Networking or Staffing
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor={`${idPrefix}-message`} className="form-label">
                    Project Goals or Target City
                  </label>
                  <textarea
                    id={`${idPrefix}-message`}
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share target keywords, Chennai/Bhubaneswar focus, or timeline."
                    className="form-input form-textarea"
                  />
                </div>

                <button type="submit" className="submit-lime-btn submit-full">
                  <span>Prepare Quote Request</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
