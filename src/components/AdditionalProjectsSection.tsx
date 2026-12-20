"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Sparkles, ZoomIn } from "lucide-react";
import { Github } from "@/components/Icons";
import {
  additionalProjects,
  featuredProjects,
  filterTags,
  t,
  type FeaturedProject,
  type ProjectFilterTag,
  type ProjectScreenshot,
} from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

interface AdditionalProjectsSectionProps {
  onOpenCaseStudy: (project: FeaturedProject) => void;
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}

export function AdditionalProjectsSection({
  onOpenCaseStudy,
  onOpenLightbox,
}: AdditionalProjectsSectionProps) {
  const { lang } = useLanguage();
  const [activeTag, setActiveTag] = useState<ProjectFilterTag>("All Projects");

  // When "All Projects" is active, display the 4 secondary projects cleanly.
  // When a discipline filter is chosen, filter across ALL 7 projects so every tag returns real matches!
  const filtered = useMemo(() => {
    if (activeTag === "All Projects") {
      return {
        featured: [] as FeaturedProject[],
        additional: additionalProjects,
        totalCount: additionalProjects.length,
      };
    }

    const matchedFeatured = featuredProjects.filter((p) =>
      p.categories.includes(activeTag)
    );
    const matchedAdditional = additionalProjects.filter((p) =>
      p.categories.includes(activeTag)
    );

    return {
      featured: matchedFeatured,
      additional: matchedAdditional,
      totalCount: matchedFeatured.length + matchedAdditional.length,
    };
  }, [activeTag]);

  return (
    <section
      id="more-projects"
      aria-labelledby="additional-projects-heading"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#E8DCC7]/55 border-y border-[#2D493B]/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B84218]">
                {pick(uiStrings.additional.eyebrow, lang)}
              </span>
            </div>
            <h2
              id="additional-projects-heading"
              className="font-editorial text-3xl sm:text-4xl text-[#142D23] leading-tight mb-2"
            >
              {pick(uiStrings.additional.heading, lang)}
            </h2>
            <p className="text-sm sm:text-base text-[#4A574F]">
              {pick(uiStrings.additional.subtitle, lang)}
            </p>
          </div>
          <p className="text-xs font-bold text-[#2D493B] bg-[#FFFCF7] px-3.5 py-2 rounded-full border border-[#2D493B]/15 self-start md:self-auto">
            {pick(uiStrings.additional.showingCount, lang)} {filtered.totalCount}{" "}
            {pick(uiStrings.additional.ofLabel, lang)}
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-2 mb-9"
        >
          {filterTags.map((tag) => {
            const isSelected = tag === activeTag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                aria-pressed={isSelected}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#142D23] text-[#F3EADB] border-[#142D23] shadow-sm"
                    : "bg-[#FFFCF7] text-[#202823] border-[#2D493B]/16 hover:border-[#2D493B]/45 hover:bg-[#F3EADB]"
                }`}
              >
                {pick(uiStrings.filters[tag], lang)}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Matched Featured Cards (when filtered by specific tag) */}
          {filtered.featured.map((fp) => (
            <motion.article
              key={`fp-${fp.id}`}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-[24px] bg-[#142D23] text-[#F3EADB] p-6 flex flex-col justify-between border border-[#2D493B] shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF7F50] text-[#142D23] text-[10px] font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    {pick(uiStrings.additional.featuredBadge, lang)}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl text-[#FFFCF7] mb-1">
                  {fp.name}
                </h3>
                <p className="text-xs font-semibold text-[#FF7F50] mb-3">
                  {t(fp.title, lang)}
                </p>
                <p className="text-sm text-[#F3EADB]/85 leading-relaxed mb-4">
                  {t(fp.summary, lang)}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {fp.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2D493B] text-[#F3EADB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#F3EADB]/14">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(fp)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFCF7] text-[#142D23] hover:bg-[#FF7F50] text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>{pick(uiStrings.additional.openCaseStudy, lang)}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <a
                  href={fp.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#F3EADB]/25 text-xs font-bold text-[#F3EADB] hover:border-[#FF7F50] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.article>
          ))}

          {/* Additional Projects Cards */}
          {filtered.additional.map((proj) => (
            <motion.article
              key={proj.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="surface-card rounded-[24px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  {proj.metricBadge && (
                    <span className="px-3 py-1 rounded-full bg-[#2D493B] text-[#FFFCF7] text-[11px] font-bold">
                      {t(proj.metricBadge, lang)}
                    </span>
                  )}
                  <span className="text-[11px] font-semibold text-[#B84218]">
                    {proj.categories.map((c) => pick(uiStrings.filters[c], lang)).join(" · ")}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl text-[#142D23] leading-snug mb-1">
                  {t(proj.title, lang)}
                </h3>
                <p className="text-xs font-semibold text-[#4A574F] mb-3">
                  {t(proj.subtitle, lang)}
                </p>

                {/* Optional authentic charts preview (Logistics Operations Intelligence) */}
                {proj.screenshots && proj.screenshots.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {proj.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => onOpenLightbox(proj.screenshots!, idx)}
                        className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#2D493B]/15 bg-[#F3EADB] cursor-pointer"
                        aria-label={t(shot.alt, lang)}
                      >
                        <Image
                          src={shot.src}
                          alt={t(shot.alt, lang)}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 45vw, 240px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-[#142D23]/85 text-[#F3EADB] flex items-center justify-center opacity-80 group-hover:bg-[#FF7F50] group-hover:text-[#142D23] transition-colors">
                          <ZoomIn className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <p className="text-sm text-[#4A574F] leading-relaxed mb-4">
                  {t(proj.description, lang)}
                </p>

                <ul className="space-y-1.5 mb-4">
                  {proj.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#202823]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF7F50] mt-1.5 shrink-0" />
                      <span>{t(h, lang)}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F3EADB] text-[#2D493B] border border-[#2D493B]/12"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#2D493B]/10">
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#142D23] hover:bg-[#2D493B] text-[#F3EADB] text-xs font-bold transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{pick(uiStrings.additional.viewRepo, lang)}</span>
                </a>
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF7F50] hover:bg-[#F26B3A] text-[#142D23] text-xs font-bold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{pick(uiStrings.additional.liveApp, lang)}</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
