import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowRight as ArrowRight,
  LuClock as Clock,
  LuUsers as Users,
  LuCheck as Check,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachPrograms } from "../data/coachData";

export default function CoachPrograms() {
  const { t } = useTranslation();
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (!rootRef.current || coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".coach-program-block").forEach((block) => {
        const items = block.querySelectorAll(".coach-prog-anim");
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: COACH_EASE.reveal,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: block,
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
      {/* Page Header */}
      <section className="coach-program-block pt-10 pb-12 sm:pt-14 sm:pb-16 md:pt-20 md:pb-20 bg-[#F7F4EE] border-b border-[#E9E2D7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-5">
          <h1 className="coach-prog-anim coach-serif text-3xl sm:text-5xl lg:text-6xl font-medium text-[#22211F] leading-[1.1]">
            Structured Containers for Lasting Personal &amp; Business Growth.
          </h1>
          <p className="coach-prog-anim text-base sm:text-lg text-[#77736D] max-w-2xl mx-auto leading-relaxed">
            Explore three illustrative coaching tracks designed for different seasons—from private
            one-on-one advisory to intimate peer salons and studio mentorship.
          </p>
        </div>
      </section>

      {/* Program 1: One-on-One (Left Image / Right Editorial Detail) */}
      {coachPrograms.map((program, index) => {
        const isSecond = index === 1;
        const isThird = index === 2;

        return (
          <section
            key={program.id}
            className={`coach-program-block py-20 md:py-24 border-b border-[#E9E2D7] ${
              isSecond ? "bg-[#E9E2D7]/45" : isThird ? "bg-[#F7F4EE]" : "bg-[#FFFFFF]"
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Media Column - flips side on Group Coaching for distinct layout rhythm */}
                <div
                  className={`coach-prog-anim lg:col-span-5 ${
                    isSecond ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] lg:aspect-[5/6] overflow-hidden rounded-sm border border-[#E9E2D7] bg-[#E9E2D7]/30">
                    <img
                      src={program.image}
                      alt={program.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-[#22211F]/90 backdrop-blur-sm text-[#F7F4EE] px-4 py-3 rounded-sm flex items-center justify-between text-xs">
                      <span className="uppercase tracking-[0.16em] text-[#B69A68] font-medium">
                        {t(`coachDemo.programs.${program.id}.shortLabel`, program.shortLabel)}
                      </span>
                      <span>{t(`coachDemo.programs.${program.id}.duration`, program.duration)}</span>
                    </div>
                  </div>
                </div>

                {/* Details Column */}
                <div
                  className={`lg:col-span-7 space-y-6 ${
                    isSecond ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                  }`}
                >
                  <div className="coach-prog-anim flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#B69A68] font-semibold">
                    <span>Program 0{index + 1}</span>
                    <span className="w-8 h-px bg-[#B69A68]" />
                    <span className="text-[#77736D]">
                      {t(`coachDemo.programs.${program.id}.cadence`, program.cadence)}
                    </span>
                  </div>

                  <h2 className="coach-prog-anim coach-serif text-3xl sm:text-5xl font-medium text-[#22211F] leading-tight">
                    {t(`coachDemo.programs.${program.id}.title`, program.title)}
                  </h2>

                  <p className="coach-prog-anim text-base sm:text-lg text-[#77736D] leading-relaxed">
                    {t(`coachDemo.programs.${program.id}.tagline`, program.tagline)}{" "}
                    {t(`coachDemo.programs.${program.id}.summary`, program.summary)}
                  </p>

                  {/* Distinct Metadata Strip */}
                  <div className="coach-prog-anim grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E9E2D7]">
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#B69A68] mt-1 shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                          Illustrative Cadence
                        </p>
                        <p className="text-sm font-medium text-[#22211F] mt-0.5">
                          {t(`coachDemo.programs.${program.id}.duration`, program.duration)} ·{" "}
                          {t(`coachDemo.programs.${program.id}.cadence`, program.cadence)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Users className="w-4 h-4 text-[#B69A68] mt-1 shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                          Session Format
                        </p>
                        <p className="text-sm font-medium text-[#22211F] mt-0.5">
                          {t(`coachDemo.programs.${program.id}.format`, program.format)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Key Takeaways */}
                  <div className="coach-prog-anim space-y-2.5">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#22211F] font-semibold">
                      What This Covers
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {program.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[#77736D]"
                        >
                          <Check className="w-4 h-4 text-[#B69A68] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="coach-prog-anim flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-2">
                    <Link
                      to={`/portfolio/coach-demo/coaching/${program.id}`}
                      className="coach-btn-primary w-full sm:w-auto justify-center px-6 sm:px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-medium rounded-sm inline-flex items-center gap-2.5"
                    >
                      <span>View Full Program Details</span>
                      <ArrowRight className="w-4 h-4 text-[#B69A68]" />
                    </Link>
                    <Link
                      to={`/portfolio/coach-demo/book?program=${program.id}`}
                      className="coach-btn-outline w-full sm:w-auto text-center px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium rounded-sm"
                    >
                      Request Discovery Call
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
