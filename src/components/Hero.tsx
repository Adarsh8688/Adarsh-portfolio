"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, BarChart3, Database } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";
import { personalInfo } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

export function Hero() {
  const { lang } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F3EADB] pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Oversized subtle editorial background typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-16 sm:top-10 flex justify-center overflow-hidden opacity-[0.045]"
      >
        <span className="font-editorial text-[24vw] sm:text-[18vw] leading-none text-[#142D23] whitespace-nowrap tracking-tight">
          Data Systems
        </span>
      </div>

      {/* Subtle coral & forest soft ambient shapes (non-neon, editorial) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2D493B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-[#FF7F50]/12 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFCF7] border border-[#2D493B]/18 shadow-sm mb-6"
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7F50] opacity-70" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF7F50]" />
              </span>
              <span className="text-xs font-bold tracking-wide text-[#2D493B]">
                {pick(uiStrings.hero.status, lang)}
              </span>
              <span className="text-[#2D493B]/30" aria-hidden="true">
                •
              </span>
              <span className="text-xs font-medium text-[#4A574F]">
                {lang === "en" ? "Berlin, Germany" : "Berlin, Deutschland"}
              </span>
            </motion.div>

            {/* Main Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-editorial text-3xl sm:text-4xl lg:text-[42px] text-[#2D493B] mb-2"
            >
              {pick(uiStrings.hero.greeting, lang)}
            </motion.p>

            {/* Professional Headline with Coral Accent */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="font-editorial text-5xl sm:text-6xl lg:text-[68px] leading-[1.03] tracking-tight text-[#142D23] mb-6"
            >
              <span className="block">
                {pick(uiStrings.hero.headlineLines[0], lang)}
              </span>
              <span className="block">
                {pick(uiStrings.hero.headlineLines[1], lang)}
              </span>
              <span className="block italic text-[#B84218]">
                {pick(uiStrings.hero.headlineLines[2], lang).replace(/\.$/, "")}
                <span className="text-[#FF7F50] not-italic">.</span>
              </span>
            </motion.h1>

            {/* Introduction Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="text-base sm:text-lg text-[#4A574F] leading-relaxed max-w-xl mb-8"
            >
              {pick(uiStrings.hero.intro, lang)}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 mb-8"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#142D23] hover:bg-[#2D493B] text-[#F3EADB] text-sm font-bold shadow-[0_12px_28px_-12px_rgba(20,45,35,0.55)] transition-all hover:-translate-y-0.5"
              >
                <span>{pick(uiStrings.hero.ctaProjects, lang)}</span>
                <ArrowRight className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
              </a>

              <a
                href="#cv"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFFCF7] hover:bg-[#E8DCC7]/60 text-[#142D23] border border-[#2D493B]/25 text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-[#B84218]" aria-hidden="true" />
                <span>{pick(uiStrings.hero.ctaCv, lang)}</span>
              </a>
            </motion.div>

            {/* Secondary Profile Links: GitHub | LinkedIn | Email */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm font-semibold text-[#2D493B]"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1.5 px-2.5 -ml-2.5 rounded-xl hover:bg-[#2D493B]/8 transition-colors"
              >
                <Github className="w-4 h-4 text-[#142D23]" />
                <span>GitHub</span>
              </a>
              <span className="text-[#2D493B]/30" aria-hidden="true">
                |
              </span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1.5 px-2.5 rounded-xl hover:bg-[#2D493B]/8 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#142D23]" />
                <span>LinkedIn</span>
              </a>
              <span className="text-[#2D493B]/30" aria-hidden="true">
                |
              </span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 py-1.5 px-2.5 rounded-xl hover:bg-[#2D493B]/8 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B84218]" aria-hidden="true" />
                <span className="break-all sm:break-normal">Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Real Portrait inside Organic Forest Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Organic Forest Green Gradient Backing Shape */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 sm:-inset-5 rounded-[42%_58%_48%_52%/44%_40%_60%_56%] bg-gradient-to-br from-[#2D493B] via-[#1E3B2E] to-[#142D23] opacity-95 rotate-3"
              />

              {/* Subtle Coral Decorative Arc / Dot */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 w-20 h-20 rounded-full border-[3px] border-[#FF7F50]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-4 w-12 h-12 rounded-2xl bg-[#FF7F50] rotate-12 shadow-md"
              />

              {/* Real Portrait Card */}
              <div className="relative z-10 rounded-[28px] overflow-hidden border-[5px] border-[#FFFCF7] bg-[#142D23] shadow-[0_24px_55px_-20px_rgba(20,45,35,0.45)] aspect-[4/4.6]">
                <Image
                  src={personalInfo.portrait.main}
                  alt={pick(uiStrings.hero.photoAlt, lang)}
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 420px, 440px"
                  className="object-cover object-[50%_20%]"
                />
                {/* Soft bottom scrim for crisp nameplate */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#142D23]/90 via-[#142D23]/40 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FFFCF7]">
                  <div>
                    <p className="font-editorial text-xl leading-tight">
                      {personalInfo.name}
                    </p>
                    <p className="text-xs text-[#F3EADB]/90 font-medium">
                      M.Sc. Data Science · UE Germany
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FF7F50] text-[#142D23] text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                    2026
                  </span>
                </div>
              </div>

              {/* Floating Mini Data Viz Card 1 — Top Left */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -left-10 top-10 z-20 items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-[#FFFCF7] border border-[#2D493B]/15 shadow-[0_14px_30px_-14px_rgba(20,45,35,0.3)]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#2D493B]/10 flex items-center justify-center text-[#2D493B]">
                  <Database className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-extrabold text-[#142D23]">
                    84 ms median
                  </p>
                  <p className="text-[10px] font-medium text-[#4A574F]">
                    120K rows · PostgreSQL
                  </p>
                </div>
              </div>

              {/* Floating Mini Data Viz Card 2 — Bottom Right */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -right-7 bottom-14 z-20 flex-col gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[#142D23] text-[#F3EADB] border border-[#2D493B] shadow-[0_16px_32px_-12px_rgba(20,45,35,0.45)] min-w-[148px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F3EADB]/80">
                    Test ROC-AUC
                  </span>
                  <BarChart3 className="w-3.5 h-3.5 text-[#FF7F50]" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-editorial text-xl text-[#FFFCF7] leading-none">
                    0.7744
                  </span>
                  <span className="text-[10px] font-semibold text-[#FF7F50]">
                    LightGBM
                  </span>
                </div>
                {/* Minimal authentic bar visual */}
                <div className="flex items-end gap-1 h-4 pt-0.5">
                  <span className="w-2.5 h-2 rounded-sm bg-[#2D493B]" />
                  <span className="w-2.5 h-3 rounded-sm bg-[#2D493B]" />
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#F3EADB]/50" />
                  <span className="w-2.5 h-4 rounded-sm bg-[#FF7F50]" />
                  <span className="w-2.5 h-3.5 rounded-sm bg-[#F3EADB]/80" />
                  <span className="w-2.5 h-4 rounded-sm bg-[#FF7F50]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
