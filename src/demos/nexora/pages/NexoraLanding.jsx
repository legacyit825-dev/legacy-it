import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
} from "../data/saasData";
import {
  gsap,
  NX_EASE,
  NX_QUERIES,
  nxPrefersReducedMotion,
  ScrollTrigger,
} from "../animations/nexoraGsap";
import { useGsapTextReveal } from "../animations/useNexoraAnimations";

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

/**
 * Splits headline into controlled masked lines for clean editorial reveals without SplitText.
 */
function MaskedHeadline({ text = "", lineClass = "nx-hero-line" }) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");

  return (
    <>
      <span className="block overflow-hidden pb-1">
        <span className={`${lineClass} inline-block`}>{line1}</span>
      </span>
      {line2 && (
        <span className="block overflow-hidden pb-1">
          <span className={`${lineClass} inline-block`}>{line2}</span>
        </span>
      )}
    </>
  );
}

function FaqAccordionItem({ faq, isOpen, onToggle }) {
  const bodyRef = useRef(null);
  const firstRenderRef = useRef(true);

  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el) return undefined;

    if (firstRenderRef.current || nxPrefersReducedMotion()) {
      firstRenderRef.current = false;
      gsap.set(el, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.to(el, {
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: NX_EASE.out,
        });
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.24,
          ease: NX_EASE.micro,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [isOpen]);

  return (
    <div className="nx-faq-item rounded-xl border border-slate-200 bg-white overflow-hidden transition-colors hover:border-slate-300">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
      >
        <span className="text-sm sm:text-base font-semibold text-slate-900">
          {faq.question}
        </span>
        <LuChevronDown
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-indigo-600" : ""
            }`}
        />
      </button>
      <div ref={bodyRef} className="overflow-hidden">
        <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
          {faq.answer}
        </div>
      </div>
    </div>
  );
}

export default function NexoraLanding() {
  const { t } = useTranslation();
  const [showcaseTab, setShowcaseTab] = useState("projects");
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(1);
  const [demoModal, setDemoModal] = useState(null);

  const pageRef = useRef(null);
  const featuresHeadRef = useRef(null);
  const magneticHeroBtnRef = useRef(null);
  const magneticFinalBtnRef = useRef(null);
  const modalCardRef = useRef(null);
  const didToggleBillingRef = useRef(false);

  useEffect(() => {
    document.title = "NEXORA — SaaS Workspace Demo | Legacy IT";
    return () => {
      document.title = "Legacy IT - Technology & Digital Solutions";
    };
  }, []);

  useGsapTextReveal(featuresHeadRef, ".nx-feat-text-line");

  // Responsive GSAP + ScrollTrigger System
  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    // 1. Desktop & Tablet Hero + Scroll Choreography
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        /* HERO ENTRANCE TIMELINE */
        const heroTl = gsap.timeline({ defaults: { ease: NX_EASE.out } });
        heroTl
          .from(
            ".nx-hero-line",
            {
              yPercent: 112,
              opacity: 0,
              duration: 0.78,
              stagger: 0.12,
              ease: NX_EASE.expo,
              clearProps: "transform,opacity",
            },
            0.06
          )
          .from(
            ".nx-hero-subtext",
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              clearProps: "transform,opacity",
            },
            0.3
          )
          .from(
            ".nx-hero-cta",
            {
              y: 14,
              opacity: 0,
              duration: 0.48,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.4
          )
          .fromTo(
            ".nx-hero-dashboard",
            {
              clipPath: "inset(6% 4% 14% 4% round 1rem)",
              scale: 0.97,
              y: 22,
              opacity: 0.4,
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 1rem)",
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.92,
              ease: NX_EASE.expo,
              clearProps: "clipPath,transform,opacity",
            },
            0.32
          );
      }, root);

      return () => ctx.revert();
    });

    // 2. Mobile Light Hero (shorter, simpler vertical reveal)
    mm.add(NX_QUERIES.mobile, () => {
      const ctx = gsap.context(() => {
        const heroTl = gsap.timeline({ defaults: { ease: NX_EASE.micro } });
        heroTl
          .from(
            ".nx-hero-line",
            {
              y: 18,
              opacity: 0,
              duration: 0.45,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.04
          )
          .from(
            ".nx-hero-subtext, .nx-hero-cta",
            {
              y: 12,
              opacity: 0,
              duration: 0.4,
              stagger: 0.05,
              clearProps: "transform,opacity",
            },
            0.18
          )
          .from(
            ".nx-hero-dashboard",
            {
              y: 18,
              opacity: 0,
              duration: 0.5,
              clearProps: "transform,opacity",
            },
            0.25
          );
      }, root);

      return () => ctx.revert();
    });

    // 3. Shared Section Reveals across all non-reduced viewports
    mm.add(NX_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        /* FEATURES GRID + ICON REVEAL */
        const featTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".nx-features-grid",
            start: "top 82%",
            once: true,
          },
        });
        featTl
          .from(".nx-feature-card", {
            y: 22,
            opacity: 0,
            duration: 0.58,
            stagger: 0.08,
            ease: NX_EASE.out,
            clearProps: "transform,opacity",
          })
          .from(
            ".nx-feature-icon",
            {
              scale: 0.78,
              rotate: -10,
              duration: 0.5,
              stagger: 0.08,
              ease: NX_EASE.out,
              clearProps: "transform",
            },
            0.08
          );

        /* HOW IT WORKS PROGRESSIVE CONNECTOR + STEPS */
        gsap.from(".nx-steps-header > *", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#nexora-how-it-works",
            start: "top 82%",
            once: true,
          },
        });

        const stepsTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".nx-steps-grid",
            start: "top 80%",
            once: true,
          },
        });

        stepsTl
          .from(".nx-steps-connector", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.95,
            ease: NX_EASE.out,
            clearProps: "transform",
          })
          .from(
            ".nx-step-card",
            {
              y: 22,
              opacity: 0,
              duration: 0.58,
              stagger: 0.14,
              ease: NX_EASE.out,
              clearProps: "transform,opacity",
            },
            0.08
          )
          .from(
            ".nx-step-badge",
            {
              scale: 0.72,
              duration: 0.45,
              stagger: 0.14,
              ease: "back.out(1.6)",
              clearProps: "transform",
            },
            0.12
          );

        /* SOLUTIONS */
        gsap.from(".nx-solutions-header > *", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#nexora-solutions",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".nx-solution-card", {
          y: 22,
          opacity: 0,
          duration: 0.58,
          stagger: 0.09,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".nx-solutions-grid",
            start: "top 82%",
            once: true,
          },
        });

        /* PRICING + COMPARISON TABLE */
        gsap.from(".nx-pricing-header > *", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#nexora-pricing",
            start: "top 82%",
            once: true,
          },
        });

        const pricingTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".nx-pricing-grid",
            start: "top 82%",
            once: true,
          },
        });

        pricingTl
          .from(".nx-pricing-card", {
            y: 24,
            opacity: 0,
            duration: 0.62,
            stagger: 0.1,
            ease: NX_EASE.out,
            clearProps: "transform,opacity",
          })
          .from(
            ".nx-pricing-pro",
            {
              scale: 0.985,
              duration: 0.48,
              ease: NX_EASE.out,
              clearProps: "scale",
            },
            0.18
          );

        gsap.from(".nx-comparison-table", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".nx-comparison-table",
            start: "top 85%",
            once: true,
          },
        });

        /* TESTIMONIALS */
        gsap.from(".nx-testimonials-header > *", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".nx-testimonials-section",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".nx-testimonial-card", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".nx-testimonials-grid",
            start: "top 82%",
            once: true,
          },
        });

        /* FAQ */
        gsap.from(".nx-faq-header > *", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#nexora-faq",
            start: "top 84%",
            once: true,
          },
        });

        gsap.from(".nx-faq-item", {
          y: 16,
          opacity: 0,
          duration: 0.52,
          stagger: 0.07,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".nx-faq-list",
            start: "top 84%",
            once: true,
          },
        });

        /* FINAL CTA */
        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".nx-final-cta",
            start: "top 84%",
            once: true,
          },
        });

        ctaTl
          .from(".nx-final-cta", {
            y: 22,
            scale: 0.975,
            opacity: 0,
            duration: 0.65,
            ease: NX_EASE.out,
            clearProps: "transform,opacity",
          })
          .from(
            ".nx-final-cta-item",
            {
              y: 14,
              opacity: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: NX_EASE.out,
              clearProps: "transform,opacity",
            },
            0.16
          );
      }, root);

      return () => ctx.revert();
    });

    // 4. Desktop-Only Pinned Product Showcase Storytelling & Ambient Gradient Drift
    mm.add(NX_QUERIES.desktop, () => {
      const ctx = gsap.context(() => {
        const showcaseScope = root.querySelector(".nx-showcase-pin-scope");
        const showcasePinPanel = root.querySelector(".nx-showcase-pin-target");

        if (showcaseScope && showcasePinPanel) {
          ScrollTrigger.create({
            trigger: showcaseScope,
            start: "top 108px",
            end: () =>
              `+=${Math.max(120, showcaseScope.offsetHeight - showcasePinPanel.offsetHeight)}`,
            pin: showcasePinPanel,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });

          const storySteps = gsap.utils.toArray(".nx-showcase-stage");
          const tabIds = ["projects", "workspace", "analytics"];
          storySteps.forEach((stepEl, idx) => {
            const tabId = tabIds[idx];
            if (!tabId) return;
            ScrollTrigger.create({
              trigger: stepEl,
              start: "top 55%",
              end: "bottom 45%",
              onEnter: () => setShowcaseTab(tabId),
              onEnterBack: () => setShowcaseTab(tabId),
            });
          });
        }

        // Subtle ambient horizontal drift inside Final CTA decorative mesh
        gsap.to(".nx-cta-accent", {
          xPercent: 12,
          yPercent: -8,
          duration: 6.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, root);

      return () => ctx.revert();
    });

    // 5. Desktop Pointer-Only Magnetic Primary CTAs
    mm.add(NX_QUERIES.desktopPointer, () => {
      const attachMagnetic = (btn) => {
        if (!btn) return () => { };
        const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const relX = (e.clientX - rect.left - rect.width / 2) * 0.2;
          const relY = (e.clientY - rect.top - rect.height / 2) * 0.2;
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

      const d1 = attachMagnetic(magneticHeroBtnRef.current);
      const d2 = attachMagnetic(magneticFinalBtnRef.current);
      return () => {
        d1();
        d2();
      };
    });

    return () => mm.revert();
  }, []);

  // Billing toggle price animation
  useLayoutEffect(() => {
    if (!didToggleBillingRef.current) {
      didToggleBillingRef.current = true;
      return undefined;
    }
    const root = pageRef.current;
    if (!root || nxPrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nx-price-amount",
        { y: -8, opacity: 0.3 },
        {
          y: 0,
          opacity: 1,
          duration: 0.3,
          stagger: 0.04,
          ease: NX_EASE.micro,
          clearProps: "transform,opacity",
        }
      );
    }, root);

    return () => ctx.revert();
  }, [billingCycle]);

  // Demo Modal entrance
  useLayoutEffect(() => {
    const card = modalCardRef.current;
    if (!demoModal || !card || nxPrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 12, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.26,
          ease: NX_EASE.out,
          clearProps: "transform,opacity",
        }
      );
    }, card);

    return () => ctx.revert();
  }, [demoModal]);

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

  const showcaseStages = [
    {
      id: "projects",
      step: "01",
      label: t("nexoraDemo.showcase.tabs.projects", "Project Overview"),
      description:
        "Track milestones cleanly across engineering and design sprints without clutter.",
    },
    {
      id: "workspace",
      step: "02",
      label: t("nexoraDemo.showcase.tabs.workspace", "Team Workspace"),
      description:
        "Keep project discussions, pinned deliverables, and live team status together.",
    },
    {
      id: "analytics",
      step: "03",
      label: t("nexoraDemo.showcase.tabs.analytics", "Analytics Dashboard"),
      description:
        "Inspect sprint cycle times, delivery breakdowns, and automation savings at a glance.",
    },
  ];

  return (
    <div ref={pageRef} className="nexora-root">
      <NexoraNavbar onOpenDemoModal={(mode) => setDemoModal(mode)} />

      <main className="flex-1">
        {/* ===================================================================
            B. HERO SECTION
            =================================================================== */}
        <section className="bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24">
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
                <MaskedHeadline
                  text={t(
                    "nexoraDemo.hero.headline",
                    "Everything Your Team Needs to Work Smarter."
                  )}
                  lineClass="nx-hero-line"
                />
              </h1>
              <p className="nx-hero-subtext text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto mb-8">
                {t(
                  "nexoraDemo.hero.subtext",
                  "Bring your team's workflow, collaboration, and productivity into one powerful platform. Simplify everyday work and focus on what matters most."
                )}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <button
                  ref={magneticHeroBtnRef}
                  type="button"
                  onClick={() => setDemoModal("trial")}
                  className="nx-hero-cta group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-200 active:scale-[0.98] cursor-pointer shadow-sm"
                >
                  <span>{t("nexoraDemo.hero.primaryCta", "Start Free Trial")}</span>
                  <LuArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("nexora-features")}
                  className="nx-hero-cta inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-700 hover:text-slate-950 bg-white border border-slate-200 hover:border-slate-300 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <span>{t("nexoraDemo.hero.secondaryCta", "Explore Features")}</span>
                </button>
              </div>
            </div>

            {/* Hero Dashboard Mockup */}
            <div className="nx-hero-dashboard max-w-5xl mx-auto">
              <NexoraHeroDashboard />
            </div>
          </div>
        </section>

        {/* ===================================================================
            D. FEATURES SECTION
            =================================================================== */}
        <section id="nexora-features" className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div ref={featuresHeadRef} className="max-w-2xl mx-auto text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                <MaskedHeadline
                  text={t(
                    "nexoraDemo.features.heading",
                    "Everything You Need to Move Forward"
                  )}
                  lineClass="nx-feat-text-line"
                />
              </h2>
              <p className="overflow-hidden">
                <span className="nx-feat-text-line inline-block text-base text-slate-600 leading-relaxed">
                  {t(
                    "nexoraDemo.features.subtext",
                    "Structured workflows, collaborative discussions, and operational reporting arranged in one focused workspace."
                  )}
                </span>
              </p>
            </div>

            <div className="nx-features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(Array.isArray(featuresList) ? featuresList : nexoraFeatures).map((feat) => {
                const Icon = featureIcons[feat.id] || LuFolderKanban;
                return (
                  <div
                    key={feat.id}
                    className="nx-feature-card group nexora-card p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1"
                  >
                    <div>
                      <div className="nx-feature-icon w-11 h-11 rounded-xl bg-indigo-50 group-hover:bg-indigo-600 border border-indigo-100 group-hover:border-indigo-600 text-indigo-600 group-hover:text-white flex items-center justify-center mb-5 transition-all duration-200 group-hover:scale-105">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-950 mb-2.5 transition-colors">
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
            E. PRODUCT SHOWCASE — DESKTOP PINNED STORYTELLING + MOBILE TABS
            =================================================================== */}
        <section id="nexora-showcase" className="bg-white py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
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

            {/* Mobile / Tablet Clickable Tab Switcher (Unpinned Vertical Layout) */}
            <div className="flex lg:hidden flex-wrap items-center justify-center gap-2 mb-8">
              {showcaseStages.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 cursor-pointer border ${showcaseTab === tab.id
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Desktop Pinned Split Storytelling / Mobile Stacked */}
            <div className="nx-showcase-pin-scope grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Narrative Stages (Desktop interactive + ScrollTrigger driven) */}
              <div className="hidden lg:flex lg:col-span-4 flex-col space-y-6 py-4">
                {showcaseStages.map((stage) => {
                  const active = showcaseTab === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setShowcaseTab(stage.id)}
                      className={`nx-showcase-stage text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${active
                        ? "bg-indigo-50/70 border-indigo-300 shadow-sm"
                        : "bg-white border-slate-200 hover:border-slate-300 opacity-75 hover:opacity-100"
                        }`}
                    >
                      <span
                        className={`text-xs font-mono font-bold block mb-2 ${active ? "text-indigo-600" : "text-slate-400"
                          }`}
                      >
                        {stage.step} // VIEW
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {stage.label}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {stage.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Live Preview Frame (Pinned on Desktop) */}
              <div className="lg:col-span-8">
                <div className="nx-showcase-pin-target rounded-2xl border border-slate-200 overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.06)] bg-white">
                  <NexoraProductShowcasePanel activeTab={showcaseTab} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            F. HOW IT WORKS (Progressive Drawing Connecting Line)
            =================================================================== */}
        <section id="nexora-how-it-works" className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="nx-steps-header max-w-2xl mx-auto text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                {t("nexoraDemo.howItWorks.heading", "Up and Running in Three Steps")}
              </h2>
            </div>

            <div className="nx-steps-grid relative">
              {/* Progressive connecting line on desktop behind step cards */}
              <div
                aria-hidden="true"
                className="nx-steps-connector hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-indigo-200 via-indigo-500 to-indigo-200 z-0"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
                {(Array.isArray(stepsList) ? stepsList : nexoraHowItWorks).map((item) => (
                  <div
                    key={item.step}
                    className="nx-step-card nexora-card p-7 relative hover:-translate-y-1"
                  >
                    <span className="nx-step-badge inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white text-sm font-bold mb-5 shadow-xs">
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
          </div>
        </section>

        {/* ===================================================================
            G. SOLUTIONS / USE CASES
            =================================================================== */}
        <section id="nexora-solutions" className="bg-white py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="nx-solutions-header max-w-2xl mx-auto text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                {t("nexoraDemo.solutions.heading", "Structured for Teams at Every Stage")}
              </h2>
            </div>

            <div className="nx-solutions-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(Array.isArray(solutionsList) ? solutionsList : nexoraSolutions).map((sol) => {
                const Icon = solutionIcons[sol.id] || LuRocket;
                return (
                  <div
                    key={sol.id}
                    className="nx-solution-card group nexora-card p-6 flex flex-col justify-between hover:-translate-y-1 hover:bg-slate-50/40"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 group-hover:bg-indigo-600 text-indigo-600 group-hover:text-white flex items-center justify-center transition-all duration-200 group-hover:scale-105">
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
            <div className="nx-pricing-header max-w-2xl mx-auto text-center mb-10">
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
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 cursor-pointer ${billingCycle === "monthly"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  {t("nexoraDemo.pricing.monthly", "Monthly")}
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle("yearly")}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 cursor-pointer inline-flex items-center gap-1.5 ${billingCycle === "yearly"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  <span>{t("nexoraDemo.pricing.yearly", "Yearly")}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold transition-transform duration-200 ${billingCycle === "yearly"
                      ? "bg-white/20 text-white scale-105"
                      : "bg-indigo-50 text-indigo-600"
                      }`}
                  >
                    {t("nexoraDemo.pricing.save20", "Save 20%")}
                  </span>
                </button>
              </div>
            </div>

            {/* 3 Pricing Cards */}
            <div className="nx-pricing-grid grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-14">
              {nexoraPricingPlans.map((basePlan, idx) => {
                const translated =
                  (Array.isArray(plansTranslated) && plansTranslated[idx]) || basePlan;
                const price =
                  billingCycle === "yearly" ? basePlan.yearlyPrice : basePlan.monthlyPrice;
                return (
                  <div
                    key={basePlan.id}
                    className={`nx-pricing-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between bg-white transition-all duration-200 hover:-translate-y-1 ${basePlan.highlighted
                      ? "nx-pricing-pro border-2 border-indigo-600 shadow-[0_20px_50px_rgba(79,70,229,0.12)] relative"
                      : "border border-slate-200 shadow-xs hover:border-indigo-200"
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
                        <span className="nx-price-amount text-4xl font-extrabold text-slate-900 inline-block">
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
                      className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer ${basePlan.highlighted
                        ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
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
            <div className="nx-comparison-table rounded-2xl border border-slate-200 bg-white overflow-hidden">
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
                      <tr key={row.feature} className="hover:bg-slate-50/70 transition-colors">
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
            I. TESTIMONIALS (Fictional Placeholder Reviews + Interactive Focus)
            =================================================================== */}
        <section className="nx-testimonials-section bg-white py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="nx-testimonials-header max-w-2xl mx-auto text-center mb-12">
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

            <div className="nx-testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-6">
              {(Array.isArray(testimonialsList)
                ? testimonialsList
                : nexoraTestimonials
              ).map((item, idx) => {
                const isFocused = activeTestimonialIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTestimonialIdx(idx)}
                    className={`nx-testimonial-card text-left rounded-2xl p-6 sm:p-7 flex flex-col justify-between border transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${isFocused
                      ? "bg-indigo-50/40 border-indigo-300 shadow-[0_14px_34px_rgba(79,70,229,0.08)]"
                      : "bg-white border-slate-200 hover:border-slate-300"
                      }`}
                  >
                    <p className="text-sm text-slate-700 leading-relaxed mb-6">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-slate-100 w-full">
                      <div
                        className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${isFocused
                          ? "bg-indigo-600 text-white"
                          : "bg-indigo-100 text-indigo-700"
                          }`}
                      >
                        {item.initials}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{item.author}</p>
                        <p className="text-[11px] text-slate-500">{item.role}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            J. FAQ SECTION
            =================================================================== */}
        <section id="nexora-faq" className="bg-slate-50/70 py-20 sm:py-24 border-b border-slate-200/80">
          <div className="max-w-3xl mx-auto px-4 sm:px-8">
            <div className="nx-faq-header text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                {t("nexoraDemo.faq.heading", "Common Questions About NEXORA")}
              </h2>
            </div>

            <div className="nx-faq-list space-y-3">
              {(Array.isArray(faqsList) ? faqsList : nexoraFaqs).map((faq, idx) => (
                <FaqAccordionItem
                  key={faq.question}
                  faq={faq}
                  isOpen={openFaqIdx === idx}
                  onToggle={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            K. FINAL CTA SECTION
            =================================================================== */}
        <section className="bg-white py-20 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="nx-final-cta rounded-3xl bg-slate-900 text-white p-8 sm:p-14 text-center relative overflow-hidden">
              {/* Subtle drifting surface sheen on desktop */}
              <div
                aria-hidden="true"
                className="nx-cta-accent hidden lg:block absolute -top-24 -right-24 w-72 h-72 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none"
              />

              <div className="max-w-2xl mx-auto relative z-10">
                <h2 className="nx-final-cta-item text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                  {t(
                    "nexoraDemo.cta.heading",
                    "Organize Your Team's Projects and Tasks in One Place"
                  )}
                </h2>
                <p className="nx-final-cta-item text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-lg mx-auto">
                  {t(
                    "nexoraDemo.cta.subtext",
                    "Explore how Legacy IT designs and engineers clean, conversion-focused SaaS landing pages for modern software products."
                  )}
                </p>
                <div className="nx-final-cta-item flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <button
                    ref={magneticFinalBtnRef}
                    type="button"
                    onClick={() => setDemoModal("trial")}
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors duration-200 active:scale-[0.98] cursor-pointer"
                  >
                    <span>
                      {t("nexoraDemo.cta.primaryBtn", "Start Your Free Trial")}
                    </span>
                    <LuArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-medium text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 transition-all duration-200 active:scale-[0.98]"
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
            ref={modalCardRef}
            className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl"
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
                className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
              >
                {t("nexoraDemo.modal.continueBtn", "Continue Exploring Demo")}
              </button>
              <Link
                to="/portfolio"
                onClick={() => setDemoModal(null)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 text-center text-xs sm:text-sm font-medium transition-colors"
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
