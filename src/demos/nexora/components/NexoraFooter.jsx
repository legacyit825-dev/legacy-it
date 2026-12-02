import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { NexoraBrandLogo } from "./NexoraNavbar";

export default function NexoraFooter({ onOpenDemoModal }) {
  const { t } = useTranslation();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <NexoraBrandLogo dark />
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {t("nexoraDemo.footer.tagline", "Work Smarter. Build Faster. Grow Better.")}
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
                    className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-slate-400 hover:text-white flex items-center justify-center transition-colors text-xs cursor-pointer"
                  >
                    <Icon />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.productTitle", "Product")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-showcase")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.overview", "Overview")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-features")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.features", "Features")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-solutions")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.solutions", "Solutions")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-pricing")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.samplePricing", "Sample Pricing")}
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.companyTitle", "Company")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/portfolio" className="text-indigo-300 hover:text-white transition-colors">
                  {t("nexoraDemo.footer.legacyPortfolio", "Legacy IT Portfolio")}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  {t("nexoraDemo.footer.legacyServices", "Legacy IT Services")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t("nexoraDemo.footer.requestBuild", "Request Similar Build")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.resourcesTitle", "Resources")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-how-it-works")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.gettingStarted", "Getting Started")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-faq")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.faq", "FAQ")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal("trial")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.interactiveDemo", "Interactive Demo")}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal (Placeholder Links) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              {t("nexoraDemo.footer.legalTitle", "Legal (Demo)")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal("legal")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.privacyDemo", "Privacy Notice (Demo)")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal("legal")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t("nexoraDemo.footer.termsDemo", "Terms (Demo)")}
                </button>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  {t("nexoraDemo.footer.legacyPolicy", "Legacy IT Policy")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            {t(
              "nexoraDemo.footer.copyright",
              "© 2026 NEXORA — SaaS Startup Website Template Demonstration."
            )}
          </p>
          <p>
            {t("nexoraDemo.footer.designedBy", "Designed & Developed by")}{" "}
            <Link to="/portfolio" className="text-slate-300 underline hover:text-white">
              Legacy IT
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
