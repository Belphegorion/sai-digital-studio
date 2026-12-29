"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/saiStudio";
import { SaiLogo } from "./SaiLogo";
import { CharRollText } from "./ui/CharRollText";

const FOOTER_EXPLORE = [
  { label: "Portfolio", href: "/work" },
  { label: "Cinema Films", href: "/films" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Reviews & FAQ", href: "/testimonials" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Book Date", href: "/contact" },
];

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl) return;
    const check = () => {
      const r = footerEl.getBoundingClientRect();
      setFooterInView(r.top < window.innerHeight - 40 && r.bottom > 0);
    };
    check();
    let obs: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setFooterInView(true);
          } else {
            check();
          }
        },
        { rootMargin: "0px 0px -40px 0px", threshold: 0 }
      );
      obs.observe(footerEl);
    }
    window.addEventListener("scroll", check, { passive: true });
    document.addEventListener("scroll", check, { passive: true, capture: true });
    window.addEventListener("resize", check, { passive: true });
    return () => {
      obs?.disconnect();
      window.removeEventListener("scroll", check);
      document.removeEventListener("scroll", check, { capture: true });
      window.removeEventListener("resize", check);
    };
  }, []);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard blocked on insecure context
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        ref={footerRef}
        id="site-footer"
        className="dark plinth-dark relative z-10 bg-[#141313] text-[#F5F0E6] border-t border-[#C9A24D]/25"
      >
        {/* Top Coverage Strip */}
        <div className="border-b border-white/10">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#E2BE6B]">
              Serving All Across Coastal Odisha
            </p>
            <p className="text-xs text-[#C7BFAF] tracking-wide">
              {SITE_INFO.areasServed.join("  ·  ")}
            </p>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-9 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 lg:gap-12">
          {/* Studio Identity */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3.5">
              <SaiLogo size={46} />
              <div>
                <p className="font-display text-2xl font-medium tracking-[-0.015em] text-[#F5F0E6]">
                  Sai Digital Studio
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#E2BE6B] mt-0.5">
                  Redhua, Jagatsinghpur · Est. {SITE_INFO.founded}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#C7BFAF] leading-relaxed max-w-md">
              {SITE_INFO.footerCraftStatement}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#C9A24D] text-xs font-medium text-[#F5F0E6] transition-colors"
              >
                <span>Facebook</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#C9A24D] text-xs font-medium text-[#F5F0E6] transition-colors"
              >
                <span>YouTube</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E2BE6B]">
              Navigate
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-1.5">
              {FOOTER_EXPLORE.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[40px] text-sm text-[#C7BFAF] hover:text-[#E2BE6B] transition-colors"
                  >
                    <CharRollText text={link.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Desk & Map */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E2BE6B]">
              Studio Desk
            </h3>

            <div className="space-y-3 text-sm text-[#C7BFAF]">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin size={16} className="text-[#C9A24D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full bg-white/[0.05] border border-white/15 hover:border-[#C9A24D] text-[#F5F0E6] tabular-nums transition-colors"
                >
                  <Phone size={14} className="text-[#E2BE6B]" aria-hidden="true" />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.phone, "phone")}
                  aria-label="Copy phone number"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.05] border border-white/15 hover:border-[#C9A24D] text-[#C7BFAF] hover:text-[#F5F0E6] transition-colors"
                >
                  {copiedField === "phone" ? (
                    <Check size={15} className="text-[#E2BE6B]" aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center min-h-[44px] text-sm text-[#F5F0E6] hover:text-[#E2BE6B] underline underline-offset-4 decoration-[#C9A24D]/40 transition-colors"
                >
                  {SITE_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_INFO.email, "email")}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.05] border border-white/15 hover:border-[#C9A24D] text-[#C7BFAF] hover:text-[#F5F0E6] transition-colors"
                >
                  {copiedField === "email" ? (
                    <Check size={14} className="text-[#E2BE6B]" aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-2">
                <a
                  href={SITE_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#C9A24D] hover:bg-[#E2BE6B] text-[#141313] text-xs font-semibold transition-colors"
                >
                  <span>Directions on Maps</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setShowMap((prev) => !prev)}
                  aria-expanded={showMap}
                  className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-white/20 hover:border-[#C9A24D] text-xs font-medium text-[#F5F0E6] transition-colors"
                >
                  {showMap ? "Hide map preview" : "Preview studio map"}
                </button>
              </div>

              {showMap && (
                <div className="mt-3 rounded-[10px] overflow-hidden border border-[#C9A24D]/35 bg-[#1C1A17]">
                  <iframe
                    src={SITE_INFO.mapsEmbedUrl}
                    title="Sai Digital Studio — Redhua, Jagatsinghpur Map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-44 border-0"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top */}
        <div className="border-t border-white/10">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-24 md:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9C9486]">
            <p>
              &copy; {new Date().getFullYear()} {SITE_INFO.legalName} &middot; Redhua, Jagatsinghpur, Odisha
            </p>
            <div className="flex items-center gap-5">
              <span>[MISSING — Instagram / X Handles]</span>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-[#E2BE6B] hover:text-[#F5F0E6] transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile WhatsApp Quick Floating Reach (gracefully tucks away when footer desk is visible) */}
      <a
        href={SITE_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Sai Digital Studio"
        aria-hidden={footerInView}
        tabIndex={footerInView ? -1 : 0}
        className={`md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold shadow-[0_12px_28px_rgba(20,19,19,0.28)] border border-white/20 transition-[opacity,transform] duration-200 ${
          footerInView ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"
        }`}
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
