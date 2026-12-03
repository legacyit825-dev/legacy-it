import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowRight as ArrowRight,
  LuArrowUpRight as ArrowUpRight,
  LuQuote as Quote,
  LuSparkles as Sparkles,
  LuCompass as Compass,
} from "react-icons/lu";
import {
  gsap,
  COACH_EASE,
  COACH_QUERIES,
  coachPrefersReducedMotion,
} from "../animations/coachGsap";
import {
  coachArticles,
  coachMedia,
  coachPrograms,
  coachTestimonials,
} from "../data/coachData";

export default function CoachHome() {
  const { t } = useTranslation();
  const rootRef = useRef(null);
  const heroPortraitRef = useRef(null);
  const testimonialCardRef = useRef(null);

  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const principles = t("coachDemo.philosophy.principles", { returnObjects: true }) || [];
  const impactPillars = t("coachDemo.impact.pillars", { returnObjects: true }) || [];
  const featuredArticles = coachArticles.slice(0, 3);
  const activeTestimonial = coachTestimonials[activeTestimonialIdx] || coachTestimonials[0];

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (!rootRef.current || coachPrefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Hero coordinated line + portrait mask entrance
      const heroTl = gsap.timeline({ defaults: { ease: COACH_EASE.reveal } });

      heroTl
        .from(
          ".coach-hero-line",
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.9,
            stagger: 0.11,
            ease: COACH_EASE.hero,
            clearProps: "transform,opacity",
          },
          0.05
        )
        .from(
          ".coach-hero-copy",
          { y: 18, opacity: 0, duration: 0.65, clearProps: "transform,opacity" },
          "-=0.5"
        )
        .from(
          ".coach-hero-cta",
          {
            y: 16,
            opacity: 0,
            duration: 0.58,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.42"
        )
        .fromTo(
          ".coach-hero-portrait-mask",
          { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.1,
            ease: COACH_EASE.hero,
            clearProps: "clipPath,opacity",
          },
          0.18
        )
        .from(
          ".coach-hero-float",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );

      // Gentle desktop parallax for hero portrait
      mm.add(COACH_QUERIES.desktop, () => {
        if (heroPortraitRef.current) {
          gsap.to(heroPortraitRef.current, {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".coach-hero-section",
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }
      });

      // Scroll-triggered section reveals (scoped per section)
      gsap.utils.toArray(".coach-reveal-section").forEach((section) => {
        const items = section.querySelectorAll(".coach-reveal-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: COACH_EASE.reveal,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            once: true,
          },
        });
      });

      // Philosophy line sweep
      gsap.from(".coach-philosophy-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: COACH_EASE.hero,
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".coach-philosophy-section",
          start: "top 88%",
          once: true,
        },
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleSelectTestimonial = (idx) => {
    if (idx === activeTestimonialIdx) return;
    if (coachPrefersReducedMotion() || !testimonialCardRef.current) {
      setActiveTestimonialIdx(idx);
      return;
    }

    gsap.to(testimonialCardRef.current, {
      opacity: 0,
      y: 8,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        setActiveTestimonialIdx(idx);
        gsap.fromTo(
          testimonialCardRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.42, ease: COACH_EASE.reveal }
        );
      },
    });
  };

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* 1. Split Editorial Hero Section */}
      <section className="coach-hero-section relative pt-8 pb-14 sm:pt-12 sm:pb-20 md:pt-16 md:pb-28 border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-7">
              <h1 className="coach-serif text-[2.25rem] sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#22211F]">
                <span className="block overflow-hidden pb-1">
                  <span className="coach-hero-line block">{t("coachDemo.hero.line1")}</span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="coach-hero-line block text-[#22211F]">
                    {t("coachDemo.hero.line2")}
                  </span>
                </span>
              </h1>

              <p className="coach-hero-copy text-sm sm:text-base lg:text-lg text-[#77736D] leading-relaxed max-w-xl">
                {t("coachDemo.hero.subtext")}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
                <Link
                  to="/portfolio/coach-demo/coaching"
                  className="coach-hero-cta coach-btn-primary w-full sm:w-auto justify-center px-6 sm:px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] rounded-sm inline-flex items-center gap-2.5"
                >
                  <span>{t("coachDemo.hero.primaryCta")}</span>
                  <ArrowRight className="w-4 h-4 text-[#B69A68]" />
                </Link>
                <Link
                  to="/portfolio/coach-demo/about"
                  className="coach-hero-cta coach-btn-outline w-full sm:w-auto justify-center px-6 sm:px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] rounded-sm inline-flex items-center gap-2"
                >
                  <span>{t("coachDemo.hero.secondaryCta")}</span>
                </Link>
              </div>
            </div>

            {/* Right Portrait Frame */}
            <div className="lg:col-span-5 relative max-w-sm sm:max-w-md mx-auto lg:max-w-none w-full">
              <div className="coach-hero-portrait-mask relative aspect-[4/4.2] sm:aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#E9E2D7] bg-[#E9E2D7]/40 shadow-[0_24px_60px_rgba(34,33,31,0.08)]">
                <img
                  ref={heroPortraitRef}
                  src={coachMedia.heroPortrait}
                  alt="Editorial coach portrait for fictional ELEVATE brand concept"
                  className="w-full h-full object-cover object-top scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#22211F]/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Quiet Editorial Caption Card */}
              <div className="coach-hero-float lg:absolute lg:-bottom-6 lg:-left-6 mt-4 lg:mt-0 bg-[#FFFFFF] border border-[#E9E2D7] px-5 py-4 rounded-sm shadow-[0_14px_34px_rgba(34,33,31,0.08)] w-full lg:max-w-[260px]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B69A68] font-semibold">
                  {t("coachDemo.hero.approachLabel", "ELEVATE Approach")}
                </p>
                <p className="coach-serif text-lg font-medium text-[#22211F] mt-1">
                  {t("coachDemo.hero.floatingNote")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction Editorial Section */}
      <section className="coach-reveal-section py-14 sm:py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E9E2D7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 sm:space-y-6">
          <h2 className="coach-reveal-item coach-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.15] text-[#22211F]">
            {t("coachDemo.intro.heading")}
          </h2>
          <p className="coach-reveal-item text-sm sm:text-base lg:text-lg text-[#77736D] leading-relaxed max-w-2xl mx-auto">
            {t("coachDemo.intro.body")}
          </p>
          <div className="coach-reveal-item pt-3">
            <Link
              to="/portfolio/coach-demo/about"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#22211F] hover:text-[#B69A68] border-b border-[#22211F]/30 hover:border-[#B69A68] pb-1 transition-colors"
            >
              <span>{t("coachDemo.intro.cta")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Coaching Programs Overview Section */}
      <section className="coach-reveal-section py-14 sm:py-20 md:py-28 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl space-y-3">
              <h2 className="coach-reveal-item coach-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#22211F] leading-[1.12]">
                {t("coachDemo.programsSection.heading")}
              </h2>
            </div>
            <p className="coach-reveal-item text-sm sm:text-base text-[#77736D] max-w-md">
              {t("coachDemo.programsSection.subtext")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {coachPrograms.map((program, idx) => (
              <article
                key={program.id}
                className={`coach-reveal-item group bg-[#FFFFFF] border border-[#E9E2D7] rounded-sm overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-300 hover:border-[#B69A68] hover:shadow-[0_18px_42px_rgba(34,33,31,0.06)] ${
                  idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E9E2D7]/50">
                    <img
                      src={program.image}
                      alt={program.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-4 left-4 bg-[#F7F4EE]/95 backdrop-blur-sm border border-[#E9E2D7] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#22211F] font-medium rounded-sm">
                      0{idx + 1} · {t(`coachDemo.programs.${program.id}.shortLabel`, program.shortLabel)}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 lg:p-7 space-y-4">
                    <h3 className="coach-serif text-2xl sm:text-[1.75rem] font-medium text-[#22211F]">
                      {t(`coachDemo.programs.${program.id}.title`, program.title)}
                    </h3>
                    <p className="text-sm text-[#77736D] leading-relaxed">
                      {t(`coachDemo.programs.${program.id}.summary`, program.summary)}
                    </p>
                    <div className="pt-2 border-t border-[#E9E2D7]/80 text-xs text-[#77736D] space-y-1">
                      <span className="block uppercase tracking-[0.14em] text-[#B69A68] font-semibold">
                        {t("coachDemo.programsSection.forLabel")}
                      </span>
                      <span className="block text-[#22211F]/90">
                        {t(`coachDemo.programs.${program.id}.whoItIsFor0`, program.whoItIsFor[0])}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-2">
                  <Link
                    to={`/portfolio/coach-demo/coaching/${program.id}`}
                    className="w-full inline-flex items-center justify-between px-4 py-3 border border-[#E9E2D7] group-hover:border-[#22211F] bg-[#F7F4EE]/50 group-hover:bg-[#22211F] text-[#22211F] group-hover:text-[#F7F4EE] text-xs uppercase tracking-[0.14em] font-medium transition-colors rounded-sm"
                  >
                    <span>{t("coachDemo.programsSection.exploreBtn")}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Guiding Philosophy Section */}
      <section className="coach-reveal-section coach-philosophy-section py-14 sm:py-20 md:py-28 bg-[#FFFFFF] border-y border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5 mb-10 sm:mb-14">
            <h2 className="coach-reveal-item coach-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#22211F] leading-[1.14]">
              {t("coachDemo.philosophy.heading")}
            </h2>
            <div className="coach-philosophy-rule h-px w-32 bg-[#B69A68]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-14">
            {Array.isArray(principles) &&
              principles.map((item) => (
                <div
                  key={item.number}
                  className="coach-reveal-item pt-6 border-t border-[#E9E2D7] space-y-3"
                >
                  <span className="coach-serif text-xl text-[#B69A68] font-medium block">
                    {item.number}
                  </span>
                  <h3 className="coach-serif text-2xl sm:text-3xl font-medium text-[#22211F]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 5. Qualitative Coaching Focus & Impact */}
      <section className="coach-reveal-section py-14 sm:py-20 md:py-24 bg-[#E9E2D7]/55 border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="coach-reveal-item inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#77736D] font-semibold">
                <Compass className="w-4 h-4 text-[#B69A68]" />
                <span>{t("coachDemo.impact.eyebrow")}</span>
              </div>
              <h2 className="coach-reveal-item coach-serif text-3xl sm:text-4xl font-medium text-[#22211F] leading-[1.15]">
                {t("coachDemo.impact.heading")}
              </h2>
              <p className="coach-reveal-item text-xs text-[#77736D] leading-relaxed border-l-2 border-[#B69A68] pl-3.5 py-0.5">
                {t("coachDemo.impact.disclaimer")}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {Array.isArray(impactPillars) &&
                impactPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="coach-reveal-item bg-[#FFFFFF]/90 border border-[#E9E2D7] p-6 rounded-sm space-y-2.5"
                  >
                    <Sparkles className="w-4 h-4 text-[#B69A68]" />
                    <h3 className="coach-serif text-xl font-medium text-[#22211F]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#77736D] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Fictional Sample Testimonials */}
      <section className="coach-reveal-section py-14 sm:py-20 md:py-28 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-8 sm:mb-12">
            <p className="coach-reveal-item text-[11px] uppercase tracking-[0.24em] text-[#B69A68] font-semibold">
              {t("coachDemo.testimonials.eyebrow")}
            </p>
            <h2 className="coach-reveal-item coach-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#22211F] leading-[1.12]">
              {t("coachDemo.testimonials.heading")}
            </h2>
            <p className="coach-reveal-item text-xs text-[#77736D]">
              {t("coachDemo.testimonials.disclaimer")}
            </p>
          </div>

          <div className="coach-reveal-item grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Featured Active Reflection */}
            <div
              ref={testimonialCardRef}
              className="lg:col-span-7 bg-[#FFFFFF] border border-[#E9E2D7] p-6 sm:p-8 lg:p-11 rounded-sm flex flex-col justify-between shadow-[0_14px_38px_rgba(34,33,31,0.04)]"
            >
              <div className="space-y-5 sm:space-y-6">
                <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-[#B69A68]/70" />
                <blockquote className="coach-serif text-xl sm:text-2xl lg:text-[1.9rem] leading-[1.36] text-[#22211F]">
                  “{t(`coachDemo.testimonialsList.${activeTestimonial.id}.quote`, activeTestimonial.quote)}”
                </blockquote>
              </div>
              <div className="pt-8 mt-8 border-t border-[#E9E2D7] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#22211F]">
                    {activeTestimonial.author}
                  </p>
                  <p className="text-xs text-[#77736D] mt-0.5">
                    {t(`coachDemo.testimonialsList.${activeTestimonial.id}.role`, activeTestimonial.role)}
                  </p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.16em] px-3 py-1 bg-[#F7F4EE] border border-[#E9E2D7] text-[#22211F] rounded-sm">
                  {t(`coachDemo.testimonialsList.${activeTestimonial.id}.program`, activeTestimonial.program)}
                </span>
              </div>
            </div>

            {/* Selector List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {coachTestimonials.map((item, idx) => {
                const selected = idx === activeTestimonialIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTestimonial(idx)}
                    className={`text-left p-5 rounded-sm border transition-colors duration-300 flex-1 flex flex-col justify-center ${
                      selected
                        ? "bg-[#22211F] text-[#F7F4EE] border-[#22211F] shadow-md"
                        : "bg-[#FFFFFF]/80 text-[#22211F] border-[#E9E2D7] hover:border-[#B69A68]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="coach-serif text-xl font-medium">
                        {item.author}
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-[0.18em] ${
                          selected ? "text-[#B69A68]" : "text-[#77736D]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <p
                      className={`text-xs ${
                        selected ? "text-[#E9E2D7]/80" : "text-[#77736D]"
                      }`}
                    >
                      {t(`coachDemo.testimonialsList.${item.id}.role`, item.role)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. About Preview Editorial Split */}
      <section className="coach-reveal-section py-14 sm:py-20 md:py-28 bg-[#FFFFFF] border-y border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="coach-reveal-item lg:col-span-5">
              <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded-sm border border-[#E9E2D7] bg-[#E9E2D7]/40">
                <img
                  src={coachMedia.deskLifestyle}
                  alt="Quiet editorial workspace representing ELEVATE coaching practice"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 lg:pl-6">
              <p className="coach-reveal-item text-[11px] uppercase tracking-[0.24em] text-[#B69A68] font-semibold">
                {t("coachDemo.aboutPreview.eyebrow")}
              </p>
              <h2 className="coach-reveal-item coach-serif text-3xl sm:text-5xl font-medium text-[#22211F] leading-[1.12]">
                {t("coachDemo.aboutPreview.heading")}
              </h2>
              <p className="coach-reveal-item text-base sm:text-lg text-[#77736D] leading-relaxed max-w-2xl">
                {t("coachDemo.aboutPreview.bio")}
              </p>
              <div className="coach-reveal-item pt-2">
                <Link
                  to="/portfolio/coach-demo/about"
                  className="coach-btn-outline px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-medium rounded-sm inline-flex items-center gap-2.5"
                >
                  <span>{t("coachDemo.aboutPreview.cta")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Resources & Essays Preview Section */}
      <section className="coach-reveal-section py-14 sm:py-20 md:py-28 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
            <div className="space-y-2.5">
              <h2 className="coach-reveal-item coach-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#22211F]">
                {t("coachDemo.resourcesSection.heading")}
              </h2>
            </div>

            <Link
              to="/portfolio/coach-demo/resources"
              className="coach-reveal-item inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#22211F] hover:text-[#B69A68] transition-colors shrink-0"
            >
              <span>{t("coachDemo.resourcesSection.viewAll")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredArticles.map((article, idx) => (
              <article
                key={article.slug}
                className={`coach-reveal-item group bg-[#FFFFFF] border border-[#E9E2D7] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#B69A68] transition-colors ${
                  idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#E9E2D7]/40">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#77736D]">
                      <span className="text-[#B69A68] font-semibold">
                        {t(`coachDemo.articlesList.${article.slug}.category`, article.category)}
                      </span>
                      <span>
                        {t(`coachDemo.articlesList.${article.slug}.readTime`, article.readTime)}
                      </span>
                    </div>
                    <h3 className="coach-serif text-2xl font-medium text-[#22211F] leading-snug group-hover:text-[#B69A68] transition-colors">
                      {t(`coachDemo.articlesList.${article.slug}.title`, article.title)}
                    </h3>
                    <p className="text-sm text-[#77736D] leading-relaxed">
                      {t(`coachDemo.articlesList.${article.slug}.excerpt`, article.excerpt)}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    to={`/portfolio/coach-demo/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#22211F] group-hover:text-[#B69A68] transition-colors"
                  >
                    <span>{t("coachDemo.resourcesSection.readMore")}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Editorial Conversion CTA */}
      <section className="coach-reveal-section py-16 sm:py-24 md:py-32 bg-[#22211F] text-[#F7F4EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-7">
          <h2 className="coach-reveal-item coach-serif text-3xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.1]">
            {t("coachDemo.finalCta.heading")}
          </h2>
          <p className="coach-reveal-item text-sm sm:text-base lg:text-lg text-[#E9E2D7]/80 max-w-2xl mx-auto leading-relaxed">
            {t("coachDemo.finalCta.subtext")}
          </p>
          <div className="coach-reveal-item pt-3">
            <Link
              to="/portfolio/coach-demo/book"
              className="coach-btn-gold w-full sm:w-auto justify-center px-8 sm:px-9 py-4 text-xs uppercase tracking-[0.16em] font-semibold rounded-sm inline-flex items-center gap-2.5"
            >
              <span>{t("coachDemo.finalCta.button")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
