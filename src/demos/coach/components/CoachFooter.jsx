import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowUpRight as ArrowUpRight,
  LuMail as Mail,
  LuMapPin as MapPin,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachPrograms } from "../data/coachData";

export default function CoachFooter() {
  const { t } = useTranslation();
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    if (!footerRef.current || coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".coach-footer-col", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: COACH_EASE.reveal,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-[#22211F] text-[#F7F4EE] border-t border-[#3A3733]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 pb-12 sm:pb-14 border-b border-[#3A3733]">
          {/* Brand Column */}
          <div className="coach-footer-col sm:col-span-2 lg:col-span-5 space-y-5">
            <div>
              <span className="coach-serif text-3xl font-semibold tracking-[0.16em] uppercase text-white">
                ELEVATE
              </span>
              <p className="text-xs uppercase tracking-[0.22em] text-[#B69A68] mt-1.5">
                {t("coachDemo.footer.tagline")}
              </p>
            </div>
            <p className="text-sm text-[#E9E2D7]/80 leading-relaxed max-w-md">
              {t("coachDemo.footer.desc")}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-[#E9E2D7]/70">
              <span className="px-2.5 py-1 border border-[#3A3733] rounded-sm text-[#B69A68]">
                {t("coachDemo.footer.conceptBadge1", "Fictional Brand Concept")}
              </span>
              <span className="px-2.5 py-1 border border-[#3A3733] rounded-sm">
                {t("coachDemo.footer.conceptBadge2", "Portfolio Template")}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="coach-footer-col lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B69A68] font-medium">
              {t("coachDemo.footer.navTitle")}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E9E2D7]/85">
              <li>
                <Link to="/portfolio/coach-demo" className="hover:text-white transition-colors">
                  {t("coachDemo.nav.home")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/coach-demo/about"
                  className="hover:text-white transition-colors"
                >
                  {t("coachDemo.nav.about")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/coach-demo/resources"
                  className="hover:text-white transition-colors"
                >
                  {t("coachDemo.nav.resources")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/coach-demo/contact"
                  className="hover:text-white transition-colors"
                >
                  {t("coachDemo.nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Coaching Programs Column */}
          <div className="coach-footer-col lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B69A68] font-medium">
              {t("coachDemo.footer.coachingTitle")}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E9E2D7]/85">
              <li>
                <Link
                  to="/portfolio/coach-demo/coaching"
                  className="hover:text-white transition-colors"
                >
                  {t("coachDemo.footer.allPrograms", "All Programs")}
                </Link>
              </li>
              {coachPrograms.map((prog) => (
                <li key={prog.id}>
                  <Link
                    to={`/portfolio/coach-demo/coaching/${prog.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {t(`coachDemo.programs.${prog.id}.title`, prog.title)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/portfolio/coach-demo/book"
                  className="text-[#B69A68] hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  <span>{t("coachDemo.nav.bookCall")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Concept Details Column */}
          <div className="coach-footer-col sm:col-span-2 lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B69A68] font-medium">
              {t("coachDemo.footer.connectTitle")}
            </h3>
            <div className="space-y-3 text-sm text-[#E9E2D7]/85">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B69A68] mt-0.5 shrink-0" />
                <span>{t("coachDemo.footer.emailPlaceholder")}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B69A68] mt-0.5 shrink-0" />
                <span>{t("coachDemo.footer.locationPlaceholder")}</span>
              </div>
              <div className="pt-2 flex flex-wrap gap-2">
                {["LinkedIn", "Instagram", "Journal"].map((label) => (
                  <Link
                    key={label}
                    to="/portfolio/coach-demo/contact"
                    className="text-xs px-3 py-1.5 border border-[#3A3733] hover:border-[#B69A68] text-[#E9E2D7] hover:text-[#B69A68] transition-colors rounded-sm"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9E2D7]/65">
          <p>{t("coachDemo.footer.copyright")}</p>
          <p className="flex items-center gap-1.5">
            <span>{t("coachDemo.footer.designedBy")}</span>
            <Link
              to="/portfolio"
              className="text-[#B69A68] hover:text-white underline underline-offset-4 transition-colors font-medium"
            >
              Legacy IT
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
