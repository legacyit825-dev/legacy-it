import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { LuArrowUp } from "react-icons/lu";
import { NexoraBrandLogo } from "./NexoraNavbar";
import { gsap, NX_EASE, NX_QUERIES } from "../animations/nexoraGsap";

export default function NexoraFooter({ onOpenDemoModal }) {
  const { t } = useTranslation();
  const footerGridRef = useRef(null);

  useLayoutEffect(() => {
    const grid = footerGridRef.current;
    if (!grid) return undefined;

    const mm = gsap.matchMedia();
    mm.add(NX_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".nx-footer-col", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: NX_EASE.out,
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
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div
          ref={footerGridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800"
        >
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4 nx-footer-col">
            <NexoraBrandLogo dark />
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {t("nexoraDemo.footer.tagline", "Project Tracking, Team Chat & Sprint Analytics")}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t(
                "nexoraDemo.footer.desc",
                "A fictional SaaS workspace template demonstrating modern software landing page structure, interactive product previews, and conversion-focused UI."
              )}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: "X Placeholder", icon: FaXTwitter },
                { label: "LinkedIn Placeholder", icon: FaLinkedinIn },
                { label: "GitHub Placeholder", icon: FaGithub },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    aria-label={social.label}
                    onClick={() => onOpenDemoModal("social")}
                    className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 text-xs cursor-pointer"
                  >
                    <Icon />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2 nx-footer-col">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.productTitle", "Product")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-showcase")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.overview", "Overview")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-features")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.features", "Features")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-solutions")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.solutions", "Solutions")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-pricing")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.samplePricing", "Sample Pricing")}
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 nx-footer-col">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.companyTitle", "Company")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/portfolio" className="nexora-nav-link text-indigo-300 hover:text-white transition-colors py-0.5 inline-block">
                  {t("nexoraDemo.footer.legacyPortfolio", "Legacy IT Portfolio")}
                </Link>
              </li>
              <li>
                <Link to="/services" className="nexora-nav-link hover:text-white transition-colors py-0.5 inline-block">
                  {t("nexoraDemo.footer.legacyServices", "Legacy IT Services")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="nexora-nav-link hover:text-white transition-colors py-0.5 inline-block">
                  {t("nexoraDemo.footer.requestBuild", "Request Similar Build")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2 nx-footer-col">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.resourcesTitle", "Resources")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-how-it-works")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.gettingStarted", "Getting Started")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-faq")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.faq", "FAQ")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal("trial")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.interactiveDemo", "Interactive Demo")}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal (Placeholder Links) */}
          <div className="lg:col-span-2 nx-footer-col">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.legalTitle", "Legal (Demo)")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal("legal")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.privacyDemo", "Privacy Notice (Demo)")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal("legal")}
                  className="nexora-nav-link hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  {t("nexoraDemo.footer.termsDemo", "Terms (Demo)")}
                </button>
              </li>
              <li>
                <Link to="/privacy-policy" className="nexora-nav-link hover:text-white transition-colors py-0.5 inline-block">
                  {t("nexoraDemo.footer.legacyPolicy", "Legacy IT Policy")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            {t(
              "nexoraDemo.footer.copyright",
              "© 2026 NEXORA — SaaS Startup Website Template Demonstration."
            )}
          </p>
          <div className="flex items-center gap-5">
            <p>
              {t("nexoraDemo.footer.designedBy", "Designed & Developed by")}{" "}
              <Link to="/portfolio" className="text-slate-300 underline hover:text-white">
                Legacy IT
              </Link>
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 rounded-lg px-3 py-1.5 transition-colors cursor-pointer"
            >
              <LuArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
