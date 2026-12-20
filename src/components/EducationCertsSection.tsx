"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, ExternalLink, Clock } from "lucide-react";
import {
  educationList,
  certificationsList,
  t,
} from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

export function EducationCertsSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F3EADB]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B84218]">
              {pick(uiStrings.education.eyebrow, lang)}
            </span>
          </div>
          <h2
            id="education-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#142D23] leading-[1.1]"
          >
            {pick(uiStrings.education.heading, lang)}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Academic Timeline (7 cols) */}
          <div className="lg:col-span-7">
            <ol className="relative border-l-2 border-[#2D493B]/25 pl-6 sm:pl-8 space-y-6">
              {educationList.map((edu, idx) => (
                <motion.li
                  key={edu.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] sm:-left-[41px] top-5 w-4 h-4 rounded-full border-[3px] border-[#F3EADB] ${
                      idx === 0 ? "bg-[#FF7F50]" : "bg-[#2D493B]"
                    }`}
                  />

                  <article className="surface-card rounded-[24px] p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#142D23] text-[#F3EADB] text-xs font-bold">
                        <GraduationCap className="w-3.5 h-3.5 text-[#FF7F50]" aria-hidden="true" />
                        <span>{edu.period}</span>
                      </span>
                      <span className="text-xs font-bold text-[#B84218]">
                        {t(edu.location, lang)}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl text-[#142D23] leading-snug mb-1">
                      {t(edu.degree, lang)}
                    </h3>
                    <p className="text-sm font-bold text-[#2D493B] mb-3">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-[#4A574F] leading-relaxed">
                      {t(edu.detail, lang)}
                    </p>

                    {edu.highlight && (
                      <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F3EADB] border border-[#2D493B]/15 text-xs font-bold text-[#142D23]">
                        <span className="w-2 h-2 rounded-full bg-[#FF7F50]" aria-hidden="true" />
                        <span>{t(edu.highlight, lang)}</span>
                      </div>
                    )}
                  </article>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Right: IBM Certifications (5 cols) */}
          <div id="certifications" className="lg:col-span-5 scroll-mt-28">
            <h3 className="font-editorial text-2xl text-[#142D23] mb-4 flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#142D23] text-[#FF7F50] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>{pick(uiStrings.education.certsTitle, lang)}</span>
            </h3>

            <div className="space-y-4">
              {certificationsList.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="surface-card rounded-[20px] p-5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B84218] mb-1">
                    {cert.issuer}
                  </p>
                  <h4 className="text-base font-extrabold text-[#142D23] leading-snug mb-3">
                    {cert.title}
                  </h4>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F3EADB] text-[#2D493B]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D493B] hover:text-[#B84218] transition-colors"
                    >
                      <span>{pick(uiStrings.education.verifyBtn, lang)}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4A574F]">
                      <Clock className="w-3.5 h-3.5 text-[#B84218]" aria-hidden="true" />
                      <span>{pick(uiStrings.education.credentialPending, lang)}</span>
                    </span>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
