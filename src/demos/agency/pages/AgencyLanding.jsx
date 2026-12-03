import React, { useLayoutEffect, useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowDown,
  LuArrowRight,
  LuArrowUpRight,
  LuCompass,
  LuCpu,
  LuLayers,
  LuPenTool,
  LuSparkles,
  LuZap,
} from "react-icons/lu";
import {
  agencyProcessSteps,
  agencyProjects,
  agencyServices,
} from "../data/agencyData";
import {
  AgencyHeroVisual,
  AgencyProjectVisual,
} from "../components/AgencyVisuals";
import {
  AGENCY_EASE,
  AGENCY_QUERIES,
  AGENCY_TIMING,
  gsap,
} from "../animations/agencyGsap";

const serviceIcons = {
  "brand-identity": LuCompass,
  "web-design-dev": LuCpu,
  "ui-ux": LuLayers,
  "creative-direction": LuPenTool,
  "digital-campaigns": LuZap,
  "motion-content": LuSparkles,
};

export default function AgencyLanding() {
  const { t } = useTranslation();
  const { openInquiry } = useOutletContext() || {};
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const rootRef = useRef(null);
  const heroVisualWrapRef = useRef(null);
  const magneticWorkBtnRef = useRef(null);
  const magneticCtaBtnRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    // Shared motion choreography when reduced-motion is NOT enabled
    mm.add(AGENCY_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        /* 1. HERO OPENING TIMELINE */
        const heroTl = gsap.timeline({ defaults: { ease: AGENCY_EASE.editorial } });

        heroTl
          .from(".ag-hero-meta", {
            y: 12,
            opacity: 0,
            duration: 0.55,
            clearProps: "transform,opacity",
          })
          .from(
            ".ag-hero-line",
            {
              yPercent: 112,
              opacity: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: AGENCY_EASE.cinematic,
              clearProps: "transform,opacity",
            },
            0.12
          )
          .from(
            ".ag-hero-sub",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.5
          )
          .from(
            ".ag-hero-cta",
            {
              y: 16,
              opacity: 0,
              duration: 0.52,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            0.65
          )
          .fromTo(
            heroVisualWrapRef.current,
            { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.6 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: AGENCY_TIMING.hero,
              ease: AGENCY_EASE.image,
              clearProps: "clipPath,opacity",
            },
            0.22
          );

        // Ambient kinetic studio orbit & subtle floating badges
        gsap.to(".ag-hero-orbit", {
          rotation: 360,
          duration: 38,
          repeat: -1,
          ease: "none",
        });

        gsap.to(".ag-hero-float", {
          y: -5,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        /* 2. SELECTED WORK SCROLL REVEALS */
        gsap.from(".ag-work-header > *", {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#ag-work",
            start: "top 80%",
            once: true,
          },
        });

        const workCards = gsap.utils.toArray(".ag-work-card");
        workCards.forEach((card) => {
          const media = card.querySelector(".ag-work-media");
          const meta = card.querySelectorAll(".ag-work-meta");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          });

          if (media) {
            tl.fromTo(
              media,
              { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.5 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.95,
                ease: AGENCY_EASE.image,
                clearProps: "clipPath,opacity",
              },
              0
            );
          }

          if (meta.length) {
            tl.from(
              meta,
              {
                y: 20,
                opacity: 0,
                duration: 0.65,
                stagger: 0.08,
                ease: AGENCY_EASE.editorial,
                clearProps: "transform,opacity",
              },
              0.18
            );
          }
        });

        /* 3. SERVICES SECTION */
        gsap.from(".ag-services-header > *", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#ag-services",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".ag-service-row", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".ag-services-list",
            start: "top 82%",
            once: true,
          },
        });

        /* 4. ABOUT PHILOSOPHY */
        gsap.from(".ag-about-line", {
          yPercent: 105,
          opacity: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: AGENCY_EASE.cinematic,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#ag-about",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".ag-about-col", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".ag-about-cols",
            start: "top 82%",
            once: true,
          },
        });

        /* 5. CREATIVE PROCESS TIMELINE */
        gsap.from(".ag-process-header > *", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#ag-process",
            start: "top 82%",
            once: true,
          },
        });

        const processTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".ag-process-grid",
            start: "top 82%",
            once: true,
          },
        });

        processTl
          .from(".ag-process-rule", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.9,
            ease: AGENCY_EASE.image,
            clearProps: "transform",
          })
          .from(
            ".ag-process-step",
            {
              y: 24,
              opacity: 0,
              duration: 0.6,
              stagger: 0.11,
              ease: AGENCY_EASE.editorial,
              clearProps: "transform,opacity",
            },
            0.12
          );

        /* 6. STUDIO HIGHLIGHTS */
        gsap.from(".ag-highlights-header > *", {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#ag-highlights",
            start: "top 82%",
            once: true,
          },
        });

        gsap.fromTo(
          ".ag-highlight-tile",
          { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: AGENCY_EASE.image,
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: ".ag-highlights-grid",
              start: "top 82%",
              once: true,
            },
          }
        );

        /* 7. CLOSING CTA */
        gsap.from(".ag-cta-item", {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#ag-cta",
            start: "top 80%",
            once: true,
          },
        });
      }, root);

      return () => ctx.revert();
    });

    // Desktop-only scroll typography scrub & selective magnetic CTA buttons
    mm.add(AGENCY_QUERIES.desktop, () => {
      const ctx = gsap.context(() => {
        gsap.to(".ag-scroll-ticker", {
          xPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: ".ag-scroll-ticker-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // Clean selective magnetic pull on primary hero & closing CTA buttons
        const attachMagnetic = (btn) => {
          if (!btn) return () => {};
          const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
          const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

          const onMove = (e) => {
            const rect = btn.getBoundingClientRect();
            const relX = (e.clientX - rect.left - rect.width / 2) * 0.22;
            const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
            xTo(relX);
            yTo(relY);
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          btn.addEventListener("mousemove", onMove);
          btn.addEventListener("mouseleave", onLeave);
          return () => {
            btn.removeEventListener("mousemove", onMove);
            btn.removeEventListener("mouseleave", onLeave);
          };
        };

        const detach1 = attachMagnetic(magneticWorkBtnRef.current);
        const detach2 = attachMagnetic(magneticCtaBtnRef.current);

        return () => {
          detach1();
          detach2();
        };
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeService = agencyServices[activeServiceIdx] || agencyServices[0];
  const ActiveServiceIcon = serviceIcons[activeService.id] || LuCompass;

  return (
    <div ref={rootRef} className="w-full overflow-hidden">
      {/* =====================================================================
          B. HERO SECTION (#111111 Near-Black + Electric Lime)
          ===================================================================== */}
      <section className="relative bg-[#111111] text-[#FFFFFF] agency-grain border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
          {/* Location & Concept Availability Bar */}
          <div className="ag-hero-meta flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#929292] pb-8 mb-8 border-b border-white/10">
            <span>
              {t(
                "agencyDemo.hero.locationNote",
                "Zurich · London · Remote · Fictional Studio Concept"
              )}
            </span>
            <span className="text-[#C6F35A]">
              {t(
                "agencyDemo.hero.availabilityNote",
                "Concept Demo Availability · Q4 / Q1 Showcase"
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Massive Editorial Headline */}
            <div className="lg:col-span-7 space-y-8">
              <h1 className="agency-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[0.95]">
                <span className="block overflow-hidden pb-1">
                  <span className="ag-hero-line block">
                    {t("agencyDemo.hero.line1", "WE TURN IDEAS")}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="ag-hero-line block text-[#F4F1EB]/75">
                    {t("agencyDemo.hero.line2", "INTO DIGITAL")}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="ag-hero-line block text-[#C6F35A]">
                    {t("agencyDemo.hero.line3", "EXPERIENCES.")}
                  </span>
                </span>
              </h1>

              <p className="ag-hero-sub text-base sm:text-lg text-[#B5B5B5] leading-relaxed max-w-xl">
                {t(
                  "agencyDemo.hero.subtext",
                  "We are an independent creative studio building distinctive brands, thoughtful websites, and digital experiences that make an impact."
                )}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  ref={magneticWorkBtnRef}
                  type="button"
                  onClick={() => scrollTo("ag-work")}
                  data-cursor="button"
                  className="ag-hero-cta group inline-flex items-center gap-2.5 bg-[#C6F35A] text-[#111111] hover:bg-[#d8fa82] px-7 py-4 text-xs uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer"
                >
                  <span>
                    {t("agencyDemo.hero.ctaWork", "View Selected Work")}
                  </span>
                  <LuArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={openInquiry}
                  data-cursor="button"
                  className="ag-hero-cta inline-flex items-center gap-2 border border-white/25 hover:border-[#C6F35A] text-[#F4F1EB] hover:text-[#C6F35A] px-7 py-4 text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                >
                  <span>{t("agencyDemo.hero.ctaTalk", "Let’s Talk")}</span>
                  <LuArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Animated Sculptural Visual */}
            <div ref={heroVisualWrapRef} className="lg:col-span-5">
              <AgencyHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          C. SELECTED WORK / FEATURED CONCEPTS (#F4F1EB Off-White Contrast)
          ===================================================================== */}
      <section
        id="ag-work"
        className="bg-[#F4F1EB] text-[#111111] py-20 sm:py-28 border-b border-[#111111]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="ag-work-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-14 border-b border-[#111111]/15">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#666666] mb-3">
                {t(
                  "agencyDemo.work.eyebrow",
                  "Selected Work · Fictional Concept Archive"
                )}
              </p>
              <h2 className="agency-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.98]">
                <span className="block">
                  {t("agencyDemo.work.headingLine1", "SELECTED WORK.")}
                </span>
                <span className="block text-[#555555]">
                  {t("agencyDemo.work.headingLine2", "DISTINCTIVE THINKING.")}
                </span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#555555] max-w-sm leading-relaxed">
              {t(
                "agencyDemo.work.disclaimer",
                "All five concept projects below are fictional studio explorations crafted to demonstrate art direction, branding, and web systems."
              )}
            </p>
          </div>

          {/* Asymmetric Editorial Project Archive */}
          <div className="space-y-16 sm:space-y-24">
            {/* 01 NOVA — Full-width featured showcase */}
            {agencyProjects[0] && (
              <Link
                to={`/portfolio/agency-demo/work/${agencyProjects[0].id}`}
                data-cursor="project"
                className="ag-work-card group block"
              >
                <div className="ag-work-media aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden border border-[#111111]/15">
                  <AgencyProjectVisual
                    project={agencyProjects[0]}
                    className="w-full h-full"
                  />
                </div>
                <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#111111]/15 pb-5">
                  <div className="ag-work-meta flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#666666]">
                      {agencyProjects[0].number}
                    </span>
                    <h3 className="agency-display text-3xl sm:text-4xl font-bold tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                      {agencyProjects[0].name}
                    </h3>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#666666]">
                      {agencyProjects[0].category}
                    </span>
                  </div>
                  <div className="ag-work-meta flex items-center justify-between sm:justify-end gap-6">
                    <p className="text-sm text-[#444444] max-w-sm">
                      {agencyProjects[0].shortDescription}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-[#111111] group-hover:bg-[#C6F35A] px-3 py-1.5 transition-colors shrink-0">
                      {t("agencyDemo.work.viewProject", "View Project")}{" "}
                      <LuArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* 02 ATELIER & 03 ORBIT — Asymmetric 7/5 Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {agencyProjects.slice(1, 3).map((proj, idx) => (
                <Link
                  key={proj.id}
                  to={`/portfolio/agency-demo/work/${proj.id}`}
                  data-cursor="project"
                  className={`ag-work-card group block ${
                    idx === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-16"
                  }`}
                >
                  <div
                    className={`ag-work-media overflow-hidden border border-[#111111]/15 ${
                      idx === 0 ? "aspect-[16/11]" : "aspect-[4/4]"
                    }`}
                  >
                    <AgencyProjectVisual project={proj} className="w-full h-full" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4 border-b border-[#111111]/15 pb-4">
                    <div className="ag-work-meta">
                      <div className="flex items-center gap-3 text-xs font-mono text-[#666666] mb-1">
                        <span>{proj.number}</span>
                        <span>·</span>
                        <span className="uppercase">{proj.category}</span>
                      </div>
                      <h3 className="agency-display text-2xl sm:text-3xl font-bold tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                        {proj.name}
                      </h3>
                      <p className="text-sm text-[#444444] mt-1.5 max-w-md">
                        {proj.shortDescription}
                      </p>
                    </div>
                    <span className="ag-work-meta w-9 h-9 border border-[#111111]/25 flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#C6F35A] transition-colors shrink-0 mt-1">
                      <LuArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* 04 VERVE — High-Voltage Two-Column Split */}
            {agencyProjects[3] && (
              <Link
                to={`/portfolio/agency-demo/work/${agencyProjects[3].id}`}
                data-cursor="project"
                className="ag-work-card group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-b border-[#111111]/15 py-10"
              >
                <div className="lg:col-span-5 space-y-4 ag-work-meta">
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#555555]">
                    <span>{agencyProjects[3].number}</span>
                    <span>//</span>
                    <span>{agencyProjects[3].category}</span>
                  </div>
                  <h3 className="agency-display text-4xl sm:text-5xl font-bold tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                    {agencyProjects[3].name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#444444] leading-relaxed max-w-sm">
                    {agencyProjects[3].shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-2 bg-[#111111] text-[#C6F35A] px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-bold group-hover:bg-[#222222] transition-colors">
                    <span>{t("agencyDemo.work.viewProject", "View Project")}</span>
                    <LuArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <div className="lg:col-span-7 ag-work-media aspect-[16/10] overflow-hidden border border-[#111111]/15">
                  <AgencyProjectVisual
                    project={agencyProjects[3]}
                    className="w-full h-full"
                  />
                </div>
              </Link>
            )}

            {/* 05 MONO — Full Architectural Monograph Row */}
            {agencyProjects[4] && (
              <Link
                to={`/portfolio/agency-demo/work/${agencyProjects[4].id}`}
                data-cursor="project"
                className="ag-work-card group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-8 ag-work-media aspect-[16/9] overflow-hidden border border-[#111111]/15">
                  <AgencyProjectVisual
                    project={agencyProjects[4]}
                    className="w-full h-full"
                  />
                </div>
                <div className="lg:col-span-4 space-y-4 ag-work-meta">
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#555555]">
                    <span>{agencyProjects[4].number}</span>
                    <span>//</span>
                    <span>{agencyProjects[4].category}</span>
                  </div>
                  <h3 className="agency-display text-3xl sm:text-4xl font-bold tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                    {agencyProjects[4].name}
                  </h3>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    {agencyProjects[4].shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-[#111111] border-b border-[#111111] pb-1 group-hover:text-[#444444]">
                    {t("agencyDemo.work.viewProject", "View Project")}{" "}
                    <LuArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Scroll-Triggered Kinetic Display Ribbon */}
      <div className="ag-scroll-ticker-wrap bg-[#C6F35A] text-[#111111] py-4 overflow-hidden border-b border-[#111111]/15 select-none">
        <div className="ag-scroll-ticker whitespace-nowrap agency-display text-lg sm:text-2xl font-bold tracking-tight uppercase flex items-center gap-8">
          <span>FORME STUDIO CONCEPT ARCHIVE</span>
          <span>✦</span>
          <span>BRAND IDENTITY</span>
          <span>✦</span>
          <span>WEB EXPERIENCES</span>
          <span>✦</span>
          <span>BESPOKE MOTION SYSTEMS</span>
          <span>✦</span>
          <span>ART DIRECTION</span>
          <span>✦</span>
          <span>FORME STUDIO CONCEPT ARCHIVE</span>
        </div>
      </div>

      {/* =====================================================================
          D. SERVICES SECTION (Interactive List + Visual Study Panel)
          ===================================================================== */}
      <section
        id="ag-services"
        className="bg-[#111111] text-[#FFFFFF] py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="ag-services-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <h2 className="agency-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.98] whitespace-pre-line">
                {t("agencyDemo.services.heading", "WHAT WE BRING\nTO THE TABLE.")}
              </h2>
            </div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#929292]">
              {t(
                "agencyDemo.services.hoverHint",
                "Select or hover a discipline to inspect focus areas"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Interactive Editorial List */}
            <div className="ag-services-list lg:col-span-7 border-t border-white/15">
              {agencyServices.map((srv, idx) => {
                const isActive = activeServiceIdx === idx;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    data-cursor="button"
                    className={`ag-service-row w-full text-left py-6 border-b border-white/15 flex items-start justify-between gap-4 transition-all duration-200 cursor-pointer group ${
                      isActive ? "pl-3 border-b-[#C6F35A]" : "hover:pl-2"
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        className={`text-xs font-mono pt-1.5 transition-colors ${
                          isActive ? "text-[#C6F35A]" : "text-[#929292]"
                        }`}
                      >
                        {srv.number}
                      </span>
                      <div>
                        <h3
                          className={`agency-display text-xl sm:text-2xl font-bold transition-colors ${
                            isActive
                              ? "text-[#C6F35A]"
                              : "text-[#F4F1EB] group-hover:text-white"
                          }`}
                        >
                          {srv.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#929292] mt-1.5 max-w-lg leading-relaxed">
                          {srv.description}
                        </p>
                      </div>
                    </div>
                    <LuArrowUpRight
                      className={`w-5 h-5 shrink-0 mt-1 transition-all duration-200 ${
                        isActive
                          ? "text-[#C6F35A] translate-x-0.5 -translate-y-0.5"
                          : "text-white/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Discipline Preview Box */}
            <div className="lg:col-span-5 bg-[#181818] border border-white/15 p-7 sm:p-9 lg:sticky lg:top-28 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono text-[#C6F35A]">
                  DISCIPLINE // {activeService.number}
                </span>
                <div className="w-10 h-10 bg-[#C6F35A] text-[#111111] flex items-center justify-center">
                  <ActiveServiceIcon className="w-5 h-5" />
                </div>
              </div>

              <h3 className="agency-display text-2xl sm:text-3xl font-bold text-[#F4F1EB]">
                {activeService.title}
              </h3>

              <p className="text-sm text-[#B5B5B5] leading-relaxed">
                {activeService.description}
              </p>

              <div className="pt-4 border-t border-white/10">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#929292] mb-3">
                  Focus Deliverables
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeService.deliverables.map((d) => (
                    <span
                      key={d}
                      className="px-3 py-1 bg-[#111111] border border-white/15 text-xs font-mono text-[#F4F1EB]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          E. ABOUT THE STUDIO (#F4F1EB Off-White Contrast)
          ===================================================================== */}
      <section
        id="ag-about"
        className="bg-[#F4F1EB] text-[#111111] py-20 sm:py-28 border-b border-[#111111]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="agency-display text-4xl sm:text-6xl lg:text-[4.6rem] font-bold tracking-[-0.03em] leading-[0.96] mb-12">
            {String(
              t(
                "agencyDemo.about.heading",
                "GOOD DESIGN ISN’T\nDECORATION.\nIT’S DIRECTION."
              )
            )
              .split("\n")
              .map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <span className="ag-about-line block">{line}</span>
                </span>
              ))}
          </h2>

          <div className="ag-about-cols grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-[#111111]/15">
            <div className="ag-about-col lg:col-span-6">
              <p className="text-lg sm:text-xl text-[#111111] leading-relaxed font-medium max-w-xl">
                {t(
                  "agencyDemo.about.subtext",
                  "We combine strategy, creativity, and technology to build digital experiences that help ideas stand out and brands move forward."
                )}
              </p>
            </div>
            <div className="ag-about-col lg:col-span-3 space-y-2.5">
              <h3 className="agency-display text-sm uppercase tracking-wider font-bold">
                {t("agencyDemo.about.introTitle", "Independent Thinking")}
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                {t(
                  "agencyDemo.about.introBody",
                  "FORME STUDIO operates at the intersection of editorial typography, industrial minimalism, and interactive engineering."
                )}
              </p>
            </div>
            <div className="ag-about-col lg:col-span-3 space-y-2.5">
              <h3 className="agency-display text-sm uppercase tracking-wider font-bold">
                {t("agencyDemo.about.approachTitle", "Disciplined Craft")}
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                {t(
                  "agencyDemo.about.approachBody",
                  "Every concept begins with sharp positioning, reductive grid architecture, and motion choreography that clarifies meaning."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          F. CREATIVE PROCESS (#111111 Near-Black)
          ===================================================================== */}
      <section
        id="ag-process"
        className="bg-[#111111] text-[#FFFFFF] py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="ag-process-header max-w-2xl mb-14">
            <h2 className="agency-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.02] whitespace-pre-line">
              {t(
                "agencyDemo.process.heading",
                "FROM FIRST THOUGHT\nTO FINAL PIXEL."
              )}
            </h2>
          </div>

          <div className="ag-process-grid relative">
            <div className="ag-process-rule hidden md:block h-px bg-[#C6F35A]/60 mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {agencyProcessSteps.map((st) => (
                <div
                  key={st.step}
                  className="ag-process-step border-t md:border-t-0 border-white/15 pt-5 md:pt-0 space-y-3"
                >
                  <span className="inline-block font-mono text-xs px-2.5 py-1 bg-[#1D1D1D] border border-white/15 text-[#C6F35A]">
                    {st.step}
                  </span>
                  <h3 className="agency-display text-2xl font-bold text-[#F4F1EB]">
                    {st.title}
                  </h3>
                  <p className="text-sm text-[#929292] leading-relaxed">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          G. STUDIO HIGHLIGHTS / VISUAL SHOWCASE (#F4F1EB Off-White)
          ===================================================================== */}
      <section
        id="ag-highlights"
        className="bg-[#F4F1EB] text-[#111111] py-20 sm:py-28 border-b border-[#111111]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="ag-highlights-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="agency-display text-3xl sm:text-5xl font-bold tracking-tight">
                {t(
                  "agencyDemo.highlights.heading",
                  "SYSTEMS, TYPE & ART DIRECTION."
                )}
              </h2>
            </div>
            <p className="text-sm text-[#555555] max-w-md leading-relaxed">
              {t(
                "agencyDemo.highlights.subtext",
                "Fictional explorations spanning brand packaging, responsive interfaces, typographic grids, and monochrome architecture."
              )}
            </p>
          </div>

          <div className="ag-highlights-grid grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Tile 1: Color & Type Specimen */}
            <div className="ag-highlight-tile md:col-span-5 bg-[#111111] text-[#F4F1EB] p-7 sm:p-9 flex flex-col justify-between min-h-[280px]">
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#929292]">
                <span>Palette System</span>
                <span>4 Tokens</span>
              </div>
              <div className="my-6">
                <p className="agency-display text-5xl sm:text-6xl font-bold tracking-tighter">
                  Aa Bb
                </p>
                <p className="text-xs font-mono text-[#C6F35A] mt-2">
                  Space Grotesk Display · Inter Body
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { hex: "#111111", bg: "bg-[#111111] border border-white/25" },
                  { hex: "#F4F1EB", bg: "bg-[#F4F1EB]" },
                  { hex: "#C6F35A", bg: "bg-[#C6F35A]" },
                  { hex: "#929292", bg: "bg-[#929292]" },
                ].map((sw) => (
                  <div key={sw.hex} className="space-y-1">
                    <div className={`h-8 ${sw.bg}`} />
                    <span className="block text-[9px] font-mono text-[#929292]">
                      {sw.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tile 2: Mobile + Desktop Interface Composition */}
            <div className="ag-highlight-tile md:col-span-7 bg-[#FFFFFF] border border-[#111111]/15 p-6 sm:p-8 flex flex-col justify-between min-h-[280px]">
              <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-[0.18em] text-[#666666] mb-4">
                <span>Responsive System Preview</span>
                <span>Mobile + Desktop</span>
              </div>
              <AgencyProjectVisual
                project={agencyProjects[2]}
                className="flex-1 min-h-[200px]"
              />
            </div>

            {/* Tile 3: NOVA Tactile Packaging Study */}
            <div className="ag-highlight-tile md:col-span-7 aspect-[16/9] border border-[#111111]/15 overflow-hidden">
              <AgencyProjectVisual
                project={agencyProjects[0]}
                className="w-full h-full"
              />
            </div>

            {/* Tile 4: VERVE Campaign Poster */}
            <div className="ag-highlight-tile md:col-span-5 aspect-[16/11] md:aspect-auto border border-[#111111]/15 overflow-hidden">
              <AgencyProjectVisual
                project={agencyProjects[3]}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          H. CLOSING CTA SECTION (#111111 Near-Black)
          ===================================================================== */}
      <section
        id="ag-cta"
        className="bg-[#111111] text-[#FFFFFF] py-24 sm:py-32 agency-grain"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center">
          <h2 className="ag-cta-item agency-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight leading-[0.98] whitespace-pre-line mb-6">
            {t("agencyDemo.cta.headline", "HAVE A GOOD IDEA?\nLET’S MAKE IT REAL.")}
          </h2>
          <p className="ag-cta-item text-sm sm:text-base text-[#B5B5B5] max-w-lg mx-auto leading-relaxed mb-10">
            {t(
              "agencyDemo.cta.subtext",
              "Whether you're building something new or ready to rethink what exists, we'd love to hear about it."
            )}
          </p>

          <div className="ag-cta-item flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              ref={magneticCtaBtnRef}
              type="button"
              onClick={openInquiry}
              data-cursor="button"
              className="group inline-flex items-center gap-2.5 bg-[#C6F35A] text-[#111111] hover:bg-[#d8fa82] px-8 py-4 text-xs uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer"
            >
              <span>{t("agencyDemo.cta.startBtn", "Start a Project")}</span>
              <LuArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <Link
              to="/contact"
              data-cursor="button"
              className="inline-flex items-center gap-2 border border-white/25 hover:border-[#C6F35A] text-[#F4F1EB] hover:text-[#C6F35A] px-8 py-4 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              <span>{t("agencyDemo.cta.touchBtn", "Get in Touch")}</span>
              <LuArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
