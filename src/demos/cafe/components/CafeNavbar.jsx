import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowLeft, LuGlobe, LuMenu, LuX } from "react-icons/lu";
import {
  CAFE_EASE,
  CAFE_QUERIES,
  cafePrefersReducedMotion,
  gsap,
  ScrollTrigger,
} from "../animations/cafeGsap";

const LANGUAGES = [
  { code: "en", label: "English (EN)" },
  { code: "es", label: "Español (ES)" },
  { code: "pr", label: "Português (PR)" },
];

export function CafeLogo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="16"
          cy="16"
          r="14.5"
          stroke={light ? "#FFFDF8" : "#382820"}
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <path
          d="M11 21C11 16 14 11.5 21 10.5C20.5 17 16.5 21 11 21Z"
          stroke="#B98255"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 21C13.5 18 16 15.5 18.5 13"
          stroke="#89917A"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`cafe-serif text-xl sm:text-2xl font-semibold tracking-[0.06em] ${
          light ? "text-[#FFFDF8]" : "text-[#382820]"
        }`}
      >
        BREW &amp; BLOOM
      </span>
    </span>
  );
}

export default function CafeNavbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navRootRef = useRef(null);
  const langRef = useRef(null);
  const langMenuRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const isClosingMobileRef = useRef(false);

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

  useLayoutEffect(() => {
    const root = navRootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add(CAFE_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".cafe-nav-enter", {
          y: -12,
          opacity: 0,
          duration: 0.6,
          stagger: 0.045,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
        });

        ScrollTrigger.create({
          start: "top -48",
          end: 99999,
          onEnter: () => setScrolled(true),
          onLeaveBack: () => setScrolled(false),
        });
      }, root);

      return () => ctx.revert();
    });

    mm.add(CAFE_QUERIES.reduced, () => {
      ScrollTrigger.create({
        start: "top -48",
        end: 99999,
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      });
    });

    return () => mm.revert();
  }, []);

  // Language dropdown entrance
  useLayoutEffect(() => {
    const menu = langMenuRef.current;
    if (!langOpen || !menu || cafePrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        menu,
        { opacity: 0, y: -6, scaleY: 0.94, transformOrigin: "top right" },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.24,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    }, menu);

    return () => ctx.revert();
  }, [langOpen]);

  // Mobile drawer open timeline
  useLayoutEffect(() => {
    const drawer = mobileDrawerRef.current;
    if (!mobileOpen || !drawer) return undefined;
    isClosingMobileRef.current = false;

    if (cafePrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const items = drawer.querySelectorAll(".cafe-mobile-item");
      const tl = gsap.timeline();
      tl.fromTo(
        drawer,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.34,
          ease: CAFE_EASE.editorial,
          clearProps: "height,opacity",
        }
      ).fromTo(
        items,
        { x: -10, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.26,
          stagger: 0.04,
          ease: CAFE_EASE.micro,
          clearProps: "transform,opacity",
        },
        "-=0.18"
      );
    }, drawer);

    return () => ctx.revert();
  }, [mobileOpen]);

  const closeMobileDrawer = (afterClose) => {
    const drawer = mobileDrawerRef.current;
    if (!drawer || cafePrefersReducedMotion() || isClosingMobileRef.current) {
      setMobileOpen(false);
      afterClose?.();
      return;
    }

    isClosingMobileRef.current = true;
    gsap.to(drawer, {
      height: 0,
      opacity: 0,
      duration: 0.24,
      ease: "power2.in",
      onComplete: () => {
        isClosingMobileRef.current = false;
        setMobileOpen(false);
        afterClose?.();
      },
    });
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
    { label: t("cafeDemo.nav.home", "Home"), targetId: "cafe-hero" },
    { label: t("cafeDemo.nav.story", "Our Story"), targetId: "cafe-story" },
    { label: t("cafeDemo.nav.menu", "Menu"), targetId: "cafe-menu" },
    { label: t("cafeDemo.nav.gallery", "Gallery"), targetId: "cafe-gallery" },
    { label: t("cafeDemo.nav.visit", "Visit Us"), targetId: "cafe-visit" },
  ];

  const scrollToSection = (targetId) => {
    const performScroll = () => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (mobileOpen) {
      closeMobileDrawer(performScroll);
    } else {
      performScroll();
    }
  };

  return (
    <div ref={navRootRef} className="contents">
      {/* Top Legacy IT Concept Strip */}
      <div className="bg-[#211915] text-[#F5F0E8] text-[11px] sm:text-xs tracking-wide px-4 sm:px-8 py-2 flex items-center justify-between border-b border-white/10 relative z-50">
        <span className="cafe-nav-enter truncate text-[#E4DACB]">
          {t("cafeDemo.topBar.demoBy", "Interactive Café Concept Demo by")}{" "}
          <strong className="font-semibold text-[#FFFDF8]">Legacy IT</strong>
        </span>
        <Link
          to="/portfolio"
          className="cafe-nav-enter group inline-flex items-center gap-1.5 text-[#FFFDF8] hover:text-[#B98255] transition-colors shrink-0 font-medium"
        >
          <LuArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>{t("cafeDemo.topBar.backToPortfolio", "Back to Portfolio")}</span>
        </Link>
      </div>

      {/* Main Editorial Header (Transparent over Hero -> Warm Cream on Scroll) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#F5F0E8]/96 backdrop-blur-md text-[#382820] border-[#E4DACB] shadow-[0_12px_34px_-12px_rgba(33,25,21,0.14)]"
            : "bg-[#211915]/75 backdrop-blur-md text-[#FFFDF8] border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("cafe-hero")}
            className="cafe-nav-enter cursor-pointer transition-opacity hover:opacity-85"
          >
            <CafeLogo light={!scrolled} />
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.14em] font-medium">
            {navLinks.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => scrollToSection(item.targetId)}
                className={`cafe-nav-enter cafe-nav-link py-1 transition-colors cursor-pointer ${
                  scrolled
                    ? "text-[#382820]/80 hover:text-[#382820]"
                    : "text-[#F5F0E8]/85 hover:text-[#FFFDF8]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Language Switcher */}
            <div className="relative cafe-nav-enter" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Translate café template"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer active:scale-95 ${
                  scrolled
                    ? "border-[#D7CBB8] bg-[#FFFDF8] text-[#382820] hover:border-[#B98255]"
                    : "border-white/25 bg-white/10 text-[#FFFDF8] hover:bg-white/20"
                }`}
              >
                <LuGlobe className="w-3.5 h-3.5" />
                <span>{currentLang}</span>
              </button>

              {langOpen && (
                <ul
                  ref={langMenuRef}
                  className="absolute right-0 top-10 w-40 bg-[#FFFDF8] text-[#382820] border border-[#E4DACB] rounded-xl shadow-xl py-1 z-50 overflow-hidden"
                >
                  {LANGUAGES.map((lang) => (
                    <li key={lang.code}>
                      <button
                        type="button"
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                          currentLang === lang.code
                            ? "bg-[#382820] text-[#FFFDF8] font-semibold"
                            : "text-[#382820] hover:bg-[#F5F0E8]"
                        }`}
                      >
                        {lang.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("cafe-reservation-form")}
              className={`cafe-nav-enter hidden sm:inline-flex items-center px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                scrolled
                  ? "bg-[#382820] text-[#FFFDF8] hover:bg-[#211915]"
                  : "bg-[#B98255] text-[#FFFDF8] hover:bg-[#a67145]"
              }`}
            >
              {t("cafeDemo.nav.findTable", "Find a Table")}
            </button>

            <button
              type="button"
              onClick={() =>
                mobileOpen ? closeMobileDrawer() : setMobileOpen(true)
              }
              aria-label="Toggle café navigation"
              className={`cafe-nav-enter lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? "text-[#382820] hover:bg-[#E4DACB]/40"
                  : "text-[#FFFDF8] hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <LuX className="w-5 h-5" /> : <LuMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            ref={mobileDrawerRef}
            className="lg:hidden overflow-hidden border-t border-[#E4DACB] bg-[#F5F0E8] text-[#382820]"
          >
            <div className="px-6 py-6 space-y-4">
              <nav className="flex flex-col space-y-3 text-sm uppercase tracking-[0.1em] font-medium">
                {navLinks.map((item) => (
                  <button
                    key={item.targetId}
                    type="button"
                    onClick={() => scrollToSection(item.targetId)}
                    className="cafe-mobile-item text-left py-1.5 text-[#382820] hover:text-[#B98255] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => scrollToSection("cafe-reservation-form")}
                className="cafe-mobile-item w-full py-3 rounded-full bg-[#382820] text-[#FFFDF8] text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
              >
                {t("cafeDemo.nav.findTable", "Find a Table")}
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
