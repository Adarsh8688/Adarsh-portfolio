"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import {
  X,
  ExternalLink,
  ZoomIn,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { Github } from "@/components/Icons";
import {
  t,
  type FeaturedProject,
  type ProjectScreenshot,
} from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onOpenLightbox,
}: CaseStudyModalProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const cs = project.caseStudy;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`case-study-title-${project.id}`}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#142D23]/80 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[28px] bg-[#FFFCF7] border border-[#2D493B]/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Dark Forest Header */}
        <div className="px-6 sm:px-8 py-5 bg-[#142D23] text-[#F3EADB] flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7F50] mb-1">
              {t(project.eyebrow, lang)}
            </p>
            <h2
              id={`case-study-title-${project.id}`}
              className="font-editorial text-2xl sm:text-3xl text-[#FFFCF7] leading-tight"
            >
              {project.name} — {t(project.title, lang)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={pick(uiStrings.caseStudy.close, lang)}
            className="w-10 h-10 rounded-full bg-[#2D493B] hover:bg-[#FF7F50] text-[#F3EADB] hover:text-[#142D23] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-6 sm:px-8 py-7 space-y-8 text-[#202823]">
          {/* Disclaimer Banner */}
          {project.disclaimer && (
            <div className="rounded-2xl bg-[#F3EADB] border border-[#2D493B]/15 px-4 py-3 text-xs font-medium text-[#2D493B] flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#B84218] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t(project.disclaimer, lang)}</span>
            </div>
          )}

          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.value + m.label.en}
                className="rounded-2xl bg-[#F3EADB] border border-[#2D493B]/12 p-4"
              >
                <p className="font-editorial text-2xl text-[#142D23] leading-none mb-1">
                  {m.value}
                </p>
                <p className="text-xs font-medium text-[#4A574F]">
                  {t(m.label, lang)}
                </p>
              </div>
            ))}
          </div>

          {/* 1 & 2: Problem & Objective */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className="rounded-2xl bg-[#F3EADB]/55 p-5 border border-[#2D493B]/10">
              <h3 className="font-editorial text-lg text-[#142D23] mb-2">
                {pick(uiStrings.caseStudy.businessProblem, lang)}
              </h3>
              <p className="text-sm text-[#4A574F] leading-relaxed">
                {t(cs.businessProblem, lang)}
              </p>
            </section>
            <section className="rounded-2xl bg-[#F3EADB]/55 p-5 border border-[#2D493B]/10">
              <h3 className="font-editorial text-lg text-[#142D23] mb-2">
                {pick(uiStrings.caseStudy.projectObjective, lang)}
              </h3>
              <p className="text-sm text-[#4A574F] leading-relaxed">
                {t(cs.projectObjective, lang)}
              </p>
            </section>
          </div>

          {/* 3: Dataset */}
          <section>
            <h3 className="font-editorial text-xl text-[#142D23] mb-2">
              {pick(uiStrings.caseStudy.dataset, lang)}
            </h3>
            <p className="text-sm text-[#4A574F] leading-relaxed">
              {t(cs.dataset, lang)}
            </p>
          </section>

          {/* 4: System Architecture */}
          <section>
            <h3 className="font-editorial text-xl text-[#142D23] mb-2">
              {pick(uiStrings.caseStudy.systemArchitecture, lang)}
            </h3>
            <p className="text-sm text-[#202823] leading-relaxed rounded-2xl bg-[#F3EADB] p-4 border-l-4 border-[#2D493B]">
              {t(cs.systemArchitecture, lang)}
            </p>
          </section>

          {/* 5: Tools & Technologies */}
          <section>
            <h3 className="font-editorial text-xl text-[#142D23] mb-3">
              {pick(uiStrings.caseStudy.technologies, lang)}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-[#2D493B] text-[#F3EADB]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 6: Implementation */}
          <section>
            <h3 className="font-editorial text-xl text-[#142D23] mb-3">
              {pick(uiStrings.caseStudy.implementation, lang)}
            </h3>
            <ul className="space-y-2.5">
              {cs.implementation.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#4A574F] leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#2D493B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7: Dashboard Gallery */}
          <section>
            <h3 className="font-editorial text-xl text-[#142D23] mb-3">
              {pick(uiStrings.caseStudy.gallery, lang)}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => onOpenLightbox(project.screenshots, idx)}
                  className="group text-left rounded-2xl overflow-hidden border border-[#2D493B]/15 bg-[#F3EADB] hover:border-[#FF7F50] transition-all cursor-pointer"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={shot.src}
                      alt={t(shot.alt, lang)}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#142D23]/90 text-[#F3EADB] text-[10px] font-bold">
                      {t(shot.tag, lang)}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#FFFCF7]/95 text-[#142D23] flex items-center justify-center shadow opacity-90 group-hover:bg-[#FF7F50] transition-colors">
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="px-3.5 py-2.5 text-xs font-semibold text-[#202823] leading-snug">
                    {t(shot.caption, lang)}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* 8: Model / Performance Evaluation */}
          {cs.modelEvaluation && (
            <section>
              <h3 className="font-editorial text-xl text-[#142D23] mb-2">
                {pick(uiStrings.caseStudy.evaluation, lang)}
              </h3>
              <p className="text-sm text-[#4A574F] leading-relaxed rounded-2xl bg-[#F3EADB]/65 p-4 border border-[#2D493B]/12">
                {t(cs.modelEvaluation, lang)}
              </p>
            </section>
          )}

          {/* 9, 10, 11: Findings, Limitations, Lessons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <section className="rounded-2xl bg-[#F3EADB]/60 p-4 border border-[#2D493B]/12">
              <h3 className="font-editorial text-base text-[#142D23] mb-2.5">
                {pick(uiStrings.caseStudy.findings, lang)}
              </h3>
              <ul className="space-y-2 text-xs text-[#4A574F] leading-relaxed">
                {cs.keyFindings.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D493B] mt-1.5 shrink-0" />
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[#F3EADB]/60 p-4 border border-[#B84218]/20">
              <h3 className="font-editorial text-base text-[#142D23] mb-2.5">
                {pick(uiStrings.caseStudy.limitations, lang)}
              </h3>
              <ul className="space-y-2 text-xs text-[#4A574F] leading-relaxed">
                {cs.limitations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B84218] mt-1.5 shrink-0" />
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[#142D23] text-[#F3EADB] p-4">
              <h3 className="font-editorial text-base text-[#FFFCF7] mb-2.5 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-[#FF7F50]" aria-hidden="true" />
                <span>{pick(uiStrings.caseStudy.lessons, lang)}</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#F3EADB]/85 leading-relaxed">
                {cs.lessonsLearned.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7F50] mt-1.5 shrink-0" />
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-4 bg-[#F3EADB] border-t border-[#2D493B]/15 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#142D23] hover:bg-[#2D493B] text-[#F3EADB] text-xs font-bold transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>{pick(uiStrings.featured.githubBtn, lang)}</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF7F50] hover:bg-[#F26B3A] text-[#142D23] text-xs font-bold transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>{pick(uiStrings.featured.liveDemoBtn, lang)}</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#2D493B]/25 text-xs font-bold text-[#142D23] hover:bg-[#E8DCC7] transition-colors cursor-pointer"
          >
            {pick(uiStrings.caseStudy.close, lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
