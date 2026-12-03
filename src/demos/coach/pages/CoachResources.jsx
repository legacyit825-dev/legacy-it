import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowRight as ArrowRight, LuSearch as Search } from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachArticles } from "../data/coachData";

const CATEGORIES = ["All", "Clarity", "Confidence", "Leadership", "Business"];

export default function CoachResources() {
  const { t } = useTranslation();
  const rootRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const featuredArticle = coachArticles.find((a) => a.featured) || coachArticles[0];

  const filteredArticles = useMemo(() => {
    return coachArticles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  useEffect(() => {
    if (!rootRef.current || coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".coach-res-header", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: COACH_EASE.reveal,
        clearProps: "transform",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* Header */}
      <section className="pt-14 pb-12 md:pt-20 md:pb-16 bg-[#F7F4EE] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h1 className="coach-res-header coach-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#22211F] leading-[1.1] max-w-3xl">
            Quiet Essays on Clarity, Confidence, and Intentional Leadership.
          </h1>
          <p className="coach-res-header text-base sm:text-lg text-[#77736D] max-w-2xl leading-relaxed">
            Illustrative editorial articles demonstrating how personal coaching brands nurture trust
            before a prospective client ever schedules a call.
          </p>
        </div>
      </section>

      {/* Featured Article Highlight */}
      <section className="py-16 bg-[#FFFFFF] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F7F4EE]/70 border border-[#E9E2D7] rounded-sm overflow-hidden">
            <div className="lg:col-span-6 h-full">
              <div className="aspect-[16/10] lg:aspect-[4/3] h-full overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 space-y-5">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                <span className="px-2.5 py-1 bg-[#22211F] text-[#F7F4EE] rounded-sm">
                  Featured Essay
                </span>
                <span className="text-[#B69A68] font-semibold">
                  {t(`coachDemo.articlesList.${featuredArticle.slug}.category`, featuredArticle.category)}
                </span>
                <span className="text-[#77736D]">
                  {t(`coachDemo.articlesList.${featuredArticle.slug}.readTime`, featuredArticle.readTime)}
                </span>
              </div>
              <h2 className="coach-serif text-3xl sm:text-4xl font-medium text-[#22211F] leading-snug">
                {t(`coachDemo.articlesList.${featuredArticle.slug}.title`, featuredArticle.title)}
              </h2>
              <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                {t(`coachDemo.articlesList.${featuredArticle.slug}.excerpt`, featuredArticle.excerpt)}
              </p>
              <Link
                to={`/portfolio/coach-demo/resources/${featuredArticle.slug}`}
                className="coach-btn-primary px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium rounded-sm inline-flex items-center gap-2"
              >
                <span>Read Featured Essay</span>
                <ArrowRight className="w-4 h-4 text-[#B69A68]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Article Grid */}
      <section className="py-16 md:py-24 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E9E2D7]">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-sm border transition-colors ${
                      active
                        ? "bg-[#22211F] text-[#F7F4EE] border-[#22211F]"
                        : "bg-[#FFFFFF] text-[#77736D] border-[#E9E2D7] hover:border-[#B69A68] hover:text-[#22211F]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#77736D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essays..."
                aria-label="Search resources"
                className="coach-input w-full pl-10 pr-4 py-2.5 text-sm rounded-sm"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E9E2D7] p-12 text-center rounded-sm space-y-3">
              <p className="coach-serif text-2xl text-[#22211F]">
                No essays match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="text-xs uppercase tracking-[0.16em] text-[#B69A68] font-semibold underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-[#FFFFFF] border border-[#E9E2D7] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#B69A68] transition-colors"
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
                          {t(`coachDemo.articlesList.${article.slug}.date`, article.date)}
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
                  <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#E9E2D7]/60 mt-2">
                    <span className="text-xs text-[#77736D]">
                      {t(`coachDemo.articlesList.${article.slug}.readTime`, article.readTime)}
                    </span>
                    <Link
                      to={`/portfolio/coach-demo/resources/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#22211F] group-hover:text-[#B69A68] transition-colors pt-3"
                    >
                      <span>{t("coachDemo.resourcesSection.readMore", "Read Article")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
