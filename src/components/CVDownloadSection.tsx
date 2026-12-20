"use client";

import React from "react";
import { FileText, Download, Mail, Clock } from "lucide-react";
import { cvOptions, personalInfo, t } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

export function CVDownloadSection() {
  const { lang } = useLanguage();
  const hasMissing = cvOptions.some((cv) => !cv.pdfUrl);

  return (
    <section
      id="cv"
      aria-labelledby="cv-heading"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#E8DCC7]/65 border-t border-[#2D493B]/10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B84218]">
              {pick(uiStrings.cv.eyebrow, lang)}
            </span>
          </div>
          <h2
            id="cv-heading"
            className="font-editorial text-3xl sm:text-4xl text-[#142D23] leading-tight mb-2.5"
          >
            {pick(uiStrings.cv.heading, lang)}
          </h2>
          <p className="text-sm sm:text-base text-[#4A574F] leading-relaxed">
            {pick(uiStrings.cv.subtitle, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cvOptions.map((cv) => {
            const subject = encodeURIComponent(
              `Request for ${cv.title.en} — Mamidala Adarsh`
            );
            return (
              <article
                key={cv.id}
                className="surface-card rounded-[24px] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#2D493B]/10 text-[#2D493B] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    </div>
                    {!cv.pdfUrl && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3EADB] border border-[#2D493B]/15 text-[10px] font-bold text-[#B84218]">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{pick(uiStrings.cv.missingBadge, lang)}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial text-2xl text-[#142D23] mb-1.5">
                    {t(cv.title, lang)}
                  </h3>
                  <p className="text-sm text-[#4A574F] leading-relaxed mb-5">
                    {t(cv.focus, lang)}
                  </p>
                </div>

                {cv.pdfUrl ? (
                  <a
                    href={cv.pdfUrl}
                    download={cv.expectedFilename}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#142D23] hover:bg-[#2D493B] text-[#F3EADB] text-xs font-bold transition-colors"
                  >
                    <Download className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
                    <span>{pick(uiStrings.cv.downloadBtn, lang)}</span>
                  </a>
                ) : (
                  <a
                    href={`mailto:${personalInfo.email}?subject=${subject}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#2D493B] hover:bg-[#142D23] text-[#F3EADB] text-xs font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
                    <span>{pick(uiStrings.cv.requestEmail, lang)}</span>
                  </a>
                )}
              </article>
            );
          })}
        </div>

        {hasMissing && (
          <p className="mt-6 text-xs font-medium text-[#4A574F] bg-[#FFFCF7]/80 border border-[#2D493B]/14 rounded-2xl px-4 py-3">
            {pick(uiStrings.cv.missingNote, lang)}
          </p>
        )}
      </div>
    </section>
  );
}
