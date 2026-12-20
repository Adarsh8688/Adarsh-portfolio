"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, Download, ArrowUpRight } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";
import { personalInfo } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

export function ContactSection() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for older contexts
      const input = document.createElement("textarea");
      input.value = personalInfo.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#142D23] text-[#F3EADB] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle organic coral accent orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-[#FF7F50]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#2D493B]/60 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Bold Editorial Invitation */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF7F50]">
                {pick(uiStrings.contact.eyebrow, lang)}
              </span>
            </div>

            <h2
              id="contact-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#FFFCF7] leading-[1.06] mb-5"
            >
              {pick(uiStrings.contact.heading, lang)}
            </h2>

            <p className="text-base sm:text-lg text-[#F3EADB]/85 leading-relaxed max-w-xl mb-8">
              {pick(uiStrings.contact.subtitle, lang)}
            </p>

            {/* Primary Email & Copy Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#FF7F50] hover:bg-[#F26B3A] text-[#142D23] text-sm font-extrabold shadow-lg transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{pick(uiStrings.contact.sendEmail, lang)}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#2D493B] hover:bg-[#385B49] text-[#F3EADB] border border-[#F3EADB]/18 text-sm font-bold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
                    <span>{pick(uiStrings.contact.copied, lang)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
                    <span>{pick(uiStrings.contact.copyEmail, lang)}</span>
                  </>
                )}
              </button>

              <a
                href="#cv"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-[#F3EADB]/28 hover:border-[#FF7F50] text-[#F3EADB] text-sm font-bold transition-colors"
              >
                <Download className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
                <span>{pick(uiStrings.contact.downloadCv, lang)}</span>
              </a>
            </div>
          </div>

          {/* Right: Direct Link Cards (No phone number, no fake form!) */}
          <div className="lg:col-span-5 space-y-3.5">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group flex items-center justify-between gap-4 p-5 rounded-[22px] bg-[#2D493B]/65 border border-[#F3EADB]/14 hover:border-[#FF7F50] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-2xl bg-[#142D23] text-[#FF7F50] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF7F50]">
                    Email
                  </p>
                  <p className="text-sm font-bold text-[#FFFCF7] truncate">
                    {personalInfo.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#F3EADB]/60 group-hover:text-[#FF7F50] shrink-0 transition-colors" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-5 rounded-[22px] bg-[#2D493B]/65 border border-[#F3EADB]/14 hover:border-[#FF7F50] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-2xl bg-[#142D23] text-[#F3EADB] flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF7F50]">
                    LinkedIn
                  </p>
                  <p className="text-sm font-bold text-[#FFFCF7] truncate">
                    mamidala-adarsh-1519a62a2
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#F3EADB]/60 group-hover:text-[#FF7F50] shrink-0 transition-colors" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-5 rounded-[22px] bg-[#2D493B]/65 border border-[#F3EADB]/14 hover:border-[#FF7F50] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-2xl bg-[#142D23] text-[#F3EADB] flex items-center justify-center shrink-0">
                  <Github className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF7F50]">
                    GitHub
                  </p>
                  <p className="text-sm font-bold text-[#FFFCF7] truncate">
                    github.com/Adarsh8688
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#F3EADB]/60 group-hover:text-[#FF7F50] shrink-0 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
