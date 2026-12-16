"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { BUDGET_TIERS, SERVICES_LIST, SITE_INFO } from "@/data/ourel";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactFormSection({ defaultService = "" }: { defaultService?: string }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  const validate = () => {
    if (name.trim().length < 2) return "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid work email.";
    if (message.trim().length < 10) return "Please share a short brief (at least 10 characters).";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") {
      // Bot silently accepted without network call
      setStatus("success");
      return;
    }

    const err = validate();
    if (err) {
      setErrorText(err);
      setStatus("error");
      return;
    }

    setErrorText("");
    setStatus("submitting");

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (!endpoint) {
      // Honest explicit fallback until client connects live PHP/Formspree/API endpoint
      await new Promise((r) => setTimeout(r, 450));
      setStatus("success");
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          budget,
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Request returned ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorText(
        "We could not reach the submission server. Please email info@ourelads.com or message us directly on WhatsApp."
      );
    }
  };

  const mailtoSubject = encodeURIComponent(`Project Inquiry${company ? ` — ${company}` : ""}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nService: ${service}\nBudget: ${budget}\n\nBrief:\n${message}`
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="overflow-x-clip py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]"
            >
              Tell us what you are launching
            </h2>
          </div>

          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            Share your timeline, goals, and formats. Our creative strategy desk in New Delhi and studio unit in Bhopal respond within one business day.
          </p>

          <div className="space-y-3 pt-2 border-t border-[var(--rule-hairline)]">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center justify-between min-h-[52px] px-4 rounded-[8px] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] border border-[var(--rule-hairline)] text-[var(--ink-primary)] transition-colors"
            >
              <span className="inline-flex items-center gap-3 text-sm font-medium">
                <Mail size={16} className="text-[var(--accent-bright)]" aria-hidden="true" />
                {SITE_INFO.email}
              </span>
              <ArrowUpRight size={15} className="text-[var(--ink-secondary)]" aria-hidden="true" />
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="flex items-center justify-between min-h-[52px] px-4 rounded-[8px] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] border border-[var(--rule-hairline)] text-[var(--ink-primary)] transition-colors"
            >
              <span className="inline-flex items-center gap-3 text-sm font-medium">
                <Phone size={16} className="text-[var(--accent-bright)]" aria-hidden="true" />
                {SITE_INFO.phone}
              </span>
              <ArrowUpRight size={15} className="text-[var(--ink-secondary)]" aria-hidden="true" />
            </a>

            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between min-h-[52px] px-4 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors"
            >
              <span className="inline-flex items-center gap-3 text-sm font-medium">
                <MessageCircle size={16} aria-hidden="true" />
                Message on WhatsApp
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="rounded-[10px] bg-[var(--bg-surface)] border border-[var(--rule-hairline)] p-6 sm:p-8">
            {status === "success" ? (
              <div role="status" className="py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[var(--state-success)]/15 text-[var(--state-success)] flex items-center justify-center">
                  <CheckCircle2 size={24} aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                  Brief received locally
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-lg">
                  Thank you, <span className="font-medium text-[var(--ink-primary)]">{name}</span>. Your project details are validated. Because the production backend endpoint is marked{" "}
                  <code className="px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--rule-hairline)] text-xs">
                    [NEEDS CLIENT INPUT]
                  </code>{" "}
                  while reviewing this local rebuild, you can also send your filled brief in one click via email:
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`mailto:${SITE_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="btn-primary"
                  >
                    Open pre-filled email
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setMessage("");
                    }}
                    className="btn-secondary"
                  >
                    Submit another brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Spam Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Leave blank</label>
                  <input
                    id="website-field"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {status === "error" && errorText && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-[4px] bg-[#B91C1C]/8 border border-[#B91C1C]/25 text-sm text-[#B91C1C]"
                  >
                    {errorText}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Mehta"
                      className="w-full min-h-[48px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-bright)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Brand or startup name"
                      className="w-full min-h-[48px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-bright)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan@company.com"
                      className="w-full min-h-[48px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-bright)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[48px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-bright)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
                      Service
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full min-h-[48px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:border-[var(--accent-bright)]"
                    >
                      <option value="">Select a capability</option>
                      {SERVICES_LIST.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full min-h-[48px] px-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] focus:border-[var(--accent-bright)]"
                    >
                      <option value="">Select budget range</option>
                      {BUDGET_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
                    Project Brief *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What formats, timelines, or campaign goals are we working toward?"
                    className="w-full p-3.5 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-bright)]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-primary disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        Sending brief...
                      </span>
                    ) : (
                      "Send campaign brief"
                    )}
                  </button>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Form backend destination{" "}
                    <code className="px-1 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--rule-hairline)]">
                      [NEEDS CLIENT INPUT]
                    </code>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
