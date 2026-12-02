import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowLeft, LuGlobe, LuMenu, LuX } from "react-icons/lu";

const LANGUAGES = [
  { code: "en", label: "English (EN)" },
  { code: "es", label: "Español (ES)" },
  { code: "pr", label: "Português (PR)" },
];

export function NexoraBrandLogo({ dark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="8" fill="#4F46E5" />
        <path
          d="M8.5 19.5V8.5L14 14L19.5 8.5V19.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-lg font-extrabold tracking-tight ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        NEXORA
      </span>
    </span>
  );
}

export default function NexoraNavbar({ onOpenDemoModal }) {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  const currentLang = (i18n.language || "en").slice(0, 2);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    try {
      localStorage.setItem("legacy_it_lang", lang);
    } catch {
      // Ignore storage errors
    }
    setLangOpen(false);
  };

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const navLinks = [
    { label: t("nexoraDemo.nav.product", "Product"), targetId: "nexora-showcase" },
    { label: t("nexoraDemo.nav.features", "Features"), targetId: "nexora-features" },
    { label: t("nexoraDemo.nav.solutions", "Solutions"), targetId: "nexora-solutions" },
    { label: t("nexoraDemo.nav.pricing", "Pricing"), targetId: "nexora-pricing" },
    { label: t("nexoraDemo.nav.resources", "Resources"), targetId: "nexora-faq" },
  ];

  const scrollToSection = (targetId) => {
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top Demo Strip back to Legacy IT Portfolio */}
      <div className="bg-slate-900 text-slate-200 text-[11px] sm:text-xs px-4 sm:px-8 py-2 flex items-center justify-between border-b border-slate-800">
        <span className="truncate">
          {t("nexoraDemo.topBar.demoBy", "Interactive SaaS Template Demo by")}{" "}
          <strong className="font-semibold text-white">Legacy IT</strong>
        </span>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-1.5 text-white hover:text-indigo-300 transition-colors shrink-0 font-medium"
        >
          <LuArrowLeft className="w-3.5 h-3.5" />
          <span>{t("nexoraDemo.topBar.backToPortfolio", "Back to Portfolio")}</span>
        </Link>
      </div>

      {/* Main NEXORA Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="cursor-pointer"
          >
            <NexoraBrandLogo />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            {navLinks.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => scrollToSection(item.targetId)}
                className="hover:text-slate-950 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions + Language Selector */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Language Switcher (Desktop & Mobile) */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Translate template"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:border-indigo-300 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                <LuGlobe className="w-3.5 h-3.5" />
                <span>{currentLang}</span>
              </button>

              {langOpen && (
                <ul className="absolute right-0 top-11 w-40 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-50 overflow-hidden">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.code}>
                      <button
                        type="button"
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                          currentLang === lang.code
                            ? "bg-indigo-50 text-indigo-700 font-semibold"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {lang.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenDemoModal("login")}
                className="text-sm font-medium text-slate-700 hover:text-slate-950 px-3 py-2 cursor-pointer transition-colors"
              >
                {t("nexoraDemo.nav.login", "Login")}
              </button>
              <button
                type="button"
                onClick={() => onOpenDemoModal("trial")}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer shadow-xs"
              >
                {t("nexoraDemo.nav.startTrial", "Start Free Trial")}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileOpen ? <LuX className="w-5 h-5" /> : <LuMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-5 space-y-4">
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  onClick={() => scrollToSection(item.targetId)}
                  className="text-left py-2 text-sm font-medium text-slate-700 hover:text-indigo-600 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemoModal("login");
                }}
                className="w-full py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 cursor-pointer"
              >
                {t("nexoraDemo.nav.login", "Login")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemoModal("trial");
                }}
                className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
              >
                {t("nexoraDemo.nav.startTrial", "Start Free Trial")}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
