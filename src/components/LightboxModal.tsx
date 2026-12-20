"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { t, type ProjectScreenshot } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";

interface LightboxModalProps {
  screenshots: ProjectScreenshot[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  screenshots,
  currentIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const { lang } = useLanguage();
  const isOpen = currentIndex !== null && screenshots[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onSelectIndex((currentIndex + 1) % screenshots.length);
      }
      if (e.key === "ArrowLeft") {
        onSelectIndex((currentIndex - 1 + screenshots.length) % screenshots.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, currentIndex, screenshots.length, onClose, onSelectIndex]);

  if (!isOpen || currentIndex === null) return null;

  const active = screenshots[currentIndex];
  const hasMultiple = screenshots.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(active.alt, lang)}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#142D23]/92 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-[24px] bg-[#FFFCF7] border border-[#2D493B]/25 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#142D23] text-[#F3EADB]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FF7F50] text-[#142D23] text-[10px] font-extrabold uppercase tracking-wider shrink-0">
              {t(active.tag, lang)}
            </span>
            <span className="text-xs font-medium text-[#F3EADB]/90 truncate">
              {currentIndex + 1} / {screenshots.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === "en" ? "Close image preview" : "Bildvorschau schließen"}
            className="w-9 h-9 rounded-full bg-[#2D493B] hover:bg-[#FF7F50] text-[#F3EADB] hover:text-[#142D23] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Image Stage */}
        <div className="relative bg-[#F3EADB] aspect-[16/9] w-full flex items-center justify-center">
          <Image
            src={active.src}
            alt={t(active.alt, lang)}
            fill
            sizes="(max-width: 1200px) 95vw, 1024px"
            className="object-contain p-2 sm:p-4"
            priority
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((currentIndex - 1 + screenshots.length) % screenshots.length)
                }
                aria-label={lang === "en" ? "Previous screenshot" : "Vorheriger Screenshot"}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142D23]/85 hover:bg-[#142D23] text-[#F3EADB] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((currentIndex + 1) % screenshots.length)}
                aria-label={lang === "en" ? "Next screenshot" : "Nächster Screenshot"}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142D23]/85 hover:bg-[#142D23] text-[#F3EADB] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        <div className="px-5 py-3.5 bg-[#FFFCF7] border-t border-[#2D493B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[#142D23]">
            {t(active.caption, lang)}
          </p>
          {hasMultiple && (
            <span className="text-[11px] font-medium text-[#4A574F] shrink-0">
              {lang === "en"
                ? "Use ← / → keys or ESC to close"
                : "← / → Tasten nutzen oder ESC zum Schließen"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
