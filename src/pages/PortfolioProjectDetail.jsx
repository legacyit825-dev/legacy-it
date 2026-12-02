import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { portfolioProjects } from "../data/portfolioProjects";
import {
  ModoraShowcaseMockup,
  NexoraShowcaseMockup,
  ProjectDevicePreview,
} from "../components/portfolio/PortfolioMockups";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCheck,
  LuCode,
  LuExternalLink,
  LuMonitor,
  LuSmartphone,
  LuSparkles,
  LuTarget,
} from "react-icons/lu";

export default function PortfolioProjectDetail() {
  const { projectId } = useParams();
  const { t } = useTranslation();

  const project = portfolioProjects.find((p) => p.id === projectId);

  useEffect(() => {
    if (project) {
      const title = t(`portfolioPage.projects.${project.id}.title`);
      document.title = `${title} | Legacy IT`;
    } else {
      document.title = "Project Not Found | Legacy IT";
    }
    return () => {
      document.title = "Legacy IT - Technology & Digital Solutions";
    };
  }, [project, t]);

  if (!project) {
    return (
      <div className="w-full bg-[#070913] text-white min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-28 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {t("portfolioPage.detail.notFoundTitle", "Project Not Found")}
          </h1>
          <p className="text-slate-400 max-w-md mb-8">
            {t(
              "portfolioPage.detail.notFoundDesc",
              "The portfolio demonstration you requested could not be found."
            )}
          </p>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <LuArrowLeft className="w-4 h-4" />
            <span>
              {t("portfolioPage.detail.backToPortfolio", "Back to Portfolio")}
            </span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const title = t(`portfolioPage.projects.${project.id}.title`);
  const category = t(`portfolioPage.projects.${project.id}.category`);
  const badge = t(`portfolioPage.projects.${project.id}.badge`);
  const shortDesc = t(`portfolioPage.projects.${project.id}.shortDesc`);
  const overview = t(`portfolioPage.projects.${project.id}.overview`);

  const objectives = t(`portfolioPage.projects.${project.id}.objectives`, {
    returnObjects: true,
    defaultValue: [],
  });
  const services = t(`portfolioPage.projects.${project.id}.services`, {
    returnObjects: true,
    defaultValue: [],
  });
  const highlights = t(`portfolioPage.projects.${project.id}.highlights`, {
    returnObjects: true,
    defaultValue: [],
  });
  const technologies = project.hasTechStack
    ? t(`portfolioPage.projects.${project.id}.technologies`, {
        returnObjects: true,
        defaultValue: [],
      })
    : [];

  return (
    <div className="w-full bg-[#070913] text-white min-h-screen overflow-hidden">
      <Header />

      {/* Hero Header */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-6 lg:px-12 border-b border-white/[0.06]">
        <div
          className="absolute -top-24 left-1/3 w-[480px] h-[360px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)",
            filter: "blur(110px)",
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors mb-8"
          >
            <LuArrowLeft className="w-4 h-4" />
            <span>
              {t("portfolioPage.detail.backToPortfolio", "Back to Portfolio")}
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-400">
              {category}
            </span>
            <span className="text-slate-600">/</span>
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-slate-400">
              {badge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-5 max-w-4xl">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-3xl mb-8">
            {shortDesc}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {project.liveDemoPath && (
              <Link
                to={project.liveDemoPath}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 transition-all"
              >
                <span>
                  {t("portfolioPage.detail.livePreview", "Live Preview")}
                </span>
                <LuExternalLink className="w-4 h-4" />
              </Link>
            )}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-500/40 transition-all"
            >
              <span>
                {t(
                  "portfolioPage.detail.startSimilar",
                  "Start a Similar Project"
                )}
              </span>
              <LuArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Desktop & Mobile Previews */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {t(
                "portfolioPage.detail.previewTitle",
                "Desktop & Mobile Previews"
              )}
            </h2>
          </div>

          {project.previewType === "modora" ? (
            <ModoraShowcaseMockup />
          ) : project.previewType === "nexora" ? (
            <NexoraShowcaseMockup />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Desktop Mockup Frame */}
              <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-[#0b1020] overflow-hidden flex flex-col">
                <div className="px-4 py-2.5 bg-[#080c18] border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                    <LuMonitor className="w-3.5 h-3.5 text-cyan-400" />
                    {t("portfolioPage.detail.desktopPreview", "Desktop Preview")}
                  </span>
                </div>
                <div className="flex-1 min-h-[280px]">
                  <ProjectDevicePreview
                    previewType={project.previewType}
                    variant="detail"
                  />
                </div>
              </div>

              {/* Mobile Mockup Frame */}
              <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#0b1020] p-5 flex flex-col items-center justify-center">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mb-4">
                  <LuSmartphone className="w-3.5 h-3.5 text-cyan-400" />
                  {t("portfolioPage.detail.mobilePreview", "Mobile Preview")}
                </div>
                <div className="w-56 rounded-[24px] border-[3px] border-slate-700 bg-[#070a14] p-2 shadow-2xl">
                  <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-2" />
                  <div className="rounded-[16px] overflow-hidden h-56">
                    <ProjectDevicePreview
                      previewType={project.previewType}
                      variant="detail"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Structured Case-Study Breakdown */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Overview + Objectives + Highlights */}
          <div className="lg:col-span-8 space-y-10">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c1020]/70 p-7 sm:p-8">
              <h2 className="text-xl font-bold text-white mb-4">
                {t("portfolioPage.detail.overviewTitle", "Project Overview")}
              </h2>
              <p className="text-slate-300/90 leading-relaxed text-sm sm:text-base">
                {overview}
              </p>
            </div>

            {Array.isArray(objectives) && objectives.length > 0 && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0c1020]/70 p-7 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <LuTarget className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-xl font-bold text-white">
                    {t(
                      "portfolioPage.detail.objectivesTitle",
                      "Project Objectives"
                    )}
                  </h2>
                </div>
                <ul className="space-y-3">
                  {objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-300"
                    >
                      <span className="w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center shrink-0 mt-0.5 text-cyan-400">
                        <LuCheck className="w-3 h-3" />
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(highlights) && highlights.length > 0 && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0c1020]/70 p-7 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <LuSparkles className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-xl font-bold text-white">
                    {t(
                      "portfolioPage.detail.highlightsTitle",
                      "Design Highlights"
                    )}
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-sm text-slate-300 leading-relaxed"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Services + Technology Used (where applicable) */}
          <div className="lg:col-span-4 space-y-6">
            {Array.isArray(services) && services.length > 0 && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0c1020]/70 p-6 sm:p-7">
                <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-4">
                  {t(
                    "portfolioPage.detail.servicesTitle",
                    "Services Provided"
                  )}
                </h3>
                <ul className="space-y-2.5">
                  {services.map((srv, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-slate-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.hasTechStack &&
              Array.isArray(technologies) &&
              technologies.length > 0 && (
                <div className="rounded-2xl border border-white/[0.08] bg-[#0c1020]/70 p-6 sm:p-7">
                  <div className="flex items-center gap-2 mb-4">
                    <LuCode className="w-4 h-4 text-cyan-400" />
                    <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-400">
                      {t("portfolioPage.detail.techTitle", "Technology Used")}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/10 text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            {/* Sidebar CTA Card */}
            <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-b from-cyan-950/30 to-[#0c1020] p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white mb-2">
                {t(
                  "portfolioPage.cta.headline",
                  "Have an Idea Worth Building?"
                )}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                {t(
                  "portfolioPage.cta.description",
                  "Let's create something meaningful for your business. Tell us about your project and we'll help bring it to life."
                )}
              </p>
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
              >
                <span>
                  {t("portfolioPage.cta.button", "Start Your Project")}
                </span>
                <LuArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
