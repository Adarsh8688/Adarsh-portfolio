"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  ZoomIn,
  Info,
  Scale,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { Github } from "@/components/Icons";
import {
  featuredProjects,
  t,
  type ArchitectureNode,
  type FeaturedProject,
  type ProjectScreenshot,
} from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

interface FeaturedProjectsSectionProps {
  onOpenCaseStudy: (project: FeaturedProject) => void;
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}

function ArchitectureDiagram({ nodes }: { nodes: ArchitectureNode[] }) {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState(nodes[0]?.id ?? "");
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="mt-6 rounded-[22px] bg-[#142D23] text-[#F3EADB] p-5 sm:p-6 border border-[#2D493B]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF7F50]">
          {pick(uiStrings.featured.architectureTitle, lang)}
        </p>
        <p className="text-[11px] text-[#F3EADB]/75">
          {pick(uiStrings.featured.architectureHint, lang)}
        </p>
      </div>

      {/* Horizontal Flow */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
        {nodes.map((node, idx) => {
          const isSelected = node.id === selected.id;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`flex-1 text-left rounded-2xl px-3.5 py-3 border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#FFFCF7] text-[#142D23] border-[#FF7F50] shadow-md"
                    : "bg-[#2D493B]/65 text-[#F3EADB] border-[#F3EADB]/12 hover:border-[#FF7F50]/60"
                }`}
              >
                <span
                  className={`block text-[10px] font-bold uppercase tracking-wider mb-0.5 ${
                    isSelected ? "text-[#B84218]" : "text-[#FF7F50]"
                  }`}
                >
                  {t(node.stage, lang)}
                </span>
                <span className="block text-xs font-extrabold leading-snug">
                  {node.label}
                </span>
              </button>
              {idx < nodes.length - 1 && (
                <ChevronRight
                  aria-hidden="true"
                  className="hidden lg:block w-4 h-4 text-[#FF7F50] shrink-0"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Detail */}
      <div className="mt-4 pt-3.5 border-t border-[#F3EADB]/14 flex items-start gap-2.5 text-xs sm:text-sm text-[#F3EADB]/90 leading-relaxed">
        <ArrowRight className="w-4 h-4 text-[#FF7F50] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-[#FFFCF7] font-bold">{selected.label}: </strong>
          {t(selected.detail, lang)}
        </p>
      </div>
    </div>
  );
}

function FeaturedCaseStudyCard({
  project,
  index,
  onOpenCaseStudy,
  onOpenLightbox,
}: {
  project: FeaturedProject;
  index: number;
  onOpenCaseStudy: (project: FeaturedProject) => void;
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}) {
  const { lang } = useLanguage();
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const reversed = index % 2 === 1;
  const activeShot = project.screenshots[activeShotIdx] ?? project.screenshots[0];

  return (
    <motion.article
      id={`project-${project.slug}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55 }}
      className="surface-card rounded-[28px] p-5 sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Visual Gallery Column (7 cols) */}
        <div
          className={`lg:col-span-7 flex flex-col gap-3 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          {/* Main Large Preview */}
          <button
            type="button"
            onClick={() => onOpenLightbox(project.screenshots, activeShotIdx)}
            aria-label={`${t(activeShot.alt, lang)} — ${pick(uiStrings.featured.enlargeHint, lang)}`}
            className="group relative aspect-[16/9] w-full rounded-[20px] overflow-hidden border border-[#2D493B]/15 bg-[#F3EADB] shadow-sm cursor-pointer text-left"
          >
            <Image
              src={activeShot.src}
              alt={t(activeShot.alt, lang)}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 1024px) 95vw, 640px"
              className="object-cover object-top group-hover:scale-[1.025] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#142D23]/80 to-transparent"
            />
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#142D23]/90 text-[#F3EADB] text-[11px] font-bold">
              {t(activeShot.tag, lang)}
            </span>
            <span className="absolute bottom-3 left-3 right-14 text-xs font-medium text-[#FFFCF7] truncate">
              {t(activeShot.caption, lang)}
            </span>
            <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#FFFCF7]/95 text-[#142D23] flex items-center justify-center shadow group-hover:bg-[#FF7F50] transition-colors">
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          {/* Thumbnail Selector Strip (up to 4 visible, scrollable if more) */}
          <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {project.screenshots.map((shot, idx) => {
              const isSelected = idx === activeShotIdx;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveShotIdx(idx)}
                  aria-pressed={isSelected}
                  aria-label={t(shot.caption, lang)}
                  className={`relative shrink-0 w-24 sm:w-28 aspect-[16/9] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#FF7F50] ring-2 ring-[#FF7F50]/30 opacity-100"
                      : "border-[#2D493B]/15 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="120px"
                    className="object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Narrative & Metrics Column (5 cols) */}
        <div
          className={`lg:col-span-5 flex flex-col ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#B84218]">
              {t(project.eyebrow, lang)}
            </span>
          </div>

          <h3 className="font-editorial text-3xl sm:text-[34px] text-[#142D23] leading-[1.12] mb-1.5">
            {project.name}
          </h3>
          <p className="text-sm font-bold text-[#2D493B] mb-4">
            {t(project.title, lang)}
          </p>

          <p className="text-sm sm:text-[15px] text-[#4A574F] leading-relaxed mb-5">
            {t(project.summary, lang)}
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
            {project.metrics.map((metric) => (
              <div
                key={metric.value + metric.label.en}
                className="rounded-2xl bg-[#F3EADB] border border-[#2D493B]/12 px-3 py-3"
              >
                <p className="font-editorial text-xl text-[#142D23] leading-none mb-1 tabular-nums">
                  {metric.value}
                </p>
                <p className="text-[10.5px] font-semibold text-[#4A574F] leading-snug">
                  {t(metric.label, lang)}
                </p>
              </div>
            ))}
          </div>

          {/* IndustrialPredict Trade-off Highlight */}
          {project.highlightNote && (
            <div className="mb-5 rounded-2xl bg-[#2D493B]/8 border border-[#2D493B]/18 p-3.5 flex items-start gap-2.5 text-xs text-[#202823] leading-relaxed">
              <Scale className="w-4 h-4 text-[#B84218] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{t(project.highlightNote, lang)}</p>
            </div>
          )}

          {/* Honest Disclaimer */}
          {project.disclaimer && (
            <div className="mb-5 rounded-xl bg-[#F3EADB]/80 border border-[#2D493B]/12 px-3 py-2 flex items-start gap-2 text-[11px] font-medium text-[#4A574F] leading-snug">
              <Info className="w-3.5 h-3.5 text-[#B84218] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t(project.disclaimer, lang)}</span>
            </div>
          )}

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFFCF7] text-[#2D493B] border border-[#2D493B]/18"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2.5 mt-auto">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#142D23] hover:bg-[#2D493B] text-[#F3EADB] text-xs font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{pick(uiStrings.featured.viewCaseStudy, lang)}</span>
              <ArrowUpRight className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F3EADB] hover:bg-[#E8DCC7] text-[#142D23] border border-[#2D493B]/20 text-xs font-bold transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF7F50] hover:bg-[#F26B3A] text-[#142D23] text-xs font-bold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{pick(uiStrings.featured.liveDemoBtn, lang)}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Verified Architecture Diagram (EnterpriseDataHub) */}
      {project.architectureNodes && project.architectureNodes.length > 0 && (
        <ArchitectureDiagram nodes={project.architectureNodes} />
      )}
    </motion.article>
  );
}

export function FeaturedProjectsSection({
  onOpenCaseStudy,
  onOpenLightbox,
}: FeaturedProjectsSectionProps) {
  const { lang } = useLanguage();

  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F3EADB]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B84218]">
              {pick(uiStrings.featured.eyebrow, lang)}
            </span>
          </div>
          <h2
            id="featured-projects-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#142D23] leading-[1.1] mb-3"
          >
            {pick(uiStrings.featured.heading, lang)}
          </h2>
          <p className="text-base text-[#4A574F] leading-relaxed">
            {pick(uiStrings.featured.subtitle, lang)}
          </p>
        </div>

        {/* 3 Alternating Flagship Case Studies */}
        <div className="space-y-10 sm:space-y-12">
          {featuredProjects.map((project, idx) => (
            <FeaturedCaseStudyCard
              key={project.id}
              project={project}
              index={idx}
              onOpenCaseStudy={onOpenCaseStudy}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
