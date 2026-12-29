"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { CITIES_LIST, SITE_INFO, STUDIO_SERVICES } from "@/data/saiStudio";
import { InteractiveButton } from "./ui/InteractiveButton";
import { BlurText } from "./ui/BlurText";

interface ContactFormSectionProps {
  initialService?: string;
}

export function ContactFormSection({ initialService }: ContactFormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [city, setCity] = useState(CITIES_LIST[0]);
  const [service, setService] = useState(
    initialService || STUDIO_SERVICES[0].title
  );
  const [message, setMessage] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!initialService) return;
    const matchById = STUDIO_SERVICES.find(
      (s) => String(s.serviceId) === initialService || s.slug === initialService
    );
    setService(matchById ? matchById.title : initialService);
  }, [initialService]);

  const buildWhatsappSummaryUrl = () => {
    const summary = [
      `Namaste Sai Digital Studio,`,
      `Name: ${name || "[Your Name]"}`,
      `Phone: ${phone || "[Your Phone]"}`,
      eventDate ? `Event Date: ${eventDate}` : null,
      `City: ${city}`,
      `Enquiry: ${service}`,
      message ? `Notes: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/917978681115?text=${encodeURIComponent(summary)}`;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Booking Enquiry — ${service} (${city})`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "N/A"}\nEvent Date: ${
        eventDate || "Not decided yet"
      }\nCity: ${city}\nService / Package: ${service}\n\nMessage:\n${message}`
    );
    return `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteHoneypot) return;

    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Please provide a valid 10-digit mobile or WhatsApp number.");
      return;
    }
    if (!message.trim()) {
      setErrorMsg("Please share your venue, ceremony dates, or session details.");
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)]/84 backdrop-blur-[2px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Studio Briefing Desk */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
              Check Availability · Odisha Weddings
            </span>
            <BlurText
              as="h2"
              id="contact-heading"
              mode="scroll"
              text="Reserve your dates with Sai Digital Studio"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]"
            />
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Share your event date, venue city, and photography style. We reply promptly by WhatsApp or phone from our Redhua studio desk.
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-[var(--rule-hairline)]">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between min-h-[52px] px-5 rounded-[10px] bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle size={18} aria-hidden="true" />
                <span>WhatsApp Studio Desk</span>
              </span>
              <span className="text-xs font-medium text-white">Instant chat</span>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="flex items-center justify-between min-h-[52px] px-5 rounded-[10px] bg-[var(--bg-surface)] border border-[var(--rule-strong)] hover:border-[var(--accent-metallic)] text-[var(--ink-primary)] text-sm font-medium transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone size={17} className="text-[var(--accent-bright)]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_INFO.phone}</span>
              </span>
              <span className="text-xs text-[var(--ink-muted)]">Call directly</span>
            </a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center justify-between min-h-[52px] px-5 rounded-[10px] bg-[var(--bg-surface)] border border-[var(--rule-strong)] hover:border-[var(--accent-metallic)] text-[var(--ink-primary)] text-sm font-medium transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail size={17} className="text-[var(--accent-bright)]" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </span>
              <span className="text-xs text-[var(--ink-muted)]">Email brief</span>
            </a>
          </div>

          <p className="text-xs text-[var(--ink-muted)] leading-relaxed flex flex-wrap items-center gap-x-1.5">
            <span>Transparent booking terms (30% advance · 60% first day · 10% on delivery).</span>
            <Link
              href="/terms"
              className="inline-flex items-center min-h-[44px] text-[var(--accent-bright)] font-medium underline underline-offset-4"
            >
              Read all clauses
            </Link>
          </p>
        </div>

        {/* Right Date & City Booking Form */}
        <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--rule-hairline)] rounded-[14px] p-6 sm:p-9 shadow-[0_12px_36px_rgba(24,21,18,0.06)]">
          {submitted ? (
            <div className="space-y-5 py-6">
              <div className="inline-flex items-center gap-2.5 text-[var(--accent-bright)]">
                <CheckCircle2 size={24} aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                  Enquiry Prepared
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)]">
                Thank you, {name}. Send your brief directly to our team:
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                This preview does not store form submissions on a backend database yet ([MISSING — Backend Webhook]). Tap either option below to dispatch your filled date &amp; city summary directly to Biswajit Biswal:
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsappSummaryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-sm font-semibold transition-colors"
                >
                  <Mail size={17} aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[48px] px-5 rounded-full border border-[var(--rule-strong)] text-xs font-medium text-[var(--ink-primary)]"
                >
                  Edit enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave empty</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHoneypot}
                  onChange={(e) => setWebsiteHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Subham & Ananya"
                    className="w-full min-h-[46px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-metallic)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full min-h-[46px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-metallic)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Event Date (Optional)
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-metallic)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-city"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Event City / District
                  </label>
                  <select
                    id="enquiry-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-metallic)]"
                  >
                    {CITIES_LIST.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[46px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-metallic)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Service or Package
                  </label>
                  <select
                    id="enquiry-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-metallic)]"
                  >
                    {STUDIO_SERVICES.map((srv) => (
                      <option key={srv.slug} value={srv.title}>
                        {srv.title}
                      </option>
                    ))}
                    <option value="Cinematic Wedding Package">
                      Cinematic Wedding Package (₹27,500–₹1,05,500)
                    </option>
                    <option value="Professional Silver / Gold Package">
                      Professional Silver / Gold Package (₹74,999–₹2,89,999)
                    </option>
                    <option value="Both Side 4-Day Package">
                      Both Side 4-Day Package (₹1,25,000–₹1,99,000)
                    </option>
                    <option value="Pre-Wedding Package">
                      Pre-Wedding Package (₹25,500–₹60,500)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)] mb-1.5"
                >
                  Venue, Ritual Schedule &amp; Notes *
                </label>
                <textarea
                  id="enquiry-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share ceremony days (Haldi, Wedding, Reception), tentative venue, or pre-wedding locations..."
                  className="w-full p-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-metallic)] resize-y"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-red-700 dark:text-red-400">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <InteractiveButton type="submit" variant="primary">
                  Prepare Date Enquiry
                </InteractiveButton>
                <span className="text-xs text-[var(--ink-muted)]">
                  Replies directly from {SITE_INFO.phone}
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
