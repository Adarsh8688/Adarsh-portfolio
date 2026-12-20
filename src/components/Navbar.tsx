"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings, pick } from "@/data/uiStrings";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "certifications",
  "contact",
];

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollMid = window.scrollY + 180;
      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMid) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { id: "home", label: pick(uiStrings.nav.home, lang), href: "#home" },
    { id: "about", label: pick(uiStrings.nav.about, lang), href: "#about" },
    { id: "skills", label: pick(uiStrings.nav.skills, lang), href: "#skills" },
    { id: "projects", label: pick(uiStrings.nav.projects, lang), href: "#projects" },
    { id: "education", label: pick(uiStrings.nav.education, lang), href: "#education" },
    {
      id: "certifications",
      label: pick(uiStrings.nav.certifications, lang),
      href: "#certifications",
    },
    { id: "contact", label: pick(uiStrings.nav.contact, lang), href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-[22px] border transition-all duration-300 ${
          scrolled
            ? "bg-[#F3EADB]/95 border-[#2D493B]/20 shadow-[0_14px_34px_-16px_rgba(20,45,35,0.28)] backdrop-blur-md"
            : "bg-[#FFFCF7]/92 border-[#2D493B]/14 shadow-[0_8px_24px_-16px_rgba(20,45,35,0.18)] backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-3 sm:px-5 h-16">
          {/* MA Monogram Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 rounded-xl pr-2 group shrink-0"
            aria-label="Mamidala Adarsh — Home"
          >
            <span className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#142D23] text-[#F3EADB] font-editorial text-lg font-normal tracking-tight shadow-sm group-hover:bg-[#2D493B] transition-colors">
              MA
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#FF7F50] ml-[1px] mt-2.5"
                aria-hidden="true"
              />
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-bold text-[#142D23] tracking-tight">
                Mamidala Adarsh
              </span>
              <span className="text-[11px] font-medium text-[#4A574F]">
                Berlin · Data
              </span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5 bg-[#E8DCC7]/60 rounded-full p-1 border border-[#2D493B]/10"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-[#2D493B] text-[#FFFCF7] shadow-sm"
                      : "text-[#202823] hover:text-[#142D23] hover:bg-[#FFFCF7]/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Compact Laptop Nav Links */}
          <nav
            aria-label="Primary navigation compact"
            className="hidden lg:flex xl:hidden items-center gap-0.5 bg-[#E8DCC7]/60 rounded-full p-1 border border-[#2D493B]/10"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-[#2D493B] text-[#FFFCF7] shadow-sm"
                      : "text-[#202823] hover:text-[#142D23] hover:bg-[#FFFCF7]/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: EN/DE + Download CV + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center bg-[#E8DCC7]/80 border border-[#2D493B]/15 rounded-full p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-[#142D23] text-[#F3EADB]"
                    : "text-[#202823] hover:text-[#142D23]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("de")}
                aria-pressed={lang === "de"}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-all cursor-pointer ${
                  lang === "de"
                    ? "bg-[#142D23] text-[#F3EADB]"
                    : "text-[#202823] hover:text-[#142D23]"
                }`}
              >
                DE
              </button>
            </div>

            {/* Download CV Button */}
            <a
              href="#cv"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FF7F50] hover:bg-[#F26B3A] text-[#142D23] text-xs font-bold transition-all shadow-sm hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{pick(uiStrings.nav.downloadCv, lang)}</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-[#2D493B] text-[#F3EADB] hover:bg-[#142D23] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden border-t border-[#2D493B]/15 px-3 py-3 bg-[#FFFCF7] rounded-b-[22px]"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                const isLastOdd = item.id === "contact";
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isLastOdd ? "col-span-2 text-center" : ""
                    } ${
                      isActive
                        ? "bg-[#2D493B] text-[#FFFCF7]"
                        : "text-[#202823] bg-[#F3EADB]/60 hover:bg-[#E8DCC7]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#cv"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 mt-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF7F50] text-[#142D23] text-sm font-bold"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{pick(uiStrings.nav.downloadCv, lang)}</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
