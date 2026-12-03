import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowLeft, LuArrowUpRight, LuGlobe, LuX } from "react-icons/lu";
import {
  AGENCY_EASE,
  AGENCY_QUERIES,
  agencyPrefersReducedMotion,
  gsap,
  ScrollTrigger,
} from "../animations/agencyGsap";

const LANGUAGES = [
  { code: "en", label: "English (EN)" },
  { code: "es", label: "Español (ES)" },
  { code: "pr", label: "Português (PR)" },
];

export function FormeLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="28" height="28" fill="#C6F35A" />
        <path
          d="M8 20V8H20M8 14H16"
          stroke="#111111"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
      </svg>
      <span className="agency-display text-base sm:text-lg font-bold tracking-[0.06em] uppercase text-[#FFFFFF]">
        FORME STUDIO
      </span>
    </span>
  );
}

export default function AgencyNavbar({ onOpenInquiry }) {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navRootRef = useRef(null);
  const langRef = useRef(null);
  const langDropdownRef = useRef(null);
  const fullMenuRef = useRef(null);
  const isClosingRef = useRef(false);

  const navigate = useNavigate();
  const location = useLocation();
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
    mm.add(AGENCY_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".ag-nav-enter", {
          y: -12,
          opacity: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
        });

        ScrollTrigger.create({
          start: "top -40",
          end: 99999,
          onEnter: () => setScrolled(true),
          onLeaveBack: () => setScrolled(false),
        });
      }, root);

      return () => ctx.revert();
    });

    mm.add(AGENCY_QUERIES.reduced, () => {
      ScrollTrigger.create({
        start: "top -40",
        end: 99999,
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      });
    });

    return () => mm.revert();
  }, []);

  // Language menu entrance
  useLayoutEffect(() => {
    const menu = langDropdownRef.current;
    if (!langOpen || !menu || agencyPrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        menu,
        { opacity: 0, y: -6, scaleY: 0.94, transformOrigin: "top right" },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.22,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    }, menu);

    return () => ctx.revert();
  }, [langOpen]);

  // Fullscreen Mobile Menu GSAP Open Timeline
  useLayoutEffect(() => {
    const overlay = fullMenuRef.current;
    if (!menuOpen || !overlay) return undefined;
    isClosingRef.current = false;

    if (agencyPrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const links = overlay.querySelectorAll(".ag-fullmenu-link");
      const tl = gsap.timeline();
      tl.fromTo(
        overlay,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.45,
          ease: AGENCY_EASE.cinematic,
          clearProps: "clipPath",
        }
      ).fromTo(
        links,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
        },
        "-=0.22"
      );
    }, overlay);

    return () => ctx.revert();
  }, [menuOpen]);

  const closeFullMenu = (afterClose) => {
    const overlay = fullMenuRef.current;
    if (!overlay || agencyPrefersReducedMotion() || isClosingRef.current) {
      setMenuOpen(false);
      afterClose?.();
      return;
    }

    isClosingRef.current = true;
    const links = overlay.querySelectorAll(".ag-fullmenu-link");
    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false;
        setMenuOpen(false);
        afterClose?.();
      },
    });
    tl.to(links, {
      y: -14,
      opacity: 0,
      duration: 0.18,
      stagger: 0.02,
      ease: AGENCY_EASE.micro,
    }).to(
      overlay,
      {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.3,
        ease: "power3.in",
      },
      "-=0.1"
    );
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

  const navItems = [
    { label: t("agencyDemo.nav.work", "Work"), id: "ag-work" },
    { label: t("agencyDemo.nav.services", "Services"), id: "ag-services" },
    { label: t("agencyDemo.nav.about", "About"), id: "ag-about" },
    { label: t("agencyDemo.nav.contact", "Contact"), id: "ag-cta" },
  ];

  const handleNavSection = (id) => {
    const scrollTarget = () => {
      const isIndex =
        location.pathname === "/portfolio/agency-demo" ||
        location.pathname === "/portfolio/agency-demo/";
      if (!isIndex) {
        navigate("/portfolio/agency-demo");
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 180);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (menuOpen) {
      closeFullMenu(scrollTarget);
    } else {
      scrollTarget();
    }
  };

  return (
    <div ref={navRootRef} className="contents">
      {/* Top Concept Attribution Strip */}
      <div className="bg-[#0B0B0B] text-[#929292] text-[11px] sm:text-xs px-4 sm:px-8 py-2 flex items-center justify-between border-b border-white/10 relative z-50">
        <span className="ag-nav-enter truncate">
          {t("agencyDemo.topBar.demoBy", "Interactive Studio Concept Demo by")}{" "}
          <strong className="font-semibold text-[#F4F1EB]">Legacy IT</strong>
        </span>
        <Link
          to="/portfolio"
          className="ag-nav-enter group inline-flex items-center gap-1.5 text-[#F4F1EB] hover:text-[#C6F35A] transition-colors shrink-0 font-medium"
        >
          <LuArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>{t("agencyDemo.topBar.backToPortfolio", "Back to Portfolio")}</span>
        </Link>
      </div>

      {/* Main Agency Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#111111]/95 backdrop-blur-md border-white/10"
            : "bg-[#111111]/70 backdrop-blur-sm border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            to="/portfolio/agency-demo"
            className="ag-nav-enter transition-opacity hover:opacity-85"
            data-cursor="button"
          >
            <FormeLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.16em] font-medium text-[#F4F1EB]/80">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSection(item.id)}
                data-cursor="button"
                className="ag-nav-enter agency-link-underline py-1 hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Language Switcher */}
            <div className="relative ag-nav-enter" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Translate studio template"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-white/15 bg-[#181818] hover:border-[#C6F35A] text-xs font-mono uppercase text-[#F4F1EB] transition-colors cursor-pointer"
              >
                <LuGlobe className="w-3.5 h-3.5 text-[#C6F35A]" />
                <span>{currentLang}</span>
              </button>

              {langOpen && (
                <ul
                  ref={langDropdownRef}
                  className="absolute right-0 top-10 w-40 bg-[#181818] border border-white/15 shadow-2xl py-1 z-50"
                >
                  {LANGUAGES.map((lang) => (
                    <li key={lang.code}>
                      <button
                        type="button"
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                          currentLang === lang.code
                            ? "bg-[#C6F35A] text-[#111111] font-bold"
                            : "text-[#F4F1EB] hover:bg-white/10"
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
              onClick={onOpenInquiry}
              data-cursor="button"
              className="ag-nav-enter hidden sm:inline-flex items-center gap-1.5 bg-[#C6F35A] text-[#111111] hover:bg-[#d8fa82] px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-bold transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <span>{t("agencyDemo.nav.letsTalk", "Let’s Talk")}</span>
              <LuArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="ag-nav-enter lg:hidden px-3 py-1.5 border border-white/20 text-xs font-mono uppercase tracking-wider text-[#F4F1EB] hover:border-[#C6F35A] cursor-pointer"
            >
              {t("agencyDemo.nav.menuBtn", "Menu")}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      {menuOpen && (
        <div
          ref={fullMenuRef}
          className="fixed inset-0 z-[60] bg-[#111111] text-[#F4F1EB] flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <FormeLogo />
            <button
              type="button"
              onClick={() => closeFullMenu()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-xs font-mono uppercase tracking-wider hover:border-[#C6F35A] cursor-pointer"
            >
              <span>{t("agencyDemo.nav.closeBtn", "Close")}</span>
              <LuX className="w-3.5 h-3.5" />
            </button>
          </div>

          <nav className="flex flex-col space-y-5 my-auto">
            {navItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSection(item.id)}
                className="ag-fullmenu-link text-left flex items-baseline gap-4 group cursor-pointer"
              >
                <span className="text-xs font-mono text-[#C6F35A]">
                  0{idx + 1}
                </span>
                <span className="agency-display text-4xl sm:text-5xl font-bold tracking-tight group-hover:text-[#C6F35A] transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="border-t border-white/15 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => closeFullMenu(onOpenInquiry)}
              className="ag-fullmenu-link w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C6F35A] text-[#111111] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-bold cursor-pointer"
            >
              <span>{t("agencyDemo.nav.letsTalk", "Let’s Talk")}</span>
              <LuArrowUpRight className="w-4 h-4" />
            </button>
            <p className="ag-fullmenu-link text-xs text-[#929292] font-mono">
              FORME STUDIO // CONCEPT ARCHIVE
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
