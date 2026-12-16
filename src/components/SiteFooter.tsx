"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy, MessageCircle } from "lucide-react";
import { OurelMark } from "./OurelMark";
import { SITE_INFO } from "@/data/ourel";
import { InteractiveButton } from "./ui/InteractiveButton";
import { ScrollReveal } from "./ui/ScrollReveal";
import { Magnet } from "./ui/Magnet";

export function SiteFooter() {
  const shouldReduce = useReducedMotion();
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const nowStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${nowStr} IST`);
      } catch {
        setIstTime("New Delhi · Bhopal");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopy = async (value: string, key: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked cleanly falls back without erroring
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduce ? "auto" : "smooth" });
  };

  return (
    <>
      <footer id="site-footer" className="dark relative overflow-hidden bg-[#09080E] text-white border-t border-white/10">
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 pt-20 sm:pt-28 pb-28 md:pb-12">
          {/* Animated Conversion Hero Band */}
          <div className="pb-14 sm:pb-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <ScrollReveal
                as="h2"
                baseOpacity={0.62}
                fadeOutAtTop={false}
                className="font-display font-semibold text-[clamp(2.25rem,5vw,4.35rem)] tracking-[-0.03em] leading-[1.02] text-white"
              >
                Let&apos;s build what comes next
              </ScrollReveal>
              <p className="text-base sm:text-lg text-white/75 max-w-xl leading-relaxed">
                From strategic campaign scripting to full-scale soundstage production across{" "}
                <span className="text-[#C4B5FD] font-medium">
                  New Delhi and Bhopal.
                </span>
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
              <InteractiveButton href="/contact" variant="primary">
                Open Brief Desk
              </InteractiveButton>
              <Magnet strength={0.2}>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-[#A78BFA] text-sm font-medium text-white transition-colors"
                >
                  <span>WhatsApp Instant</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Magnet>
            </div>
          </div>

          {/* Structured Obsidian Footer Navigation & Interactive Copy Controls */}
          <div className="py-14 border-b border-white/10 grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <OurelMark size={40} />
                <div>
                  <p className="font-display font-semibold text-base text-white">
                    Ourel Ads
                  </p>
                  <p className="text-xs text-[#C4B5FD]">
                    Est. {SITE_INFO.founded} · {istTime || "New Delhi & Bhopal"}
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                Outreach, Understanding, Reach, Engagement, Loyalty. Advertising films and performance storytelling built in-house.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-medium text-[#C4B5FD]">
                Navigate
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  { href: "/work", label: "Work Archive" },
                  { href: "/services", label: "Capabilities" },
                  { href: "/about", label: "Studio & Process" },
                  { href: "/testimonials", label: "Testimonials" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 min-h-[44px] py-2 text-white/85 hover:text-white transition-colors"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#A78BFA] transition-[width] duration-200" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-medium text-[#C4B5FD]">
                Direct channels
              </h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2 rounded-[8px] bg-white/[0.04] border border-white/10 px-3.5 py-2">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="inline-flex items-center min-h-[44px] text-white hover:text-[#C4B5FD] truncate transition-colors"
                  >
                    {SITE_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_INFO.email, "email")}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-full bg-white/10 hover:bg-[#6D28D9] text-xs font-medium text-white transition-colors shrink-0"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-[8px] bg-white/[0.04] border border-white/10 px-3.5 py-2">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center min-h-[44px] text-white hover:text-[#C4B5FD] truncate transition-colors"
                  >
                    {SITE_INFO.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_INFO.phone, "phone")}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-full bg-white/10 hover:bg-[#6D28D9] text-xs font-medium text-white transition-colors shrink-0"
                  >
                    {copiedKey === "phone" ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <span className="sr-only" aria-live="polite">
                {copiedKey ? `Copied ${copiedKey} to clipboard` : ""}
              </span>
            </div>

            <div className="md:col-span-2 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="text-xs font-medium text-[#C4B5FD]">
                  Social
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href={SITE_INFO.instagramHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 min-h-[44px] py-2 text-white/85 hover:text-[#C4B5FD]"
                    >
                      Instagram {SITE_INFO.instagramHandle}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_INFO.linkedinHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 min-h-[44px] py-2 text-white/85 hover:text-[#C4B5FD]"
                    >
                      LinkedIn {SITE_INFO.linkedinHandle}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              <Magnet strength={0.2}>
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Scroll back to top"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full border border-white/20 bg-white/5 hover:border-[#A78BFA] hover:text-[#C4B5FD] text-xs font-medium text-white transition-colors self-start md:self-end"
                >
                  <span>Back to top</span>
                  <ArrowUp size={14} aria-hidden="true" />
                </button>
              </Magnet>
            </div>
          </div>

          {/* Animated Oversized Closing Signature Wordmark */}
          <div className="pt-10 pb-4 overflow-hidden">
            <motion.p
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, transform: "translate3d(0, 28px, 0)" }}
              whileInView={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: shouldReduce ? 0.01 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-semibold tracking-[-0.04em] leading-[0.86] text-[clamp(3.2rem,14vw,11.5rem)] text-white/[0.08] hover:text-white/[0.14] transition-colors duration-300 select-none text-center"
            >
              Ourel Ads
            </motion.p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60 border-t border-white/10">
            <p>© {new Date().getFullYear()} Ourel Ads. All rights reserved.</p>
            <p className="tabular-nums text-white/75">
              Outreach · Understanding · Reach · Engagement · Loyalty
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky accessible WhatsApp floating button on mobile viewports */}
      <a
        href={SITE_INFO.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Ourel Ads on WhatsApp"
        className="md:hidden fixed bottom-5 right-5 z-40 w-[52px] h-[52px] rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] border border-white/20 text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
      >
        <MessageCircle size={22} aria-hidden="true" />
      </a>
    </>
  );
}
