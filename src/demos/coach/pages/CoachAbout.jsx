import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight as ArrowRight,
  LuCircleCheck as CheckCircle2,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachMedia } from "../data/coachData";

const CORE_VALUES = [
  {
    number: "01",
    title: "Substance Over Spectacle",
    description:
      "Lasting transformation rarely needs hype. Thoughtful questions, honest pacing, and consistent follow-through outlast quick motivation.",
  },
  {
    number: "02",
    title: "Whole-Person Alignment",
    description:
      "Sustainable business leadership grows from personal clarity—protecting energy, integrity, and meaningful priorities outside work.",
  },
  {
    number: "03",
    title: "Calm Accountability",
    description:
      "Progress is tracked without shame or pressure, creating an environment where ambitious goals feel grounded and achievable.",
  },
];

const DIFFERENTIATORS = [
  "Unrushed editorial pacing with focused 60-to-75 minute advisory sessions",
  "Practical roadmapping paired alongside honest personal reflection",
  "Clear seasonal 90-day horizons instead of scattered daily to-do lists",
  "Confidential, human-centered partnership with zero cookie-cutter playbooks",
];

export default function CoachAbout() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (!rootRef.current || coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".coach-about-section").forEach((section) => {
        const items = section.querySelectorAll(".coach-about-item");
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
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* Editorial Header */}
      <section className="coach-about-section pt-10 pb-14 sm:pt-14 sm:pb-20 md:pt-20 md:pb-24 border-b border-[#E9E2D7] bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <p className="coach-about-item text-[11px] uppercase tracking-[0.24em] text-[#B69A68] font-semibold">
                About ELEVATE · Fictional Coach Profile
              </p>
              <h1 className="coach-about-item coach-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] text-[#22211F]">
                Helping Thoughtful Leaders Move From Noise to Meaningful Direction.
              </h1>
              <p className="coach-about-item text-base sm:text-lg text-[#77736D] leading-relaxed max-w-2xl">
                ELEVATE is an editorial coaching concept centered on Claire Bennett—a fictional
                personal development coach and strategic mentor created for the Legacy IT
                portfolio. The brand demonstrates how clarity, warmth, and executive presence come
                together online.
              </p>
              <p className="coach-about-item text-xs text-[#77736D] border-l-2 border-[#B69A68] pl-3.5">
                Note: Claire Bennett and ELEVATE are illustrative demonstration profiles containing
                fictional biographical copy and zero fabricated real-world credentials.
              </p>
            </div>

            <div className="coach-about-item lg:col-span-5">
              <div className="aspect-[4/4.2] sm:aspect-[4/5] max-w-xs sm:max-w-md mx-auto lg:max-w-none overflow-hidden rounded-sm border border-[#E9E2D7] bg-[#E9E2D7]/40 shadow-[0_20px_50px_rgba(34,33,31,0.08)]">
                <img
                  src={coachMedia.aboutPortrait}
                  alt="Fictional coach editorial portrait for Claire Bennett"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Story & Practice Origin */}
      <section className="coach-about-section py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="coach-about-item lg:col-span-5 space-y-6">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#E9E2D7]">
                <img
                  src={coachMedia.studioEditorial}
                  alt="Calm sunlit advisory studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#77736D]">
                Quiet spaces create clearer decisions.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6 lg:pl-6">
              <h2 className="coach-about-item coach-serif text-3xl sm:text-4xl font-medium text-[#22211F] leading-snug">
                Why Calm Structure Changes Everything
              </h2>
              <div className="coach-about-item space-y-4 text-base text-[#77736D] leading-relaxed">
                <p>
                  In this illustrative brand narrative, Claire spent early years advising boutique
                  creative studios and operations teams—noticing a recurring pattern among smart,
                  capable leaders. Burnout rarely stemmed from inability; it came from carrying
                  too many unspoken decisions alone.
                </p>
                <p>
                  When founders and professionals finally got a quiet room to think uninterrupted—away
                  from inbox urgency and social comparison—solutions emerged with surprising speed.
                  Priorities narrowed, offers simplified, and weekly schedules began serving life
                  again.
                </p>
                <p>
                  ELEVATE was imagined around that exact ethos: a sanctuary of editorial calm
                  combined with grounded strategic execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="coach-about-section py-20 md:py-24 bg-[#F7F4EE] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <h2 className="coach-about-item coach-serif text-3xl sm:text-5xl font-medium text-[#22211F]">
              Principles Behind Every Session
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="coach-about-item bg-[#FFFFFF] border border-[#E9E2D7] p-8 rounded-sm space-y-4"
              >
                <span className="coach-serif text-2xl text-[#B69A68] block">{val.number}</span>
                <h3 className="coach-serif text-2xl font-medium text-[#22211F]">{val.title}</h3>
                <p className="text-sm text-[#77736D] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators + Discovery Call CTA */}
      <section className="coach-about-section py-20 md:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="coach-about-item coach-serif text-3xl sm:text-4xl font-medium text-[#22211F]">
                Thoughtful Guidance Designed for Real Schedules
              </h2>
              <ul className="coach-about-item space-y-3.5 pt-2">
                {DIFFERENTIATORS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#77736D]">
                    <CheckCircle2 className="w-5 h-5 text-[#B69A68] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="coach-about-item lg:col-span-6">
              <div className="bg-[#22211F] text-[#F7F4EE] p-6 sm:p-10 lg:p-12 rounded-sm space-y-6">
                <h3 className="coach-serif text-3xl sm:text-4xl font-medium text-white leading-snug">
                  Ready to Explore What Coaching Could Look Like?
                </h3>
                <p className="text-sm sm:text-base text-[#E9E2D7]/80 leading-relaxed">
                  Preview the interactive discovery call booking experience or browse the three
                  program structures to see which format resonates most.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/portfolio/coach-demo/book"
                    className="coach-btn-gold px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold rounded-sm inline-flex items-center gap-2"
                  >
                    <span>Book a Discovery Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/portfolio/coach-demo/coaching"
                    className="px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium border border-[#3A3733] text-[#E9E2D7] hover:border-[#B69A68] hover:text-white transition-colors rounded-sm"
                  >
                    View Programs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
