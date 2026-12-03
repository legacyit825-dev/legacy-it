import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Sling as Hamburger } from "hamburger-react";
import { useTranslation } from "react-i18next";
import { FaGlobe } from "react-icons/fa";

import logo from "../assets/logo.png";

const menuItems = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "portfolio", path: "/portfolio" },
  { key: "contact", path: "/contact" },
];

const LANGUAGES = [
  { code: "en", label: "English (EN)" },
  { code: "es", label: "Español (ES)" },
  { code: "pr", label: "Português (PR)" },
];

const Header = () => {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const [desktopLangOpen, setDesktopLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  const isOpen = openPath === pathname;

  const { t, i18n } = useTranslation();
  const navRef = useRef(null);
  const desktopLangRef = useRef(null);
  const mobileLangRef = useRef(null);

  const setMenuOpen = (val) => {
    const next = typeof val === "function" ? val(isOpen) : val;
    setOpenPath(next ? pathname : null);
    if (next) {
      setMobileLangOpen(false);
    }
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    try {
      localStorage.setItem("legacy_it_lang", lang);
    } catch (e) {
      console.warn("Could not save language preference:", e);
    }
    setDesktopLangOpen(false);
    setMobileLangOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        desktopLangRef.current &&
        !desktopLangRef.current.contains(e.target)
      ) {
        setDesktopLangOpen(false);
      }
      if (
        mobileLangRef.current &&
        !mobileLangRef.current.contains(e.target)
      ) {
        setMobileLangOpen(false);
      }
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenPath(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 bg-[#070913]/95 backdrop-blur-xl border-b border-white/[0.08] text-white px-4 sm:px-6 lg:px-12 h-16 sm:h-20 z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 h-full">
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0 group">
          <img
            src={logo}
            alt="Legacy IT"
            className="w-28 sm:w-36 object-contain group-hover:opacity-90 transition-opacity"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {menuItems.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-200 relative py-1 ${
                      isActive
                        ? "text-cyan-400 font-semibold"
                        : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t(`navbar.${item.key}`)}
                      {isActive && (
                        <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-white/10" />

          {/* Desktop Language Selector */}
          <div className="relative" ref={desktopLangRef}>
            <button
              type="button"
              onClick={() => setDesktopLangOpen((prev) => !prev)}
              aria-label="Change language"
              className="flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-400 transition-colors py-1.5 px-2.5 rounded-lg hover:bg-white/[0.05] cursor-pointer"
            >
              <FaGlobe className="text-base" />
              <span className="uppercase text-xs font-semibold tracking-wider">
                {i18n.language || "en"}
              </span>
            </button>

            {desktopLangOpen && (
              <ul className="absolute right-0 top-11 w-40 bg-[#0c1222]/95 border border-white/10 backdrop-blur-xl rounded-xl shadow-2xl py-1.5 z-50 overflow-hidden">
                {LANGUAGES.map((lang) => (
                  <li key={lang.code}>
                    <button
                      type="button"
                      onClick={() => changeLanguage(lang.code)}
                      className={`text-xs w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                        i18n.language === lang.code
                          ? "text-cyan-400 font-semibold bg-white/[0.06]"
                          : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      {lang.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Mobile Actions: Language & Hamburger */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          {/* Mobile Language Switcher */}
          <div className="relative" ref={mobileLangRef}>
            <button
              type="button"
              onClick={() => {
                setMobileLangOpen((prev) => !prev);
                setOpenPath(null);
              }}
              aria-label="Change language"
              className="px-2.5 py-2 text-slate-300 hover:text-cyan-400 rounded-lg hover:bg-white/[0.05] transition cursor-pointer flex items-center gap-1.5"
            >
              <FaGlobe className="text-sm" />
              <span className="uppercase text-xs font-semibold tracking-wider">
                {i18n.language || "en"}
              </span>
            </button>

            {mobileLangOpen && (
              <ul className="absolute right-0 top-11 w-40 bg-[#0c1222]/95 border border-white/10 backdrop-blur-xl rounded-xl shadow-2xl py-1.5 z-50 overflow-hidden">
                {LANGUAGES.map((lang) => (
                  <li key={lang.code}>
                    <button
                      type="button"
                      onClick={() => changeLanguage(lang.code)}
                      className={`text-xs w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                        i18n.language === lang.code
                          ? "text-cyan-400 font-semibold bg-white/[0.06]"
                          : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      {lang.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="-mr-2">
            <Hamburger
              toggled={isOpen}
              toggle={setMenuOpen}
              size={20}
              color="#fff"
              label={isOpen ? "Close menu" : "Open menu"}
            />
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 sm:top-20 left-0 right-0 bg-[#070913]/98 border-b border-white/10 backdrop-blur-2xl shadow-2xl px-4 sm:px-6 py-5 max-h-[calc(100vh-4rem)] overflow-y-auto z-40">
          <ul className="flex flex-col gap-1.5">
            {menuItems.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setOpenPath(null)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? "bg-white/[0.07] text-cyan-400 font-semibold"
                        : "text-slate-200 hover:bg-white/[0.04] hover:text-white"
                    }`
                  }
                >
                  <span>{t(`navbar.${item.key}`)}</span>
                </NavLink>
              </li>
            ))}
            <li className="pt-3 mt-2 border-t border-white/[0.08]">
              <Link
                to="/contact"
                onClick={() => setOpenPath(null)}
                className="inline-flex w-full items-center justify-center py-3 px-4 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:opacity-95 transition-opacity"
              >
                {t("hero.primaryCta", "Let's Build Something")}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Header;
