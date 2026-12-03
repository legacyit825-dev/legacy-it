import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuSearch,
  LuUser,
  LuShoppingBag,
  LuMenu,
  LuX,
  LuArrowLeft,
  LuGlobe,
} from "react-icons/lu";
import { useModoraCart } from "../context/ModoraCartContext";
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
  prefersReducedMotion,
  ScrollTrigger,
} from "../animations/gsapConfig";

const LANGUAGES = [
  { code: "en", label: "English (EN)" },
  { code: "es", label: "Español (ES)" },
  { code: "pr", label: "Português (PR)" },
];

export default function ModoraNavbar() {
  const { t, i18n } = useTranslation();
  const { itemCount } = useModoraCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navRootRef = useRef(null);
  const headerRef = useRef(null);
  const langRef = useRef(null);
  const langDropdownRef = useRef(null);
  const searchBarRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const accountDialogRef = useRef(null);
  const cartIconRef = useRef(null);
  const cartBadgeRef = useRef(null);
  const prevCountRef = useRef(itemCount);
  const isClosingMobileRef = useRef(false);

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

  // Initial Navbar entrance + Scroll shadow/background transition
  useLayoutEffect(() => {
    const root = navRootRef.current;
    const header = headerRef.current;
    if (!root || !header) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: MODORA_EASE.editorial } });
        tl.from(".modora-nav-enter", {
          y: -10,
          opacity: 0,
          duration: 0.48,
          stagger: 0.04,
          clearProps: "transform,opacity",
        });

        // Subtle header elevation transition on scroll
        ScrollTrigger.create({
          start: "top -24",
          end: 99999,
          onEnter: () => {
            gsap.to(header, {
              backgroundColor: "rgba(250, 248, 245, 0.98)",
              boxShadow: "0 12px 32px -12px rgba(22, 21, 19, 0.12)",
              duration: 0.3,
              ease: MODORA_EASE.micro,
            });
          },
          onLeaveBack: () => {
            gsap.to(header, {
              backgroundColor: "rgba(250, 248, 245, 0.93)",
              boxShadow: "0 0px 0px rgba(22, 21, 19, 0)",
              duration: 0.3,
              ease: MODORA_EASE.micro,
            });
          },
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Cart badge & icon feedback when an item is added
  useLayoutEffect(() => {
    const prev = prevCountRef.current;
    prevCountRef.current = itemCount;
    if (itemCount <= prev) return undefined;
    if (prefersReducedMotion()) return undefined;

    const badge = cartBadgeRef.current;
    const icon = cartIconRef.current;
    if (!badge && !icon) return undefined;

    const ctx = gsap.context(() => {
      if (icon) {
        gsap.fromTo(
          icon,
          { scale: 1, rotate: 0 },
          {
            scale: 1.16,
            rotate: -6,
            duration: 0.16,
            ease: MODORA_EASE.micro,
            yoyo: true,
            repeat: 1,
            clearProps: "transform",
          }
        );
      }
      if (badge) {
        gsap.fromTo(
          badge,
          { scale: 0.8 },
          {
            scale: 1.24,
            duration: 0.2,
            ease: "back.out(2.2)",
            yoyo: true,
            repeat: 1,
            clearProps: "transform",
          }
        );
      }
    });

    return () => ctx.revert();
  }, [itemCount]);

  // Language dropdown entrance
  useLayoutEffect(() => {
    const el = langDropdownRef.current;
    if (!langOpen || !el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: -8, scaleY: 0.94, transformOrigin: "top right" },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.24,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [langOpen]);

  // Search bar entrance
  useLayoutEffect(() => {
    const el = searchBarRef.current;
    if (!searchOpen || !el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: -8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [searchOpen]);

  // Account modal entrance
  useLayoutEffect(() => {
    const el = accountDialogRef.current;
    if (!accountModalOpen || !el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [accountModalOpen]);

  // Mobile drawer smooth open timeline
  useLayoutEffect(() => {
    const drawer = mobileDrawerRef.current;
    if (!mobileMenuOpen || !drawer) return undefined;
    isClosingMobileRef.current = false;

    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const links = drawer.querySelectorAll(".modora-mobile-link");
      const tl = gsap.timeline();
      tl.fromTo(
        drawer,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.34,
          ease: MODORA_EASE.editorial,
          clearProps: "height,opacity",
        }
      ).fromTo(
        links,
        { x: -12, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.28,
          stagger: 0.04,
          ease: MODORA_EASE.micro,
          clearProps: "transform,opacity",
        },
        "-=0.18"
      );
    }, drawer);

    return () => ctx.revert();
  }, [mobileMenuOpen]);

  const closeMobileDrawer = () => {
    const drawer = mobileDrawerRef.current;
    if (!drawer || prefersReducedMotion() || isClosingMobileRef.current) {
      setMobileMenuOpen(false);
      return;
    }

    isClosingMobileRef.current = true;
    const links = drawer.querySelectorAll(".modora-mobile-link");
    const tl = gsap.timeline({
      onComplete: () => {
        isClosingMobileRef.current = false;
        setMobileMenuOpen(false);
      },
    });

    tl.to(links, {
      opacity: 0,
      x: -8,
      duration: 0.16,
      stagger: 0.02,
      ease: MODORA_EASE.micro,
    }).to(
      drawer,
      {
        height: 0,
        opacity: 0,
        duration: 0.24,
        ease: "power2.in",
      },
      "-=0.08"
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

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/portfolio/ecommerce-demo/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/portfolio/ecommerce-demo/shop");
    }
  };

  const isFilterActive = (filterParam) => {
    if (!location.pathname.endsWith("/shop")) return false;
    const params = new URLSearchParams(location.search);
    return params.get("filter") === filterParam;
  };

  const isPlainShopActive = () => {
    if (!location.pathname.endsWith("/shop")) return false;
    const params = new URLSearchParams(location.search);
    return !params.get("filter");
  };

  return (
    <div ref={navRootRef} className="contents">
      {/* Top Demo Strip connecting smoothly back to Legacy IT Portfolio */}
      <div className="bg-[#161513] text-[#FAF8F5] text-[11px] sm:text-xs tracking-wide px-4 sm:px-8 py-2 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2 truncate modora-nav-enter">
          <span className="truncate text-[#E6DFD3]">
            {t("modoraDemo.topBar.demoBy", "Interactive E-Commerce Demo by")}{" "}
            <strong className="font-semibold text-white">Legacy IT</strong>
          </span>
        </div>
        <Link
          to="/portfolio"
          className="modora-nav-enter inline-flex items-center gap-1.5 text-[#FAF8F5] hover:text-[#D6CBB8] transition-colors shrink-0 font-medium group"
        >
          <LuArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span>{t("modoraDemo.topBar.backToPortfolio", "Back to Portfolio")}</span>
        </Link>
      </div>

      {/* Main MODORA Header */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6DFD3]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() =>
              mobileMenuOpen ? closeMobileDrawer() : setMobileMenuOpen(true)
            }
            aria-label="Toggle navigation"
            className="modora-nav-enter lg:hidden p-2 -ml-2 text-[#161513] hover:text-[#6C665D] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <LuX className="w-5 h-5" /> : <LuMenu className="w-5 h-5" />}
          </button>

          {/* Left Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.06em] uppercase font-medium">
            <NavLink
              to="/portfolio/ecommerce-demo"
              end
              className={({ isActive }) =>
                `modora-nav-enter modora-nav-link py-1 transition-colors ${
                  isActive
                    ? "is-active text-[#161513]"
                    : "text-[#6C665D] hover:text-[#161513]"
                }`
              }
            >
              {t("modoraDemo.nav.home", "Home")}
            </NavLink>
            <Link
              to="/portfolio/ecommerce-demo/shop"
              className={`modora-nav-enter modora-nav-link py-1 transition-colors ${
                isPlainShopActive()
                  ? "is-active text-[#161513]"
                  : "text-[#6C665D] hover:text-[#161513]"
              }`}
            >
              {t("modoraDemo.nav.shop", "Shop")}
            </Link>
            <Link
              to="/portfolio/ecommerce-demo/shop?filter=new"
              className={`modora-nav-enter modora-nav-link py-1 transition-colors ${
                isFilterActive("new")
                  ? "is-active text-[#161513]"
                  : "text-[#6C665D] hover:text-[#161513]"
              }`}
            >
              {t("modoraDemo.nav.newArrivals", "New Arrivals")}
            </Link>
            <Link
              to="/portfolio/ecommerce-demo/shop?filter=featured"
              className={`modora-nav-enter modora-nav-link py-1 transition-colors ${
                isFilterActive("featured")
                  ? "is-active text-[#161513]"
                  : "text-[#6C665D] hover:text-[#161513]"
              }`}
            >
              {t("modoraDemo.nav.collections", "Collections")}
            </Link>
          </nav>

          {/* Center Brand Wordmark */}
          <Link
            to="/portfolio/ecommerce-demo"
            className="modora-nav-enter modora-serif text-2xl sm:text-3xl font-semibold tracking-[0.18em] text-[#161513] select-none transition-opacity hover:opacity-80"
          >
            MODORA
          </Link>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Language Switcher */}
            <div className="relative modora-nav-enter" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Translate template"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs uppercase tracking-[0.1em] font-medium text-[#161513] hover:text-[#6C665D] border border-[#E6DFD3] bg-[#FAF8F5] transition-colors cursor-pointer active:scale-95"
              >
                <LuGlobe className="w-3.5 h-3.5" />
                <span>{currentLang}</span>
              </button>

              {langOpen && (
                <ul
                  ref={langDropdownRef}
                  className="absolute right-0 top-10 w-40 bg-[#FAF8F5] border border-[#E6DFD3] shadow-xl py-1 z-50"
                >
                  {LANGUAGES.map((lang) => (
                    <li key={lang.code}>
                      <button
                        type="button"
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                          currentLang === lang.code
                            ? "bg-[#161513] text-[#FAF8F5] font-semibold"
                            : "text-[#161513] hover:bg-[#F2EDE5]"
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
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search store"
              className="modora-nav-enter p-2 text-[#161513] hover:text-[#6C665D] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <LuSearch className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setAccountModalOpen(true)}
              aria-label="Demo account"
              className="modora-nav-enter hidden sm:inline-flex p-2 text-[#161513] hover:text-[#6C665D] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <LuUser className="w-[18px] h-[18px]" />
            </button>

            <Link
              to="/portfolio/ecommerce-demo/cart"
              aria-label="Shopping bag"
              className="modora-nav-enter relative inline-flex items-center gap-1.5 p-2 text-[#161513] hover:text-[#6C665D] transition-colors group"
            >
              <span ref={cartIconRef} className="inline-flex">
                <LuShoppingBag className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-105" />
              </span>
              <span
                ref={cartBadgeRef}
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#161513] text-[#FAF8F5] text-[10px] font-semibold"
              >
                {itemCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div
            ref={searchBarRef}
            className="border-t border-[#E6DFD3] bg-[#F5F1EB] px-4 sm:px-8 py-3.5"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto flex items-center gap-3"
            >
              <LuSearch className="w-4 h-4 text-[#6C665D] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  "modoraDemo.nav.searchPlaceholder",
                  "Search coats, cashmere, footwear, ceramics..."
                )}
                autoFocus
                className="w-full bg-transparent text-sm text-[#161513] placeholder:text-[#8C8478] focus:outline-none"
              />
              <button
                type="submit"
                className="modora-btn-primary px-4 py-1.5 text-xs uppercase tracking-wider font-medium cursor-pointer shrink-0 active:scale-95"
              >
                {t("modoraDemo.nav.searchBtn", "Search")}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-[#6C665D] hover:text-[#161513] cursor-pointer"
              >
                <LuX className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            ref={mobileDrawerRef}
            className="lg:hidden overflow-hidden border-t border-[#E6DFD3] bg-[#FAF8F5]"
          >
            <div className="px-6 py-6 space-y-4">
              <nav className="flex flex-col space-y-3 text-sm uppercase tracking-[0.08em] font-medium">
                <Link
                  to="/portfolio/ecommerce-demo"
                  onClick={closeMobileDrawer}
                  className="modora-mobile-link py-1.5 text-[#161513]"
                >
                  {t("modoraDemo.nav.home", "Home")}
                </Link>
                <Link
                  to="/portfolio/ecommerce-demo/shop"
                  onClick={closeMobileDrawer}
                  className="modora-mobile-link py-1.5 text-[#161513]"
                >
                  {t("modoraDemo.nav.shopAll", "Shop All")}
                </Link>
                <Link
                  to="/portfolio/ecommerce-demo/shop?filter=new"
                  onClick={closeMobileDrawer}
                  className="modora-mobile-link py-1.5 text-[#6C665D]"
                >
                  {t("modoraDemo.nav.newArrivals", "New Arrivals")}
                </Link>
                <Link
                  to="/portfolio/ecommerce-demo/shop?filter=featured"
                  onClick={closeMobileDrawer}
                  className="modora-mobile-link py-1.5 text-[#6C665D]"
                >
                  {t("modoraDemo.nav.collections", "Collections")}
                </Link>
                <Link
                  to="/portfolio/ecommerce-demo/cart"
                  onClick={closeMobileDrawer}
                  className="modora-mobile-link py-1.5 text-[#161513] flex items-center justify-between pt-3 border-t border-[#E6DFD3]"
                >
                  <span>{t("modoraDemo.nav.bag", "Shopping Bag")}</span>
                  <span>({itemCount})</span>
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Minimalist Demo Account Modal */}
      {accountModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setAccountModalOpen(false)}
        >
          <div
            ref={accountDialogRef}
            className="bg-[#FAF8F5] border border-[#E6DFD3] max-w-md w-full p-7 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8E7B62] font-medium">
                  {t("modoraDemo.nav.accountEyebrow", "Customer Portal Preview")}
                </p>
                <h3 className="modora-serif text-2xl font-semibold text-[#161513] mt-1">
                  {t("modoraDemo.nav.accountTitle", "MODORA Account")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAccountModalOpen(false)}
                aria-label="Close account modal"
                className="p-1 text-[#6C665D] hover:text-[#161513] cursor-pointer"
              >
                <LuX className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#6C665D] leading-relaxed mb-5">
              {t(
                "modoraDemo.nav.accountDesc",
                "You are browsing the interactive MODORA storefront demonstration designed by Legacy IT. Shopping bag items are saved automatically in your browser."
              )}
            </p>
            <div className="bg-[#F2EDE5] border border-[#E6DFD3] p-4 mb-6 text-xs text-[#161513] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#6C665D]">
                  {t("modoraDemo.nav.sessionMode", "Session Mode:")}
                </span>
                <span className="font-medium">
                  {t("modoraDemo.nav.guestDemo", "Guest Demonstration")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6C665D]">
                  {t("modoraDemo.nav.itemsInBag", "Items in Bag:")}
                </span>
                <span className="font-medium">{itemCount}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Link
                to="/portfolio/ecommerce-demo/shop"
                onClick={() => setAccountModalOpen(false)}
                className="modora-btn-primary flex-1 py-2.5 text-center text-xs uppercase tracking-wider font-medium"
              >
                {t("modoraDemo.nav.continueShopping", "Continue Shopping")}
              </Link>
              <Link
                to="/portfolio/ecommerce-demo/cart"
                onClick={() => setAccountModalOpen(false)}
                className="modora-btn-outline flex-1 py-2.5 text-center text-xs uppercase tracking-wider font-medium"
              >
                {t("modoraDemo.nav.viewBag", "View Bag")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
