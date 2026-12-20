"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, CalendarCheck, Languages } from "lucide-react";
import { personalInfo, t } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

export function AboutSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F3EADB]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Editorial Heading & Authentic Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B84218]">
                {pick(uiStrings.about.eyebrow, lang)}
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#142D23] leading-[1.1] mb-7"
            >
              {pick(uiStrings.about.heading, lang)}
            </h2>

            <div className="space-y-4 text-base text-[#202823]/90 leading-[1.75]">
              {uiStrings.about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === uiStrings.about.paragraphs.length - 1
                      ? "font-semibold text-[#142D23] border-l-[3px] border-[#FF7F50] pl-4 py-1"
                      : ""
                  }
                >
                  {pick(p, lang)}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right: Bento Fact Cards (Location, Education, Availability, Languages) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {/* Location Card */}
            <div className="surface-card rounded-[22px] p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#2D493B]/10 text-[#2D493B] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B84218] mb-0.5">
                  {pick(uiStrings.about.facts.locationLabel, lang)}
                </p>
                <p className="text-base font-bold text-[#142D23]">
                  {personalInfo.location}
                </p>
                <p className="text-xs text-[#4A574F] mt-0.5">
                  {lang === "en"
                    ? "Open to on-site, hybrid & remote across Germany"
                    : "Offen für Vor-Ort, Hybrid & Remote in Deutschland"}
                </p>
              </div>
            </div>

            {/* Education Card */}
            <div className="surface-card rounded-[22px] p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#2D493B]/10 text-[#2D493B] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B84218] mb-0.5">
                  {pick(uiStrings.about.facts.educationLabel, lang)}
                </p>
                <p className="text-base font-bold text-[#142D23]">
                  M.Sc. Data Science
                </p>
                <p className="text-xs text-[#4A574F] mt-0.5">
                  University of Europe for Applied Sciences · 2025–2026
                </p>
              </div>
            </div>

            {/* Availability Card (Forest Green Accent) */}
            <div className="rounded-[22px] bg-[#2D493B] text-[#F3EADB] p-5 flex items-start gap-4 shadow-[0_14px_30px_-16px_rgba(20,45,35,0.4)]">
              <div className="w-11 h-11 rounded-2xl bg-[#FF7F50] text-[#142D23] flex items-center justify-center shrink-0">
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF7F50] mb-0.5">
                  {pick(uiStrings.about.facts.availabilityLabel, lang)}
                </p>
                <p className="text-base font-bold text-[#FFFCF7]">
                  {t(personalInfo.availability.status, lang)}
                </p>
                <p className="text-xs text-[#F3EADB]/85 mt-0.5">
                  {t(personalInfo.availability.workAuth, lang)}
                </p>
              </div>
            </div>

            {/* Languages Card */}
            <div className="surface-card rounded-[22px] p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#2D493B]/10 text-[#2D493B] flex items-center justify-center shrink-0">
                <Languages className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B84218] mb-1.5">
                  {pick(uiStrings.about.facts.languagesLabel, lang)}
                </p>
                <div className="space-y-1.5">
                  {personalInfo.languages.map((language) => (
                    <div
                      key={language.name.en}
                      className="flex items-center justify-between text-sm gap-2"
                    >
                      <span className="font-bold text-[#142D23]">
                        {t(language.name, lang)}
                      </span>
                      <span className="text-xs font-medium text-[#4A574F] bg-[#F3EADB] px-2.5 py-0.5 rounded-full">
                        {t(language.level, lang)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
