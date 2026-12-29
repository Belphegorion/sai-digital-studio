"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { STUDIO_FILMS, type StudioFilm } from "@/data/saiStudio";
import { SpotlightCard } from "./ui/SpotlightCard";

export function FilmsShowcase() {
  const [activeFilm, setActiveFilm] = useState<StudioFilm | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeFilm && !dialog.open) {
      dialog.showModal();
    } else if (!activeFilm && dialog.open) {
      dialog.close();
    }
  }, [activeFilm]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {STUDIO_FILMS.map((film) => (
          <SpotlightCard key={film.id} className="overflow-hidden flex flex-col">
            <div className="dark relative aspect-video bg-[#141313] overflow-hidden group">
              <img
                src={film.poster}
                alt={`${film.title} — Sai Digital Studio film`}
                width={960}
                height={540}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#141313]/85 via-[#141313]/25 to-transparent"
              />
              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#141313]/85 border border-[#C9A24D]/40 text-xs font-medium text-[#E2BE6B]">
                {film.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveFilm(film)}
                aria-label={`Play ${film.title}`}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#C9A24D] hover:bg-[#E2BE6B] text-[#141313] flex items-center justify-center shadow-xl transition-transform hover:scale-105"
              >
                <Play size={24} fill="currentColor" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-2">
              <h2 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                {film.title}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {film.subtitle}
              </p>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActiveFilm(null)}
        aria-label={activeFilm?.title ?? "Cinema film preview"}
        className="w-[94vw] max-w-4xl m-auto p-0 rounded-[14px] bg-[#141313] text-[#F5F0E6] border border-[#C9A24D]/45 shadow-2xl backdrop:bg-black/80"
      >
        {activeFilm && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#E2BE6B]">
                  {activeFilm.category}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F5F0E6] mt-0.5">
                  {activeFilm.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilm(null)}
                aria-label="Close film player"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#F5F0E6] flex items-center justify-center shrink-0 transition-colors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full rounded-[10px] overflow-hidden bg-black border border-white/10">
              <iframe
                src={activeFilm.embedUrl}
                title={activeFilm.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
