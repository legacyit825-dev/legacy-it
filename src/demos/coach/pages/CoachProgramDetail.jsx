import React, { useLayoutEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowLeft as ArrowLeft,
  LuArrowRight as ArrowRight,
  LuCircleCheck as CheckCircle2,
  LuChevronDown as ChevronDown,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachPrograms } from "../data/coachData";

export default function CoachProgramDetail() {
  const { t } = useTranslation();
  const { programId } = useParams();
  const rootRef = useRef(null);
  const program =
    coachPrograms.find((p) => p.id === programId) || coachPrograms[0];

  const [faqState, setFaqState] = useState({ id: program.id, idx: 0 });
  const openFaq = faqState.id === program.id ? faqState.idx : 0;

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (!rootRef.current || coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".coach-detail-section").forEach((section) => {
        const items = section.querySelectorAll(".coach-detail-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.7,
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
  }, [program.id]);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* Program Hero */}
      <section className="coach-detail-section pt-12 pb-16 md:pt-16 md:pb-24 bg-[#F7F4EE] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio/coach-demo/coaching"
            className="coach-detail-item inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#77736D] hover:text-[#22211F] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Coaching Programs</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="coach-detail-item text-[11px] uppercase tracking-[0.24em] text-[#B69A68] font-semibold">
                {t(`coachDemo.programs.${program.id}.shortLabel`, program.shortLabel)} ·{" "}
                {t(`coachDemo.programs.${program.id}.duration`, program.duration)}
              </p>
              <h1 className="coach-detail-item coach-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#22211F] leading-[1.08]">
                {t(`coachDemo.programs.${program.id}.title`, program.title)}
              </h1>
              <p className="coach-detail-item text-base sm:text-lg text-[#77736D] leading-relaxed max-w-2xl">
                {t(`coachDemo.programs.${program.id}.summary`, program.summary)}
              </p>
              <div className="coach-detail-item flex flex-wrap gap-4 pt-2">
                <Link
                  to={`/portfolio/coach-demo/book?program=${program.id}`}
                  className="coach-btn-primary px-8 py-4 text-xs uppercase tracking-[0.14em] font-medium rounded-sm inline-flex items-center gap-2.5"
                >
                  <span>Book a Discovery Call</span>
                  <ArrowRight className="w-4 h-4 text-[#B69A68]" />
                </Link>
              </div>
            </div>

            <div className="coach-detail-item lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#E9E2D7] bg-[#FFFFFF]">
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who It Is For & Challenges Solved */}
      <section className="coach-detail-section py-20 bg-[#FFFFFF] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="coach-detail-item bg-[#F7F4EE]/70 border border-[#E9E2D7] p-8 sm:p-10 rounded-sm space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B69A68] font-semibold">
              Who It Is Designed For
            </p>
            <ul className="space-y-4">
              {program.whoItIsFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#22211F]">
                  <CheckCircle2 className="w-5 h-5 text-[#B69A68] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="coach-detail-item bg-[#F7F4EE]/70 border border-[#E9E2D7] p-8 sm:p-10 rounded-sm space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B69A68] font-semibold">
              Challenges Addressed
            </p>
            <ul className="space-y-4">
              {program.challenges.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#77736D]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B69A68] shrink-0 mt-2.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Coaching Approach & Illustrative Session Structure */}
      <section className="coach-detail-section py-20 bg-[#F7F4EE] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="coach-detail-item text-[11px] uppercase tracking-[0.24em] text-[#B69A68] font-semibold">
              Coaching Approach &amp; Session Arc
            </p>
            <h2 className="coach-detail-item coach-serif text-3xl sm:text-4xl font-medium text-[#22211F]">
              How We Work Together Over {program.duration}
            </h2>
            <p className="coach-detail-item text-base text-[#77736D] leading-relaxed">
              {program.approach}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {program.sessionStructure.map((stage) => (
              <div
                key={stage.step}
                className="coach-detail-item bg-[#FFFFFF] border border-[#E9E2D7] p-7 rounded-sm space-y-3"
              >
                <span className="coach-serif text-2xl text-[#B69A68] block">{stage.step}</span>
                <h3 className="coach-serif text-xl font-medium text-[#22211F]">
                  {stage.phase}
                </h3>
                <p className="text-sm text-[#77736D] leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>

          {/* Included Summary */}
          <div className="coach-detail-item bg-[#FFFFFF] border border-[#E9E2D7] p-8 sm:p-10 rounded-sm">
            <h3 className="coach-serif text-2xl font-medium text-[#22211F] mb-5">
              Included in This Concept Program
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {program.included.map((inc) => (
                <div key={inc} className="flex items-start gap-3 text-sm text-[#77736D]">
                  <CheckCircle2 className="w-4 h-4 text-[#B69A68] shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Program FAQ & Booking Strip */}
      <section className="coach-detail-section py-20 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <p className="coach-detail-item text-[11px] uppercase tracking-[0.24em] text-[#B69A68] font-semibold">
              Common Questions
            </p>
            <h2 className="coach-detail-item coach-serif text-3xl sm:text-4xl font-medium text-[#22211F]">
              Program Details &amp; Format FAQ
            </h2>
          </div>

          <div className="coach-detail-item space-y-3">
            {program.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="border border-[#E9E2D7] rounded-sm bg-[#F7F4EE]/50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setFaqState({ id: program.id, idx: isOpen ? -1 : idx })
                    }
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="coach-serif text-xl font-medium text-[#22211F]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#77736D] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#B69A68]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#77736D] leading-relaxed border-t border-[#E9E2D7]/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="coach-detail-item bg-[#22211F] text-[#F7F4EE] p-8 sm:p-10 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#B69A68]">
                Next Step
              </p>
              <h3 className="coach-serif text-2xl sm:text-3xl font-medium text-white">
                Explore {program.title} on a Discovery Call
              </h3>
            </div>
            <Link
              to={`/portfolio/coach-demo/book?program=${program.id}`}
              className="coach-btn-gold px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold rounded-sm shrink-0 inline-flex items-center gap-2"
            >
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
