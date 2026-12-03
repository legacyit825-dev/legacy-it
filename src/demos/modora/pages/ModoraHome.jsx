import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowDown, LuArrowRight, LuCheck } from "react-icons/lu";
import {
  modoraCategories,
  modoraMedia,
  modoraProducts,
} from "../data/products";
import ModoraProductCard from "../components/ModoraProductCard";
import SplitWordsText from "../animations/SplitWordsText";
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
  MODORA_TIMING,
} from "../animations/gsapConfig";

export default function ModoraHome() {
  const { t } = useTranslation();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const homeRef = useRef(null);
  const heroMediaWrapRef = useRef(null);
  const heroImgRef = useRef(null);
  const heroScrollCueRef = useRef(null);
  const featuredImgRef = useRef(null);
  const promoImgRef = useRef(null);

  const newArrivals = modoraProducts.filter((p) => p.isNewArrival).slice(0, 4);

  useLayoutEffect(() => {
    const root = homeRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    // Shared motion choreography for all viewports without reduced-motion preference
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        /* 1. HERO TIMELINE (~1.5s editorial sequence) */
        const heroTl = gsap.timeline({
          defaults: { ease: MODORA_EASE.editorial },
        });

        heroTl
          .fromTo(
            heroMediaWrapRef.current,
            { clipPath: "inset(5% 3% 5% 3%)", opacity: 0.75 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.15,
              ease: MODORA_EASE.image,
              clearProps: "clipPath,opacity",
            },
            0
          )
          .fromTo(
            heroImgRef.current,
            { scale: 1.1 },
            {
              scale: 1,
              duration: MODORA_TIMING.hero,
              ease: MODORA_EASE.image,
              clearProps: "transform",
            },
            0
          )
          .from(
            ".modora-hero-eyebrow",
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
              clearProps: "transform,opacity",
            },
            0.22
          )
          .from(
            ".modora-hero-word",
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.85,
              stagger: 0.075,
              ease: MODORA_EASE.reveal,
              clearProps: "transform,opacity",
            },
            0.34
          )
          .from(
            ".modora-hero-desc",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.68
          )
          .from(
            ".modora-hero-cta",
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            0.84
          );

        // Subtle continuous floating cue on desktop hero corner
        if (heroScrollCueRef.current) {
          heroTl.from(
            heroScrollCueRef.current,
            { opacity: 0, y: 10, duration: 0.5, clearProps: "opacity" },
            1.0
          );
          gsap.to(heroScrollCueRef.current, {
            y: -6,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.4,
          });
        }

        /* 2. CATEGORIES SECTION */
        gsap.from(".modora-cat-header > *", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".modora-cat-section",
            start: "top 82%",
            once: true,
          },
        });

        const catCards = gsap.utils.toArray(".modora-cat-card");
        if (catCards.length) {
          const catTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".modora-cat-grid",
              start: "top 82%",
              once: true,
            },
          });

          catTl
            .fromTo(
              ".modora-cat-media",
              { clipPath: "inset(0% 0% 100% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.9,
                stagger: 0.1,
                ease: MODORA_EASE.image,
                clearProps: "clipPath",
              },
              0
            )
            .from(
              ".modora-cat-img",
              {
                scale: 1.12,
                duration: 1.05,
                stagger: 0.1,
                ease: MODORA_EASE.image,
                clearProps: "transform",
              },
              0
            )
            .from(
              ".modora-cat-title",
              {
                y: 16,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: MODORA_EASE.editorial,
                clearProps: "transform,opacity",
              },
              0.28
            );
        }

        /* 3. NEW ARRIVALS SEQUENTIAL STAGGER */
        gsap.from(".modora-arrivals-header > *", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".modora-arrivals-section",
            start: "top 82%",
            once: true,
          },
        });

        const arrivalCards = gsap.utils.toArray(
          ".modora-arrivals-grid .modora-product-card"
        );
        if (arrivalCards.length) {
          const arrTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".modora-arrivals-grid",
              start: "top 82%",
              once: true,
            },
          });

          arrTl
            .fromTo(
              ".modora-arrivals-grid .modora-card-media",
              { opacity: 0, y: 24 },
              {
                opacity: 1,
                y: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: MODORA_EASE.editorial,
                clearProps: "transform,opacity",
              },
              0
            )
            .from(
              ".modora-arrivals-grid .modora-card-media img:first-child",
              {
                scale: 1.09,
                duration: 0.95,
                stagger: 0.1,
                ease: MODORA_EASE.image,
                clearProps: "transform",
              },
              0
            )
            .from(
              ".modora-arrivals-grid .modora-card-info",
              {
                y: 14,
                opacity: 0,
                duration: 0.55,
                stagger: 0.1,
                ease: MODORA_EASE.editorial,
                clearProps: "transform,opacity",
              },
              0.18
            );
        }

        /* 4. FEATURED COLLECTION EDITORIAL SECTION */
        gsap.from(".modora-featured-copy > *", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.11,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".modora-featured-section",
            start: "top 75%",
            once: true,
          },
        });

        /* 5. PROMOTIONAL BANNER */
        const promoTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".modora-promo-section",
            start: "top 80%",
            once: true,
          },
        });

        promoTl
          .from(
            promoImgRef.current,
            {
              scale: 1.12,
              opacity: 0.8,
              duration: 1.25,
              ease: MODORA_EASE.image,
              clearProps: "transform,opacity",
            },
            0
          )
          .from(
            ".modora-promo-copy > *",
            {
              y: 22,
              opacity: 0,
              duration: 0.68,
              stagger: 0.1,
              ease: MODORA_EASE.editorial,
              clearProps: "transform,opacity",
            },
            0.14
          );

        /* 6. NEWSLETTER SECTION */
        const newsTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".modora-newsletter-section",
            start: "top 84%",
            once: true,
          },
        });

        newsTl
          .from(
            ".modora-newsletter-rule",
            {
              scaleX: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: MODORA_EASE.editorial,
              clearProps: "transform",
            },
            0
          )
          .from(
            ".modora-newsletter-item",
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              stagger: 0.09,
              ease: MODORA_EASE.editorial,
              clearProps: "transform,opacity",
            },
            0.12
          );
      }, root);

      return () => ctx.revert();
    });

    // Desktop-only scrubbed parallax for editorial sections (disabled on mobile/touch)
    mm.add(MODORA_MM_QUERIES.desktop, () => {
      const ctx = gsap.context(() => {
        if (featuredImgRef.current) {
          gsap.fromTo(
            featuredImgRef.current,
            { yPercent: -7, scale: 1.14 },
            {
              yPercent: 7,
              scale: 1.14,
              ease: "none",
              scrollTrigger: {
                trigger: ".modora-featured-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  return (
    <div ref={homeRef} className="w-full">
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section className="relative w-full min-h-[76vh] lg:min-h-[82vh] flex items-end sm:items-center overflow-hidden bg-[#EAE3D7]">
        <div
          ref={heroMediaWrapRef}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          <img
            ref={heroImgRef}
            src={modoraMedia.heroEditorial}
            alt="MODORA Everyday Essentials"
            className="w-full h-full object-cover object-center will-change-transform"
          />
        </div>

        {/* Soft Editorial Scrim */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(22,21,19,0.58) 0%, rgba(22,21,19,0.28) 55%, rgba(22,21,19,0.08) 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-xl text-[#FAF8F5]">
            <p className="modora-hero-eyebrow text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#E6DFD3] mb-4 font-medium">
              {t("modoraDemo.home.heroEyebrow", "MODORA — AUTUMN / WINTER EDITION")}
            </p>
            <h1 className="modora-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight mb-5">
              <SplitWordsText
                text={t("modoraDemo.home.heroTitle", "Everyday Apparel, Footwear & Home Objects.")}
                wordClassName="modora-hero-word"
              />
            </h1>
            <p className="modora-hero-desc text-sm sm:text-base text-[#FAF8F5]/90 leading-relaxed max-w-md mb-8 font-light">
              {t(
                "modoraDemo.home.heroDesc",
                "Discover thoughtfully selected pieces designed for modern living."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/portfolio/ecommerce-demo/shop"
                className="modora-hero-cta group inline-flex items-center gap-2.5 bg-[#FAF8F5] text-[#161513] hover:bg-[#EFEAE2] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 active:scale-[0.98]"
              >
                <span>{t("modoraDemo.home.shopCollection", "Shop Collection")}</span>
                <LuArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/portfolio/ecommerce-demo/shop?filter=new"
                className="modora-hero-cta inline-flex items-center gap-2 border border-[#FAF8F5]/70 text-[#FAF8F5] hover:bg-[#FAF8F5]/15 px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 active:scale-[0.98]"
              >
                <span>{t("modoraDemo.home.newArrivals", "New Arrivals")}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Floating Scroll Accent (Desktop only) */}
        <a
          ref={heroScrollCueRef}
          href="#modora-categories"
          aria-label="Scroll to categories"
          className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full border border-[#FAF8F5]/45 bg-[#161513]/25 backdrop-blur-xs text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#161513] transition-colors absolute bottom-8 right-8 z-10"
        >
          <LuArrowDown className="w-4 h-4" />
        </a>
      </section>

      {/* =====================================================================
          FEATURED CATEGORIES
          ===================================================================== */}
      <section
        id="modora-categories"
        className="modora-cat-section max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24"
      >
        <div className="modora-cat-header flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2 className="modora-serif text-3xl sm:text-4xl font-medium text-[#161513]">
              {t("modoraDemo.home.catHeading", "Shop by Category")}
            </h2>
          </div>
          <Link
            to="/portfolio/ecommerce-demo/shop"
            className="modora-nav-link inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#161513] hover:text-[#6C665D] pb-1 self-start sm:self-auto group"
          >
            <span>{t("modoraDemo.home.exploreAll", "Explore All")}</span>
            <LuArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="modora-cat-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {modoraCategories.map((cat) => {
            const label = t(`modoraDemo.categories.${cat.id}`, cat.label);
            const subtitle = t(
              `modoraDemo.categories.subtitles.${cat.id}`,
              cat.subtitle
            );
            return (
              <Link
                key={cat.id}
                to={`/portfolio/ecommerce-demo/shop?category=${encodeURIComponent(cat.id)}`}
                className="modora-cat-card group block"
              >
                <div className="modora-cat-media relative aspect-[3/4] bg-[#F2EDE5] overflow-hidden mb-3.5">
                  <img
                    src={cat.image}
                    alt={label}
                    loading="lazy"
                    className="modora-cat-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161513]/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                  <div className="modora-cat-title absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#FAF8F5]">
                    <span className="modora-serif text-2xl font-medium">
                      {label}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#FAF8F5]/20 backdrop-blur-xs flex items-center justify-center group-hover:bg-[#FAF8F5] group-hover:text-[#161513] transition-all duration-300 group-hover:translate-x-0.5">
                      <LuArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <p className="modora-cat-title text-xs text-[#6C665D] leading-relaxed">
                  {subtitle}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          NEW ARRIVALS
          ===================================================================== */}
      <section className="modora-arrivals-section bg-[#F4F0EA] border-y border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="modora-arrivals-header flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <h2 className="modora-serif text-3xl sm:text-4xl font-medium text-[#161513]">
                {t("modoraDemo.home.newArrivals", "New Arrivals")}
              </h2>
            </div>
            <Link
              to="/portfolio/ecommerce-demo/shop?filter=new"
              className="modora-nav-link inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#161513] hover:text-[#6C665D] pb-1 self-start sm:self-auto group"
            >
              <span>{t("modoraDemo.home.viewNewArrivals", "View New Arrivals")}</span>
              <LuArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="modora-arrivals-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {newArrivals.map((product) => (
              <ModoraProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          FEATURED COLLECTION EDITORIAL SECTION
          ===================================================================== */}
      <section className="modora-featured-section relative w-full min-h-[540px] flex items-center overflow-hidden">
        <img
          ref={featuredImgRef}
          src={modoraMedia.collectionEditorial}
          alt="Designed for Everyday Living"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,21,19,0.22) 0%, rgba(22,21,19,0.58) 100%)",
          }}
        />
        <div className="modora-featured-copy relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-20 text-center text-[#FAF8F5]">
          <h2 className="modora-serif text-4xl sm:text-5xl lg:text-6xl font-medium max-w-2xl mx-auto leading-tight mb-5">
            {t("modoraDemo.home.featuredHeading", "Designed for Everyday Living.")}
          </h2>
          <p className="text-sm sm:text-base text-[#FAF8F5]/85 max-w-lg mx-auto mb-8 font-light leading-relaxed">
            {t(
              "modoraDemo.home.featuredDesc",
              "Calm silhouettes, natural textures, and enduring objects made for daily routines at home and in motion."
            )}
          </p>
          <Link
            to="/portfolio/ecommerce-demo/shop?filter=featured"
            className="group inline-flex items-center gap-2 bg-[#FAF8F5] text-[#161513] hover:bg-[#EFEAE2] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 active:scale-[0.98]"
          >
            <span>{t("modoraDemo.home.exploreSignature", "Explore Signature Edit")}</span>
            <LuArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* =====================================================================
          PROMOTIONAL BANNER
          ===================================================================== */}
      <section className="modora-promo-section max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#F2EDE5] border border-[#E6DFD3] overflow-hidden">
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] overflow-hidden">
            <img
              ref={promoImgRef}
              src={modoraMedia.promoLifestyle}
              alt="Find Your Everyday Favorites"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover will-change-transform"
            />
          </div>
          <div className="modora-promo-copy lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <h2 className="modora-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#161513] leading-tight mb-4">
              {t("modoraDemo.home.promoHeading", "Find Your Everyday Favorites.")}
            </h2>
            <p className="text-sm sm:text-base text-[#5E584F] leading-relaxed mb-8 max-w-md">
              {t(
                "modoraDemo.home.promoDesc",
                "Enjoy complimentary shipping on orders over $200 and explore selected seasonal staples with up to 20% off in our minimalist capsule edit."
              )}
            </p>
            <div>
              <Link
                to="/portfolio/ecommerce-demo/shop"
                className="modora-btn-primary group inline-flex items-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold active:scale-[0.98]"
              >
                <span>{t("modoraDemo.home.browseAll", "Browse All Pieces")}</span>
                <LuArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          NEWSLETTER SUBSCRIPTION
          ===================================================================== */}
      <section className="modora-newsletter-section relative border-t border-[#E6DFD3] bg-[#FAF8F5] overflow-hidden">
        <div className="max-w-2xl mx-auto px-4 sm:px-8 py-16 sm:py-20 text-center">
          <div className="modora-newsletter-rule w-12 h-px bg-[#C7B9A5] mx-auto mb-6 origin-center" />
          <h2 className="modora-newsletter-item modora-serif text-3xl sm:text-4xl font-medium text-[#161513] mb-3">
            {t("modoraDemo.home.newsletterHeading", "Stay in the Loop.")}
          </h2>
          <p className="modora-newsletter-item text-sm text-[#6C665D] leading-relaxed mb-8">
            {t(
              "modoraDemo.home.newsletterDesc",
              "Be the first to discover limited releases, seasonal lookbooks, and quiet craftsmanship stories."
            )}
          </p>

          {newsletterDone ? (
            <div className="modora-newsletter-item inline-flex items-center gap-2 bg-[#F2EDE5] border border-[#D4C9B8] px-5 py-3.5 text-xs text-[#161513]">
              <LuCheck className="w-4 h-4 text-[#8E7B62]" />
              <span>
                {t(
                  "modoraDemo.home.newsletterSuccess",
                  "You are subscribed to the MODORA preview list."
                )}
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="modora-newsletter-item flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t(
                  "modoraDemo.home.emailPlaceholder",
                  "Enter your email address"
                )}
                className="modora-input flex-1 px-4 py-3 text-sm"
              />
              <button
                type="submit"
                className="modora-btn-primary px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer active:scale-[0.98]"
              >
                {t("modoraDemo.home.subscribe", "Subscribe")}
              </button>
            </form>
          )}
          <div className="modora-newsletter-rule w-12 h-px bg-[#C7B9A5] mx-auto mt-10 origin-center" />
        </div>
      </section>
    </div>
  );
}
