import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import useScrollAnimation from "../hooks/useScrollAnimation";
import {
  ModoraShowcaseMockup,
  NexoraShowcaseMockup,
  BrewBloomShowcaseMockup,
  FormeStudioShowcaseMockup,
  ElevateShowcaseMockup,
} from "../components/portfolio/PortfolioMockups";
import {
  LuArrowDown,
  LuArrowRight,
  LuCheck,
  LuExternalLink,
} from "react-icons/lu";

export default function Portfolio() {
  const { t } = useTranslation();

  const { ref: heroRef, inView: heroInView } = useScrollAnimation(0.08);
  const { ref: featuredRef, inView: featuredInView } = useScrollAnimation(0.06);
  const { ref: saasRef, inView: saasInView } = useScrollAnimation(0.06);
  const { ref: cafeRef, inView: cafeInView } = useScrollAnimation(0.06);
  const { ref: agencyRef, inView: agencyInView } = useScrollAnimation(0.06);
  const { ref: coachRef, inView: coachInView } = useScrollAnimation(0.06);
  const { ref: ctaRef, inView: ctaInView } = useScrollAnimation(0.1);

  useEffect(() => {
    const title = t("portfolioPage.seoTitle", "Portfolio");
    document.title = `${title} | Legacy IT`;
    return () => {
      document.title = "Legacy IT - Technology & Digital Solutions";
    };
  }, [t]);

  const featuredServices = t("portfolioPage.featured.services", {
    returnObjects: true,
    defaultValue: [
      "Website Design",
      "Frontend Development",
      "Responsive Design",
      "E-commerce UI/UX",
    ],
  });

  const saasServices = t("portfolioPage.saasFeatured.services", {
    returnObjects: true,
    defaultValue: [
      "Website Design",
      "SaaS UI/UX",
      "Frontend Development",
      "Responsive Design",
    ],
  });

  const cafeServices = t("portfolioPage.cafeFeatured.services", {
    returnObjects: true,
    defaultValue: [
      "Editorial Web Design",
      "Editorial Motion Design",
      "Interactive Digital Menu",
      "Responsive Concept Build",
    ],
  });

  const agencyServices = t("portfolioPage.agencyFeatured.services", {
    returnObjects: true,
    defaultValue: [
      "Art Direction & UI",
      "Expressive Typography",
      "Interactive Motion & Cursor",
      "Responsive Studio Concept",
    ],
  });

  const coachServices = t("portfolioPage.coachFeatured.services", {
    returnObjects: true,
    defaultValue: [
      "Editorial Brand Design",
      "Coaching Program Flows",
      "Discovery Call Booking UI",
      "Responsive Concept Build",
    ],
  });

  return (
    <div className="w-full bg-[#070913] text-white overflow-hidden min-h-screen">
      <Header />

      {/* =====================================================================
          SECTION 1: PORTFOLIO HERO SECTION
          ===================================================================== */}
      <section className="relative w-full min-h-[70vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-12 py-24 sm:py-28 overflow-hidden bg-[#070913]">
        {/* Precision Background Grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 45%, black 20%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 45%, black 20%, transparent 80%)",
          }}
        />

        {/* Subtle Abstract Digital Vectors */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
          viewBox="0 0 1200 600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="600"
            cy="300"
            r="240"
            stroke="rgba(56,189,248,0.22)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle
            cx="600"
            cy="300"
            r="360"
            stroke="rgba(59,130,246,0.12)"
            strokeWidth="1"
          />
          <line
            x1="140"
            y1="120"
            x2="420"
            y2="240"
            stroke="rgba(56,189,248,0.18)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <line
            x1="1060"
            y1="460"
            x2="780"
            y2="340"
            stroke="rgba(59,130,246,0.18)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="420" cy="240" r="3" fill="#38bdf8" />
          <circle cx="780" cy="340" r="3" fill="#60a5fa" />
        </svg>

        {/* Ambient Cyan / Electric-Blue Radial Glow */}
        <div
          className="absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[420px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, transparent 70%)",
            filter: "blur(110px)",
          }}
        />

        <div
          ref={heroRef}
          className={`relative z-10 max-w-4xl mx-auto flex flex-col items-center anim-hidden anim-fade-up ${heroInView ? "anim-visible" : ""
            }`}
        >
          {/* TODO: Replace with verified client project summary once client case studies are published */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.035em] leading-[1.08] mb-6">
            <span className="bg-gradient-to-b from-white via-slate-100 to-slate-300/90 bg-clip-text text-transparent">
              {t(
                "portfolioPage.hero.headline",
                "Websites, Storefronts, and Digital Products."
              )}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300/85 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
            {t(
              "portfolioPage.hero.description",
              "Explore interactive demonstrations of the websites, online stores, and applications Legacy IT builds for businesses."
            )}
          </p>

          <button
            type="button"
            onClick={() => {
              document
                .getElementById("featured-project")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            <span className="font-bold tracking-tight">
              {t("portfolioPage.hero.cta", "Explore Our Work")}
            </span>
            <LuArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: FEATURED PROJECT — MODERN E-COMMERCE STORE (MODORA)
          ===================================================================== */}
      <section
        id="featured-project"
        className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-12 border-t border-white/[0.06] bg-[#070913]"
      >
        <div
          ref={featuredRef}
          className={`max-w-7xl mx-auto anim-hidden anim-fade-up ${featuredInView ? "anim-visible" : ""
            }`}
        >
          <div className="rounded-3xl border border-white/10 bg-[#0b1020]/85 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.55)] relative overflow-hidden">
            {/* Subtle top cyan accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Project Metadata & CTAs */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-cyan-400 mb-2">
                    {t(
                      "portfolioPage.featured.category",
                      "E-commerce Website"
                    )}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                    {t(
                      "portfolioPage.featured.title",
                      "MODORA – E-commerce Store"
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {t(
                      "portfolioPage.featured.description",
                      "A modern online shopping experience designed to make product discovery, browsing, and purchasing simple and enjoyable."
                    )}
                  </p>
                </div>

                {/* Services Provided */}
                <div className="pt-2 border-t border-white/[0.08]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3.5">
                    {t("portfolioPage.featured.servicesLabel", "Services Provided")}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {Array.isArray(featuredServices) &&
                      featuredServices.map((srv, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/[0.03] border border-white/[0.07] rounded-lg px-3 py-2"
                        >
                          <span className="w-4 h-4 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                            <LuCheck className="w-2.5 h-2.5 stroke-[2.5]" />
                          </span>
                          <span>{srv}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Primary Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    to="/portfolio/ecommerce-demo"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-[1.02] transition-all duration-300"
                  >
                    <span>
                      {t("portfolioPage.featured.livePreview", "Live Preview")}
                    </span>
                    <LuExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Desktop + Mobile Mockup Showcase */}
              <div className="lg:col-span-7">
                <ModoraShowcaseMockup />
              </div>
            </div>
          </div>

          {/* =================================================================
              FEATURED PROJECT 2 — NEXORA SAAS STARTUP WEBSITE
              ================================================================= */}
          <div
            ref={saasRef}
            className={`mt-10 sm:mt-14 rounded-3xl border border-white/10 bg-[#0b1020]/85 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.55)] relative overflow-hidden anim-hidden anim-fade-up ${saasInView ? "anim-visible" : ""
              }`}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Project Metadata & CTAs */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-cyan-400 mb-2">
                    {t(
                      "portfolioPage.saasFeatured.category",
                      "SaaS Website / Startup Landing Page"
                    )}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                    {t(
                      "portfolioPage.saasFeatured.title",
                      "NEXORA – SaaS Startup Website"
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {t(
                      "portfolioPage.saasFeatured.description",
                      "A modern SaaS marketing website designed to present a software product, explain its features, communicate its value, and convert visitors into potential customers."
                    )}
                  </p>
                </div>

                {/* Services Provided */}
                <div className="pt-2 border-t border-white/[0.08]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3.5">
                    {t("portfolioPage.featured.servicesLabel", "Services Provided")}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {Array.isArray(saasServices) &&
                      saasServices.map((srv, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/[0.03] border border-white/[0.07] rounded-lg px-3 py-2"
                        >
                          <span className="w-4 h-4 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                            <LuCheck className="w-2.5 h-2.5 stroke-[2.5]" />
                          </span>
                          <span>{srv}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Primary Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    to="/portfolio/saas-demo"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-[1.02] transition-all duration-300"
                  >
                    <span>
                      {t("portfolioPage.featured.livePreview", "Live Preview")}
                    </span>
                    <LuExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Desktop + Mobile Mockup Showcase */}
              <div className="lg:col-span-7">
                <NexoraShowcaseMockup />
              </div>
            </div>
          </div>

          {/* =================================================================
              FEATURED PROJECT 3 — BREW & BLOOM CAFÉ WEBSITE (CONCEPT)
              ================================================================= */}
          <div
            ref={cafeRef}
            className={`mt-10 sm:mt-14 rounded-3xl border border-white/10 bg-[#0b1020]/85 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.55)] relative overflow-hidden anim-hidden anim-fade-up ${cafeInView ? "anim-visible" : ""
              }`}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Project Metadata & Live Preview CTA */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-cyan-400 mb-2">
                    {t(
                      "portfolioPage.cafeFeatured.category",
                      "Restaurant / Café Website · Fictional Concept"
                    )}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                    {t(
                      "portfolioPage.cafeFeatured.title",
                      "BREW & BLOOM – Café Website"
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {t(
                      "portfolioPage.cafeFeatured.description",
                      "A fictional café concept combining editorial design, warm food photography, fluid scroll choreography, and an interactive digital menu experience."
                    )}
                  </p>
                </div>

                {/* Services Demonstrated */}
                <div className="pt-2 border-t border-white/[0.08]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3.5">
                    {t("portfolioPage.featured.servicesLabel", "Services Provided")}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {Array.isArray(cafeServices) &&
                      cafeServices.map((srv, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/[0.03] border border-white/[0.07] rounded-lg px-3 py-2"
                        >
                          <span className="w-4 h-4 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                            <LuCheck className="w-2.5 h-2.5 stroke-[2.5]" />
                          </span>
                          <span>{srv}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Live Preview CTA */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    to="/portfolio/cafe-demo"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-[1.02] transition-all duration-300"
                  >
                    <span>
                      {t("portfolioPage.featured.livePreview", "Live Preview")}
                    </span>
                    <LuExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Desktop + Mobile Mockup Showcase */}
              <div className="lg:col-span-7">
                <BrewBloomShowcaseMockup />
              </div>
            </div>
          </div>

          {/* =================================================================
              FEATURED PROJECT 4 — FORME STUDIO CREATIVE AGENCY (CONCEPT)
              ================================================================= */}
          <div
            ref={agencyRef}
            className={`mt-10 sm:mt-14 rounded-3xl border border-white/10 bg-[#0b1020]/85 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.55)] relative overflow-hidden anim-hidden anim-fade-up ${
              agencyInView ? "anim-visible" : ""
            }`}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-400/40 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Project Metadata & Live Preview CTA */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-cyan-400 mb-2">
                    {t(
                      "portfolioPage.agencyFeatured.category",
                      "Creative Agency / Portfolio Website · Fictional Concept"
                    )}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                    {t(
                      "portfolioPage.agencyFeatured.title",
                      "FORME STUDIO – Creative Agency Portfolio"
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {t(
                      "portfolioPage.agencyFeatured.description",
                      "An experimental digital studio website concept showcasing creative direction, branding, web design, and digital experiences through bold typography, immersive visuals, and sophisticated motion design."
                    )}
                  </p>
                </div>

                {/* Services Demonstrated */}
                <div className="pt-2 border-t border-white/[0.08]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3.5">
                    {t("portfolioPage.featured.servicesLabel", "Services Provided")}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {Array.isArray(agencyServices) &&
                      agencyServices.map((srv, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/[0.03] border border-white/[0.07] rounded-lg px-3 py-2"
                        >
                          <span className="w-4 h-4 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                            <LuCheck className="w-2.5 h-2.5 stroke-[2.5]" />
                          </span>
                          <span>{srv}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Live Preview CTA */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    to="/portfolio/agency-demo"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-[1.02] transition-all duration-300"
                  >
                    <span>
                      {t("portfolioPage.featured.livePreview", "Live Preview")}
                    </span>
                    <LuExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Desktop + Mobile Mockup Showcase */}
              <div className="lg:col-span-7">
                <FormeStudioShowcaseMockup />
              </div>
            </div>
          </div>

          {/* =================================================================
              FEATURED PROJECT 5 — ELEVATE PERSONAL BRAND & COACHING (CONCEPT)
              ================================================================= */}
          <div
            ref={coachRef}
            className={`mt-10 sm:mt-14 rounded-3xl border border-white/10 bg-[#0b1020]/85 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.55)] relative overflow-hidden anim-hidden anim-fade-up ${
              coachInView ? "anim-visible" : ""
            }`}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Project Metadata & Live Preview CTA */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-cyan-400 mb-2">
                    {t(
                      "portfolioPage.coachFeatured.category",
                      "Personal Brand / Coaching Website · Fictional Concept"
                    )}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                    {t(
                      "portfolioPage.coachFeatured.title",
                      "ELEVATE – Personal Brand & Coaching Platform"
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {t(
                      "portfolioPage.coachFeatured.description",
                      "A serene editorial coaching website concept combining warm portraiture, bespoke serif typography, structured program details, and an interactive discovery call booking flow."
                    )}
                  </p>
                </div>

                {/* Services Demonstrated */}
                <div className="pt-2 border-t border-white/[0.08]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3.5">
                    {t("portfolioPage.featured.servicesLabel", "Services Provided")}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {Array.isArray(coachServices) &&
                      coachServices.map((srv, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/[0.03] border border-white/[0.07] rounded-lg px-3 py-2"
                        >
                          <span className="w-4 h-4 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                            <LuCheck className="w-2.5 h-2.5 stroke-[2.5]" />
                          </span>
                          <span>{srv}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Live Preview CTA */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    to="/portfolio/coach-demo"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-[1.02] transition-all duration-300"
                  >
                    <span>
                      {t("portfolioPage.featured.livePreview", "Live Preview")}
                    </span>
                    <LuExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Desktop + Mobile Mockup Showcase */}
              <div className="lg:col-span-7">
                <ElevateShowcaseMockup />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: FINAL CTA
          ===================================================================== */}
      <section className="relative w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#070913] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <div
            ref={ctaRef}
            className={`relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#0e1428]/90 to-[#070913]/95 backdrop-blur-xl p-8 sm:p-12 lg:p-14 text-center overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)] anim-hidden anim-fade-up ${ctaInView ? "anim-visible" : ""
              }`}
          >
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[550px] h-[280px] bg-gradient-to-b from-cyan-500/20 via-sky-400/10 to-transparent blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                {t(
                  "portfolioPage.cta.headline",
                  "Have an Idea Worth Building?"
                )}
              </h2>

              <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed mb-8 max-w-lg">
                {t(
                  "portfolioPage.cta.description",
                  "Let's create something meaningful for your business. Tell us about your project and we'll help bring it to life."
                )}
              </p>

              <Link
                to="/contact"
                className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <span className="relative z-10 font-bold tracking-tight">
                  {t("portfolioPage.cta.button", "Start Your Project")}
                </span>
                <LuArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
