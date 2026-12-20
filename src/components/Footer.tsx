"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

export function Footer() {
  const { lang } = useLanguage();
  const year = 2026;

  return (
    <footer className="bg-[#142D23] text-[#F3EADB]/80 border-t border-[#F3EADB]/12 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#2D493B] text-[#F3EADB] font-editorial text-base shrink-0">
            MA
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#FF7F50] ml-[1px] mt-2"
              aria-hidden="true"
            />
          </span>
          <div>
            <p className="text-xs font-bold text-[#FFFCF7]">
              © {year} {personalInfo.name} · {personalInfo.location}
            </p>
            <p className="text-[11px] text-[#F3EADB]/70">
              {pick(uiStrings.footer.tagline, lang)}
            </p>
          </div>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2D493B] hover:bg-[#FF7F50] text-[#F3EADB] hover:text-[#142D23] text-xs font-bold transition-colors"
        >
          <span>{pick(uiStrings.footer.backToTop, lang)}</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
