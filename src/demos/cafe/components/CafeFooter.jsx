import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa";
import { CafeLogo } from "./CafeNavbar";
import { CAFE_EASE, CAFE_QUERIES, gsap } from "../animations/cafeGsap";

export default function CafeFooter() {
  const { t } = useTranslation();
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const mm = gsap.matchMedia();
    mm.add(CAFE_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".cafe-footer-col", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: grid,
            start: "top 88%",
            once: true,
          },
        });
      }, grid);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-[#211915] text-[#E4DACB] border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10"
        >
          {/* Brand Description */}
          <div className="lg:col-span-4 space-y-4 cafe-footer-col">
            <CafeLogo light />
            <p className="text-xs uppercase tracking-[0.18em] text-[#B98255] font-medium">
              {t("cafeDemo.footer.tagline", "A Little Moment. A Better Brew.")}
            </p>
            <p className="text-sm text-[#D2C5B4] leading-relaxed max-w-sm">
              {t(
                "cafeDemo.footer.desc",
                "A fictional specialty café concept website created by Legacy IT showcasing editorial design, calm typography, and fluid motion choreography."
              )}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: "Instagram Placeholder", icon: FaInstagram },
                { label: "Pinterest Placeholder", icon: FaPinterestP },
                { label: "Facebook Placeholder", icon: FaFacebookF },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href="#cafe-social-demo"
                    onClick={(e) => e.preventDefault()}
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#F5F0E8] hover:bg-[#B98255] hover:border-[#B98255] transition-all duration-200 hover:scale-105 text-xs"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 cafe-footer-col">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#FFFDF8] mb-4">
              {t("cafeDemo.footer.exploreTitle", "Explore")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D2C5B4]">
              {[
                { label: t("cafeDemo.nav.home", "Home"), id: "cafe-hero" },
                { label: t("cafeDemo.nav.story", "Our Story"), id: "cafe-story" },
                { label: t("cafeDemo.nav.menu", "Menu"), id: "cafe-menu" },
                { label: t("cafeDemo.nav.gallery", "Gallery"), id: "cafe-gallery" },
                { label: t("cafeDemo.nav.visit", "Visit Us"), id: "cafe-visit" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="cafe-nav-link hover:text-[#FFFDF8] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Links */}
          <div className="lg:col-span-3 cafe-footer-col">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#FFFDF8] mb-4">
              {t("cafeDemo.footer.menuTitle", "Menu")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D2C5B4]">
              {[
                t("cafeDemo.menu.categories.coffee", "Signature Coffee"),
                t("cafeDemo.menu.categories.bakery", "Freshly Baked"),
                t("cafeDemo.menu.categories.food", "Breakfast & Brunch"),
                t("cafeDemo.menu.categories.desserts", "Desserts"),
                t("cafeDemo.menu.categories.cold", "Cold Beverages"),
              ].map((catLabel) => (
                <li key={catLabel}>
                  <button
                    type="button"
                    onClick={() => scrollTo("cafe-menu")}
                    className="cafe-nav-link hover:text-[#FFFDF8] transition-colors cursor-pointer"
                  >
                    {catLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3 cafe-footer-col space-y-3 text-sm text-[#D2C5B4]">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#FFFDF8] mb-4">
              {t("cafeDemo.footer.contactTitle", "Concept Info (Placeholder)")}
            </h4>
            <p className="leading-relaxed">
              {t(
                "cafeDemo.visit.addressValue",
                "148 Linden Courtyard · Fictional Concept Street (Demo Only)"
              )}
            </p>
            <p className="text-[#B98255]">
              {t("cafeDemo.visit.hoursValue", "Daily · 07:30 AM – 08:30 PM")}
            </p>
            <p className="text-xs text-[#A89A89]">
              {t("cafeDemo.visit.phoneValue", "+977 01-000-0000 (Sample Only)")}
            </p>
            <p className="text-xs text-[#A89A89]">
              {t("cafeDemo.visit.emailValue", "hello@brewbloom-demo.example")}
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89A89]">
          <p>
            {t(
              "cafeDemo.footer.copyright",
              "© 2026 BREW & BLOOM — Fictional Café Concept Template."
            )}
          </p>
          <p>
            {t("cafeDemo.footer.designedBy", "Concept & Motion Design by")}{" "}
            <Link to="/portfolio" className="underline text-[#FFFDF8] hover:text-[#B98255]">
              Legacy IT
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
