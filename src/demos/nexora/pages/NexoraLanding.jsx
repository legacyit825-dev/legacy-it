import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowRight,
  LuChartColumn,
  LuBriefcase,
  LuBuilding2,
  LuCheck,
  LuChevronDown,
  LuFolderKanban,
  LuGlobe,
  LuInfo,
  LuListChecks,
  LuMessageSquare,
  LuRocket,
  LuShieldCheck,
  LuWorkflow,
  LuX,
} from "react-icons/lu";
import "../nexora.css";
import NexoraNavbar from "../components/NexoraNavbar";
import NexoraFooter from "../components/NexoraFooter";
import {
  NexoraHeroDashboard,
  NexoraProductShowcasePanel,
} from "../components/NexoraDashboardMockups";
import {
  nexoraComparisonRows,
  nexoraFaqs,
  nexoraFeatures,
  nexoraHowItWorks,
  nexoraPricingPlans,
  nexoraSolutions,
  nexoraTestimonials,
  nexoraTrustedBrands,
} from "../data/saasData";

const featureIcons = {
  "project-management": LuFolderKanban,
  "team-collaboration": LuMessageSquare,
  "advanced-analytics": LuChartColumn,
  "workflow-automation": LuWorkflow,
  "task-management": LuListChecks,
  "cloud-workspace": LuShieldCheck,
};

const solutionIcons = {
  startups: LuRocket,
  "small-businesses": LuBriefcase,
  "remote-teams": LuGlobe,
  "growing-orgs": LuBuilding2,
};

function BrandShape({ shape }) {
  if (shape === "diamond") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2L18 10L10 18L2 10L10 2Z" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (shape === "hex") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2L17 6V14L10 18L3 14V6L10 2Z" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (shape === "rings") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="8" cy="10" r="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="13" cy="10" r="5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (shape === "bars") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="10" width="3" height="7" rx="1" fill="currentColor" />
        <rect x="8.5" y="6" width="3" height="11" rx="1" fill="currentColor" />
        <rect x="14" y="3" width="3" height="14" rx="1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="11" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="11" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function NexoraLanding() {
  const { t } = useTranslation();
  const [showcaseTab, setShowcaseTab] = useState("projects");
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [demoModal, setDemoModal] = useState(null);

  useEffect(() => {
    document.title = "NEXORA — Work Smarter. Build Faster. Grow Better. | Legacy IT Demo";
    return () => {
      document.title = "Legacy IT - Technology & Digital Solutions";
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const featuresList = t("nexoraDemo.features.items", {
    returnObjects: true,
    defaultValue: nexoraFeatures,
  });
  const stepsList = t("nexoraDemo.howItWorks.steps", {
    returnObjects: true,
    defaultValue: nexoraHowItWorks,
  });
  const solutionsList = t("nexoraDemo.solutions.items", {
    returnObjects: true,
    defaultValue: nexoraSolutions,
  });
  const plansTranslated = t("nexoraDemo.pricing.plans", {
    returnObjects: true,
    defaultValue: nexoraPricingPlans,
  });
  const comparisonRows = t("nexoraDemo.pricing.comparisonRows", {
    returnObjects: true,
    defaultValue: nexoraComparisonRows,
  });
  const testimonialsList = t("nexoraDemo.testimonials.items", {
    returnObjects: true,
    defaultValue: nexoraTestimonials,
  });
  const faqsList = t("nexoraDemo.faq.items", {
    returnObjects: true,
    defaultValue: nexoraFaqs,
  });

  return (
    <div className="nexora-root">
      <NexoraNavbar onOpenDemoModal={(mode) => setDemoModal(mode)} />

      <main className="flex-1">
        {/* ===================================================================
            B. HERO SECTION
            =================================================================== */}
        <section className="bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24">
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14 nexora-animate-in">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-4">
                {t("nexoraDemo.hero.tagline", "NEXORA — Work Smarter. Build Faster. Grow Better.")}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
                {t("nexoraDemo.hero.headline", "Everything Your Team Needs to Work Smarter.")}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto mb-8">
                {t(
                  "nexoraDemo.hero.subtext",
                  "Bring your team's workflow, collaboration, and productivity into one powerful platform. Simplify everyday work and focus on what matters most."
                )}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setDemoModal("trial")}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer shadow-sm"
                >
                  <span>{t("nexoraDemo.hero.primaryCta", "Start Free Trial")}</span>
                  <LuArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-features")}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-700 hover:text-slate-950 bg-white border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
                >
                  <span>{t("nexoraDemo.hero.secondaryCta", "Explore Features")}</span>
                </button>
              </div>
            </div>

            {/* Hero Dashboard Mockup */}
            <div className="max-w-5xl mx-auto">
              <NexoraHeroDashboard />
            </div>
          </div>
        </section>

        {/* ===================================================================
            C. TRUSTED BY SECTION (Illustrative Placeholder Brands)
            =================================================================== */}
        <section className="bg-white border-b border-slate-200/80 py-10 sm:py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 text-center">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-6">
              {t(
                "nexoraDemo.trustedBy.caption",
                "Illustrative Placeholder Partner Logos (Template Demonstration)"
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 text-slate-400">
              {nexoraTrustedBrands.map((brand) => (
                <div
                  key={brand.id}
                  className="inline-flex items-center gap-2 text-slate-500/80 hover:text-slate-800 transition-colors"
                >
                  <BrandShape shape={brand.shape} />
                  <span className="text-sm font-bold tracking-tight">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            D. FEATURES SECTION
            =================================================================== */}
        <section id="nexora-features" className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-2.5">
                {t("nexoraDemo.features.eyebrow", "Core Capabilities")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                {t("nexoraDemo.features.heading", "Everything You Need to Move Forward")}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t(
                  "nexoraDemo.features.subtext",
                  "Structured workflows, collaborative discussions, and operational reporting arranged in one focused workspace."
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(Array.isArray(featuresList) ? featuresList : nexoraFeatures).map((feat) => {
                const Icon = featureIcons[feat.id] || LuFolderKanban;
                return (
                  <div
                    key={feat.id}
                    className="nexora-card p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2.5">
                        {feat.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            E. PRODUCT SHOWCASE
            =================================================================== */}
        <section id="nexora-showcase" className="bg-white py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-2.5">
                {t("nexoraDemo.showcase.eyebrow", "Product Interface")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                {t("nexoraDemo.showcase.heading", "Built for Clarity Across Every View")}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t(
                  "nexoraDemo.showcase.subtext",
                  "Switch between sample workspace modules to inspect how NEXORA organizes projects, conversations, and analytics."
                )}
              </p>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              {[
                {
                  id: "projects",
                  label: t("nexoraDemo.showcase.tabs.projects", "Project Overview"),
                },
                {
                  id: "workspace",
                  label: t("nexoraDemo.showcase.tabs.workspace", "Team Workspace"),
                },
                {
                  id: "analytics",
                  label: t("nexoraDemo.showcase.tabs.analytics", "Analytics Dashboard"),
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                    showcaseTab === tab.id
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
              <NexoraProductShowcasePanel activeTab={showcaseTab} />
            </div>
          </div>
        </section>

        {/* ===================================================================
            F. HOW IT WORKS
            =================================================================== */}
        <section id="nexora-how-it-works" className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-2.5">
                {t("nexoraDemo.howItWorks.eyebrow", "How It Works")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                {t("nexoraDemo.howItWorks.heading", "Up and Running in Three Steps")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
              {(Array.isArray(stepsList) ? stepsList : nexoraHowItWorks).map((item) => (
                <div key={item.step} className="nexora-card p-7 relative">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white text-sm font-bold mb-5">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            G. SOLUTIONS / USE CASES
            =================================================================== */}
        <section id="nexora-solutions" className="bg-white py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-2.5">
                {t("nexoraDemo.solutions.eyebrow", "Solutions by Team Type")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                {t("nexoraDemo.solutions.heading", "Structured for Teams at Every Stage")}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(Array.isArray(solutionsList) ? solutionsList : nexoraSolutions).map((sol) => {
                const Icon = solutionIcons[sol.id] || LuRocket;
                return (
                  <div key={sol.id} className="nexora-card p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                          {sol.tag}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {sol.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {sol.description}
                      </p>
                    </div>
                    <ul className="space-y-2 pt-4 border-t border-slate-100 text-xs text-slate-700">
                      {sol.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <LuCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            H. PRICING SECTION (Sample Demonstration Pricing)
            =================================================================== */}
        <section id="nexora-pricing" className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-2.5">
                {t("nexoraDemo.pricing.eyebrow", "Sample Pricing")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                {t("nexoraDemo.pricing.heading", "Transparent Plans for Every Team")}
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                {t(
                  "nexoraDemo.pricing.subtext",
                  "Demonstration pricing below illustrates a typical SaaS tier structure and billing toggle. No commercial subscriptions are sold here."
                )}
              </p>

              {/* Monthly / Yearly Billing Toggle */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    billingCycle === "monthly"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t("nexoraDemo.pricing.monthly", "Monthly")}
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle("yearly")}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    billingCycle === "yearly"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>{t("nexoraDemo.pricing.yearly", "Yearly")}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      billingCycle === "yearly"
                        ? "bg-white/20 text-white"
                        : "bg-indigo-50 text-indigo-600"
                    }`}
                  >
                    {t("nexoraDemo.pricing.save20", "Save 20%")}
                  </span>
                </button>
              </div>
            </div>

            {/* 3 Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-14">
              {nexoraPricingPlans.map((basePlan, idx) => {
                const translated =
                  (Array.isArray(plansTranslated) && plansTranslated[idx]) || basePlan;
                const price =
                  billingCycle === "yearly" ? basePlan.yearlyPrice : basePlan.monthlyPrice;
                return (
                  <div
                    key={basePlan.id}
                    className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between bg-white transition-all ${
                      basePlan.highlighted
                        ? "border-2 border-indigo-600 shadow-[0_20px_50px_rgba(79,70,229,0.12)] relative"
                        : "border border-slate-200 shadow-xs"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h3 className="text-xl font-bold text-slate-900">
                          {translated.name || basePlan.name}
                        </h3>
                        {(translated.badge || basePlan.badge) && (
                          <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold">
                            {translated.badge || basePlan.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 mb-6">
                        {translated.description || basePlan.description}
                      </p>

                      <div className="flex items-baseline gap-1.5 pb-6 mb-6 border-b border-slate-100">
                        <span className="text-4xl font-extrabold text-slate-900">
                          {price === 0 ? t("nexoraDemo.pricing.free", "Free") : `$${price}`}
                        </span>
                        {price > 0 && (
                          <span className="text-sm text-slate-500">
                            {t("nexoraDemo.pricing.perMonth", "/month")}{" "}
                            {billingCycle === "yearly"
                              ? t("nexoraDemo.pricing.billedYearly", "(billed yearly)")
                              : ""}
                          </span>
                        )}
                      </div>

                      <ul className="space-y-3 text-sm text-slate-700 mb-8">
                        {(translated.features || basePlan.features).map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <LuCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDemoModal("trial")}
                      className={`w-full py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        basePlan.highlighted
                          ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                          : "bg-slate-900 hover:bg-slate-800 text-white"
                      }`}
                    >
                      {translated.ctaLabel || basePlan.ctaLabel}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Feature Comparison Table */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">
                  {t("nexoraDemo.pricing.comparisonTitle", "Sample Feature Comparison")}
                </h3>
                <span className="text-xs text-slate-500">
                  {t("nexoraDemo.pricing.comparisonBadge", "Template Reference")}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-3.5 px-6 font-semibold">
                        {t("nexoraDemo.pricing.colCapability", "Capability")}
                      </th>
                      <th className="py-3.5 px-6 font-semibold">Starter</th>
                      <th className="py-3.5 px-6 font-semibold text-indigo-600">
                        Professional
                      </th>
                      <th className="py-3.5 px-6 font-semibold">Business</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {(Array.isArray(comparisonRows)
                      ? comparisonRows
                      : nexoraComparisonRows
                    ).map((row) => (
                      <tr key={row.feature}>
                        <td className="py-3.5 px-6 font-medium text-slate-900">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-6">{row.starter}</td>
                        <td className="py-3.5 px-6 font-medium text-indigo-700">
                          {row.professional}
                        </td>
                        <td className="py-3.5 px-6">{row.business}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            I. TESTIMONIALS (Clearly Fictional Placeholder Content)
            =================================================================== */}
        <section className="bg-white py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-2.5">
                {t(
                  "nexoraDemo.testimonials.eyebrow",
                  "Customer Stories Layout (Sample Placeholder)"
                )}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
                {t(
                  "nexoraDemo.testimonials.heading",
                  "How SaaS Templates Present Social Proof"
                )}
              </h2>
              <p className="text-xs text-slate-500">
                {t(
                  "nexoraDemo.testimonials.subtext",
                  "Illustrative fictional personas and placeholder quotes included to demonstrate layout structure only."
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(Array.isArray(testimonialsList)
                ? testimonialsList
                : nexoraTestimonials
              ).map((item) => (
                <div key={item.id} className="nexora-card p-6 sm:p-7 flex flex-col justify-between">
                  <p className="text-sm text-slate-700 leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{item.author}</p>
                      <p className="text-[11px] text-slate-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            J. FAQ SECTION
            =================================================================== */}
        <section id="nexora-faq" className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-3xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 mb-2.5">
                {t("nexoraDemo.faq.eyebrow", "Frequently Asked Questions")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                {t("nexoraDemo.faq.heading", "Common Questions About NEXORA")}
              </h2>
            </div>

            <div className="space-y-3">
              {(Array.isArray(faqsList) ? faqsList : nexoraFaqs).map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {faq.question}
                      </span>
                      <LuChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-indigo-600" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            K. FINAL CTA SECTION
            =================================================================== */}
        <section className="bg-white py-20 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-14 text-center relative overflow-hidden">
              <div className="max-w-2xl mx-auto relative z-10">
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                  {t(
                    "nexoraDemo.cta.heading",
                    "Ready to Transform the Way Your Team Works?"
                  )}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-lg mx-auto">
                  {t(
                    "nexoraDemo.cta.subtext",
                    "Explore how Legacy IT designs and engineers clean, conversion-focused SaaS landing pages for modern software products."
                  )}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setDemoModal("trial")}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors cursor-pointer"
                  >
                    <span>
                      {t("nexoraDemo.cta.primaryBtn", "Start Your Free Trial")}
                    </span>
                    <LuArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-medium text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors"
                  >
                    {t(
                      "nexoraDemo.cta.secondaryBtn",
                      "Build a SaaS Site With Legacy IT"
                    )}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <NexoraFooter onOpenDemoModal={(mode) => setDemoModal(mode)} />

      {/* Demo Action Modal (No real credentials or payments collected) */}
      {demoModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDemoModal(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl nexora-animate-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <LuInfo className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                    {t("nexoraDemo.modal.eyebrow", "Template Demonstration")}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    {demoModal === "login"
                      ? t("nexoraDemo.modal.loginTitle", "NEXORA Login Preview")
                      : demoModal === "trial"
                      ? t("nexoraDemo.modal.trialTitle", "NEXORA Free Trial Preview")
                      : t("nexoraDemo.modal.placeholderTitle", "Demonstration Placeholder")}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDemoModal(null)}
                aria-label="Close modal"
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <LuX className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {demoModal === "login"
                ? t(
                    "nexoraDemo.modal.loginBody",
                    "This is a frontend SaaS template built by Legacy IT. No real user authentication or credentials are collected here."
                  )
                : demoModal === "trial"
                ? t(
                    "nexoraDemo.modal.trialBody",
                    "This button demonstrates the trial onboarding CTA in the NEXORA SaaS template. No account signup or payment is processed."
                  )
                : t(
                    "nexoraDemo.modal.placeholderBody",
                    "This footer link is a non-navigating placeholder inside the NEXORA SaaS template demonstration."
                  )}
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setDemoModal(null)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                {t("nexoraDemo.modal.continueBtn", "Continue Exploring Demo")}
              </button>
              <Link
                to="/portfolio"
                onClick={() => setDemoModal(null)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 text-center text-xs sm:text-sm font-medium"
              >
                {t("nexoraDemo.modal.backPortfolio", "Back to Portfolio")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
