import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowLeft as ArrowLeft,
  LuMenu as Menu,
  LuX as X,
  LuCalendar as Calendar,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "pr", label: "PR" },
];

export default function CoachNavbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState(null);
  const mobileOpen = openPath === location.pathname;

  const navWrapRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerRef.current) return;
    if (coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (mobileOpen) {
        gsap.fromTo(
          drawerRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.35, ease: COACH_EASE.reveal }
        );
        gsap.fromTo(
          ".coach-mobile-item",
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.045,
            ease: COACH_EASE.reveal,
            clearProps: "transform",
          }
        );
      }
    }, drawerRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    if (typeof window !== "undefined") {
      localStorage.setItem("legacy_it_lang", code);
    }
  };

  const navLinks = [
    { to: "/portfolio/coach-demo", label: t("coachDemo.nav.home"), exact: true },
    { to: "/portfolio/coach-demo/about", label: t("coachDemo.nav.about") },
    { to: "/portfolio/coach-demo/coaching", label: t("coachDemo.nav.coaching") },
    { to: "/portfolio/coach-demo/resources", label: t("coachDemo.nav.resources") },
    { to: "/portfolio/coach-demo/contact", label: t("coachDemo.nav.contact") },
  ];

  const isActive = (link) => {
    if (link.exact) {
      return location.pathname === link.to;
    }
    return location.pathname.startsWith(link.to);
  };

  return (
    <header ref={navWrapRef} className="sticky top-0 z-50 w-full">
      {/* Top Legacy IT Demo Strip */}
      <div className="bg-[#22211F] text-[#F7F4EE] border-b border-[#3A3733]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex items-center justify-between gap-3 text-[11px] sm:text-xs tracking-wide">
          <div className="flex items-center gap-2 text-[#E9E2D7] min-w-0">
            <span className="truncate">
              <span className="hidden sm:inline">{t("coachDemo.topBar.demoBy")} </span>
              <span className="sm:hidden">Demo by </span>
              <strong className="font-semibold text-white">Legacy IT</strong>
            </span>
          </div>

          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-[#E9E2D7] hover:text-[#B69A68] transition-colors shrink-0 font-medium whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t("coachDemo.topBar.backToPortfolio")}</span>
          </Link>
        </div>
      </div>

      {/* Main ELEVATE Editorial Navigation */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#F7F4EE]/95 backdrop-blur-md border-[#E9E2D7] shadow-[0_8px_28px_rgba(34,33,31,0.06)]"
            : "bg-[#F7F4EE]/90 backdrop-blur-sm border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-4">
          {/* ELEVATE Wordmark */}
          <Link
            to="/portfolio/coach-demo"
            className="group flex flex-col leading-none shrink-0"
          >
            <span className="coach-serif text-xl sm:text-[28px] font-semibold tracking-[0.16em] text-[#22211F] uppercase">
              ELEVATE
            </span>
            <span className="hidden sm:block text-[9px] uppercase tracking-[0.26em] text-[#77736D] mt-1 group-hover:text-[#B69A68] transition-colors">
              {t("coachDemo.nav.brandSub", "Personal & Business Advisory")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="ELEVATE primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const active = isActive(link);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`coach-nav-link text-[13px] font-medium tracking-[0.06em] uppercase transition-colors py-1 ${
                    active ? "text-[#22211F]" : "text-[#77736D] hover:text-[#22211F]"
                  }`}
                  data-active={active ? "true" : "false"}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities + CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center border border-[#E9E2D7] bg-white/70 rounded-sm p-0.5"
            >
              {LANGUAGES.map((lang) => {
                const selected = i18n.language?.startsWith(lang.code);
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`px-2 py-1 text-[11px] font-medium tracking-wider transition-colors rounded-sm ${
                      selected
                        ? "bg-[#22211F] text-[#F7F4EE]"
                        : "text-[#77736D] hover:text-[#22211F]"
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>

            <Link
              to="/portfolio/coach-demo/book"
              className="coach-btn-primary px-5 py-2.5 text-xs font-medium tracking-[0.08em] uppercase rounded-sm inline-flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B69A68]" />
              <span>{t("coachDemo.nav.bookCall")}</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link
              to="/portfolio/coach-demo/book"
              className="coach-btn-primary px-3 py-2 text-[10px] sm:text-[11px] font-medium tracking-[0.06em] uppercase rounded-sm whitespace-nowrap"
            >
              <span className="sm:hidden">{t("coachDemo.nav.bookShort", "Book Call")}</span>
              <span className="hidden sm:inline">{t("coachDemo.nav.bookCall")}</span>
            </Link>
            <button
              type="button"
              onClick={() =>
                setOpenPath((prev) =>
                  prev === location.pathname ? null : location.pathname
                )
              }
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="p-2 text-[#22211F] border border-[#E9E2D7] bg-white/80 rounded-sm"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            ref={drawerRef}
            className="lg:hidden bg-[#F7F4EE] border-t border-[#E9E2D7] px-5 py-6 space-y-5 shadow-lg max-h-[calc(100vh-6.5rem)] overflow-y-auto"
          >
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const active = isActive(link);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`coach-mobile-item coach-serif text-2xl py-1 border-b border-[#E9E2D7]/70 flex items-center justify-between ${
                      active ? "text-[#22211F] font-semibold" : "text-[#77736D]"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="coach-mobile-item flex items-center justify-between pt-2">
              <span className="text-xs uppercase tracking-[0.14em] text-[#77736D]">
                {t("coachDemo.nav.languageLabel", "Language")}
              </span>
              <div className="flex items-center border border-[#E9E2D7] bg-white rounded-sm p-0.5">
                {LANGUAGES.map((lang) => {
                  const selected = i18n.language?.startsWith(lang.code);
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-sm ${
                        selected ? "bg-[#22211F] text-[#F7F4EE]" : "text-[#77736D]"
                      }`}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Link
              to="/portfolio/coach-demo/book"
              className="coach-mobile-item coach-btn-gold w-full py-3.5 text-center text-xs font-semibold uppercase tracking-[0.12em] rounded-sm block"
            >
              {t("coachDemo.nav.bookCall")}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
