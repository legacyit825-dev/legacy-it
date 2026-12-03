import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowUp } from "react-icons/lu";
import { AGENCY_EASE, AGENCY_QUERIES, gsap } from "../animations/agencyGsap";

export default function AgencyFooter() {
  const { t } = useTranslation();
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const el = footerRef.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add(AGENCY_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".ag-footer-wordmark", {
          yPercent: 40,
          opacity: 0,
          duration: 0.85,
          ease: AGENCY_EASE.cinematic,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".ag-footer-wordmark",
            start: "top 92%",
            once: true,
          },
        });
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="bg-[#111111] text-[#F4F1EB] border-t border-white/15 pt-16 pb-10 px-4 sm:px-8 mt-auto"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C6F35A]">
              {t("agencyDemo.footer.tagline", "Brand Identity, Web Design & Art Direction.")}
            </p>
            <p className="text-sm text-[#929292] leading-relaxed max-w-sm">
              {t(
                "agencyDemo.footer.desc",
                "A fictional digital studio concept built by Legacy IT to demonstrate art direction, expressive typography, and bespoke motion design."
              )}
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#929292] mb-4">
              {t("agencyDemo.footer.navTitle", "Navigation")}
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: t("agencyDemo.nav.work", "Work"), to: "/portfolio/agency-demo" },
                { label: t("agencyDemo.nav.services", "Services"), to: "/portfolio/agency-demo" },
                { label: t("agencyDemo.nav.about", "About"), to: "/portfolio/agency-demo" },
                { label: "Legacy IT", to: "/portfolio" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="agency-link-underline text-[#F4F1EB] hover:text-[#C6F35A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#929292] mb-4">
              {t("agencyDemo.footer.socialTitle", "Social (Placeholders)")}
            </h4>
            <ul className="space-y-2 text-sm text-[#929292]">
              {["Instagram", "Behance", "Dribbble", "X / Twitter"].map((s) => (
                <li key={s}>
                  <a
                    href="#forme-social-demo"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-[#F4F1EB] transition-colors"
                  >
                    {s} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#929292]">
              {t("agencyDemo.footer.contactTitle", "Concept Contact")}
            </h4>
            <p className="text-sm font-mono text-[#F4F1EB]">
              {t("agencyDemo.footer.emailPlaceholder", "studio@forme-concept.example")}
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="button"
              className="group inline-flex items-center gap-2 border border-white/20 hover:border-[#C6F35A] px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#F4F1EB] hover:text-[#C6F35A] transition-colors cursor-pointer"
            >
              <span>{t("agencyDemo.footer.backToTop", "Back to Top")}</span>
              <LuArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Expressive Oversized Footer Typography */}
        <div className="overflow-hidden border-b border-white/10 pb-6">
          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="button"
            className="ag-footer-wordmark agency-display block w-full text-left text-[11vw] sm:text-[9vw] lg:text-[7.5rem] font-bold tracking-tighter leading-[0.88] text-[#F4F1EB] hover:text-[#C6F35A] transition-colors duration-300 cursor-pointer select-none"
          >
            FORME STUDIO
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#929292]">
          <p>
            {t(
              "agencyDemo.footer.copyright",
              "© 2026 FORME STUDIO — Fictional Agency Concept Template."
            )}
          </p>
          <p>
            Concept Demo by{" "}
            <Link to="/portfolio" className="text-[#F4F1EB] underline hover:text-[#C6F35A]">
              Legacy IT
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
