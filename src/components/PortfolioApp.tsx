"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MetricsStrip } from "@/components/MetricsStrip";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { AdditionalProjectsSection } from "@/components/AdditionalProjectsSection";
import { EducationCertsSection } from "@/components/EducationCertsSection";
import { CVDownloadSection } from "@/components/CVDownloadSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { LightboxModal } from "@/components/LightboxModal";
import type { FeaturedProject, ProjectScreenshot } from "@/data/portfolioData";

export function PortfolioApp() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<FeaturedProject | null>(
    null
  );
  const [lightbox, setLightbox] = useState<{
    screenshots: ProjectScreenshot[];
    index: number | null;
  }>({ screenshots: [], index: null });

  const openLightbox = (screenshots: ProjectScreenshot[], index: number) => {
    setLightbox({ screenshots, index });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F3EADB] text-[#202823]">
        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero />
          <MetricsStrip />
          <AboutSection />
          <SkillsSection />
          <FeaturedProjectsSection
            onOpenCaseStudy={setActiveCaseStudy}
            onOpenLightbox={openLightbox}
          />
          <AdditionalProjectsSection
            onOpenCaseStudy={setActiveCaseStudy}
            onOpenLightbox={openLightbox}
          />
          <EducationCertsSection />
          <CVDownloadSection />
          <ContactSection />
        </main>

        <Footer />

        <CaseStudyModal
          project={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
          onOpenLightbox={openLightbox}
        />

        <LightboxModal
          screenshots={lightbox.screenshots}
          currentIndex={lightbox.index}
          onClose={() => setLightbox((prev) => ({ ...prev, index: null }))}
          onSelectIndex={(index) =>
            setLightbox((prev) => ({ ...prev, index }))
          }
        />
      </div>
    </MotionConfig>
  );
}
