"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { projectMetricsStrip, t } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

function AnimatedNumber({ target, inView }: { target: number; inView: boolean }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReduced]);

  return <span>{display.toLocaleString("en-US")}</span>;
}

export function MetricsStrip() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });

  return (
    <section
      aria-labelledby="metrics-heading"
      className="relative bg-[#142D23] text-[#F3EADB] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-[#2D493B]"
    >
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Eyebrow & Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-[#FF7F50] rounded-full" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF7F50]">
                {pick(uiStrings.metrics.eyebrow, lang)}
              </span>
            </div>
            <h2
              id="metrics-heading"
              className="font-editorial text-3xl sm:text-4xl text-[#FFFCF7] leading-tight"
            >
              {pick(uiStrings.metrics.heading, lang)}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#F3EADB]/80 max-w-sm leading-relaxed">
            {pick(uiStrings.metrics.disclaimer, lang)}
          </p>
        </div>

        {/* 5 Verified Project Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {projectMetricsStrip.map((metric) => (
            <div
              key={metric.id}
              className="rounded-[20px] bg-[#2D493B]/65 border border-[#F3EADB]/12 p-5 sm:p-6 flex flex-col justify-between hover:border-[#FF7F50]/60 transition-colors"
            >
              <div>
                <p className="font-editorial text-3xl sm:text-4xl text-[#FFFCF7] leading-none mb-2.5 tabular-nums">
                  <AnimatedNumber target={metric.value} inView={inView} />
                </p>
                <p className="text-sm font-bold text-[#F3EADB] leading-snug">
                  {t(metric.label, lang)}
                </p>
              </div>
              <p className="mt-3 pt-3 border-t border-[#F3EADB]/12 text-[11px] font-medium text-[#FF7F50]">
                {t(metric.context, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
