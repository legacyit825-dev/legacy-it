import React, { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowLeft as ArrowLeft,
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachArticles } from "../data/coachData";

export default function CoachResourceDetail() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const articleRef = useRef(null);

  const article =
    coachArticles.find((a) => a.slug === slug) || coachArticles[0];
  const relatedArticles = coachArticles.filter((a) => a.slug !== article.slug).slice(0, 2);

  useEffect(() => {
    if (!articleRef.current || coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".coach-article-fade", {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: COACH_EASE.reveal,
        clearProps: "transform",
      });
    }, articleRef);

    return () => ctx.revert();
  }, [article.slug]);

  return (
    <div ref={articleRef} className="w-full overflow-x-clip bg-[#F7F4EE]">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
        <Link
          to="/portfolio/coach-demo/resources"
          className="coach-article-fade inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#77736D] hover:text-[#22211F] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Resources</span>
        </Link>

        <header className="space-y-5 mb-10">
          <div className="coach-article-fade flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#77736D]">
            <span className="text-[#B69A68] font-semibold">
              {t(`coachDemo.articlesList.${article.slug}.category`, article.category)}
            </span>
            <span>·</span>
            <span>{t(`coachDemo.articlesList.${article.slug}.date`, article.date)}</span>
            <span>·</span>
            <span>{t(`coachDemo.articlesList.${article.slug}.readTime`, article.readTime)}</span>
          </div>
          <h1 className="coach-article-fade coach-serif text-3xl sm:text-5xl font-medium text-[#22211F] leading-[1.12]">
            {t(`coachDemo.articlesList.${article.slug}.title`, article.title)}
          </h1>
          <p className="coach-article-fade text-lg text-[#77736D] leading-relaxed">
            {t(`coachDemo.articlesList.${article.slug}.excerpt`, article.excerpt)}
          </p>
        </header>

        <div className="coach-article-fade aspect-[16/9] overflow-hidden rounded-sm border border-[#E9E2D7] bg-[#E9E2D7]/40 mb-12">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="coach-article-fade bg-[#FFFFFF] border border-[#E9E2D7] p-8 sm:p-12 rounded-sm space-y-6 text-base sm:text-[17px] text-[#22211F]/90 leading-[1.85]">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Inline Discovery Call Invitation */}
        <div className="coach-article-fade mt-12 bg-[#22211F] text-[#F7F4EE] p-8 sm:p-10 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#B69A68]">
              Reflect &amp; Apply
            </p>
            <h2 className="coach-serif text-2xl sm:text-3xl font-medium text-white">
              Ready to Translate Clarity Into Action?
            </h2>
          </div>
          <Link
            to="/portfolio/coach-demo/book"
            className="coach-btn-gold px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold rounded-sm shrink-0 inline-flex items-center gap-2"
          >
            <span>Book a Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-[#FFFFFF] border-t border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="coach-serif text-3xl font-medium text-[#22211F] mb-8">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/portfolio/coach-demo/resources/${rel.slug}`}
                className="group bg-[#F7F4EE]/60 border border-[#E9E2D7] hover:border-[#B69A68] rounded-sm p-6 flex flex-col sm:flex-row gap-6 transition-colors"
              >
                <div className="sm:w-44 aspect-[16/10] sm:aspect-square overflow-hidden rounded-sm shrink-0">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2 flex flex-col justify-center">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#B69A68] font-semibold">
                    {t(`coachDemo.articlesList.${rel.slug}.category`, rel.category)} ·{" "}
                    {t(`coachDemo.articlesList.${rel.slug}.readTime`, rel.readTime)}
                  </span>
                  <h3 className="coach-serif text-2xl font-medium text-[#22211F] group-hover:text-[#B69A68] transition-colors">
                    {t(`coachDemo.articlesList.${rel.slug}.title`, rel.title)}
                  </h3>
                  <p className="text-sm text-[#77736D] line-clamp-2">
                    {t(`coachDemo.articlesList.${rel.slug}.excerpt`, rel.excerpt)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
