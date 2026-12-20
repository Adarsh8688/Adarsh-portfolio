"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Database,
  BarChart3,
  Workflow,
  BrainCircuit,
  Container,
} from "lucide-react";
import { skillGroups, t, type SkillGroup } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

const iconMap: Record<SkillGroup["iconKey"], React.ComponentType<{ className?: string }>> = {
  code: Database,
  analytics: BarChart3,
  engineering: Workflow,
  ml: BrainCircuit,
  mlops: Container,
};

export function SkillsSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#E8DCC7]/55 border-y border-[#2D493B]/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B84218]">
              {pick(uiStrings.skills.eyebrow, lang)}
            </span>
          </div>
          <h2
            id="skills-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#142D23] leading-[1.1] mb-3"
          >
            {pick(uiStrings.skills.heading, lang)}
          </h2>
          <p className="text-base text-[#4A574F] leading-relaxed">
            {pick(uiStrings.skills.subtitle, lang)}
          </p>
        </div>

        {/* Clean Bento Grid — 5 Skill Groups (Zero arbitrary progress bars!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.iconKey];
            // Make Machine Learning card slightly wider on lg for balanced 2-row bento (3 top + 2 bottom spanning 3 cols)
            const colSpan =
              idx === 3 ? "md:col-span-2 lg:col-span-2" : "col-span-1";

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`surface-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between ${colSpan}`}
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#142D23] text-[#F3EADB] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#FF7F50]" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial text-2xl text-[#142D23] leading-tight">
                      {t(group.title, lang)}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4A574F] leading-relaxed mb-5">
                    {t(group.description, lang)}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={t(group.title, lang)}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#F3EADB] text-[#142D23] border border-[#2D493B]/14 hover:bg-[#2D493B] hover:text-[#FFFCF7] hover:border-[#2D493B] transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
