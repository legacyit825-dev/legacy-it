import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import {
  modoraCategories,
  modoraMedia,
  modoraProducts,
} from "../data/products";
import ModoraProductCard from "../components/ModoraProductCard";

export default function ModoraHome() {
  const { t } = useTranslation();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const newArrivals = modoraProducts.filter((p) => p.isNewArrival).slice(0, 4);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  return (
    <div className="w-full">
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section className="relative w-full min-h-[76vh] lg:min-h-[82vh] flex items-end sm:items-center overflow-hidden bg-[#EAE3D7]">
        <img
          src={modoraMedia.heroEditorial}
          alt="MODORA Everyday Essentials"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Soft Editorial Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(22,21,19,0.58) 0%, rgba(22,21,19,0.28) 55%, rgba(22,21,19,0.08) 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-xl text-[#FAF8F5] modora-animate-in">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#E6DFD3] mb-4 font-medium">
              {t("modoraDemo.home.heroEyebrow", "MODORA — AUTUMN / WINTER EDITION")}
            </p>
            <h1 className="modora-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight mb-5">
              {t("modoraDemo.home.heroTitle", "Everyday Essentials. Elevated.")}
            </h1>
            <p className="text-sm sm:text-base text-[#FAF8F5]/90 leading-relaxed max-w-md mb-8 font-light">
              {t(
                "modoraDemo.home.heroDesc",
                "Discover thoughtfully selected pieces designed for modern living."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/portfolio/ecommerce-demo/shop"
                className="inline-flex items-center gap-2.5 bg-[#FAF8F5] text-[#161513] hover:bg-[#EFEAE2] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <span>{t("modoraDemo.home.shopCollection", "Shop Collection")}</span>
                <LuArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portfolio/ecommerce-demo/shop?filter=new"
                className="inline-flex items-center gap-2 border border-[#FAF8F5]/70 text-[#FAF8F5] hover:bg-[#FAF8F5]/15 px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors"
              >
                <span>{t("modoraDemo.home.newArrivals", "New Arrivals")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FEATURED CATEGORIES
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-2">
              {t("modoraDemo.home.catEyebrow", "Curated Departments")}
            </p>
            <h2 className="modora-serif text-3xl sm:text-4xl font-medium text-[#161513]">
              {t("modoraDemo.home.catHeading", "Shop by Category")}
            </h2>
          </div>
          <Link
            to="/portfolio/ecommerce-demo/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#161513] hover:text-[#6C665D] border-b border-[#161513] pb-0.5 self-start sm:self-auto"
          >
            <span>{t("modoraDemo.home.exploreAll", "Explore All")}</span>
            <LuArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                className="group block"
              >
                <div className="relative aspect-[3/4] bg-[#F2EDE5] overflow-hidden mb-3.5">
                  <img
                    src={cat.image}
                    alt={label}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161513]/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#FAF8F5]">
                    <span className="modora-serif text-2xl font-medium">
                      {label}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#FAF8F5]/20 backdrop-blur-xs flex items-center justify-center group-hover:bg-[#FAF8F5] group-hover:text-[#161513] transition-colors">
                      <LuArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#6C665D] leading-relaxed">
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
      <section className="bg-[#F4F0EA] border-y border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-2">
                {t("modoraDemo.home.newEyebrow", "Just Landed")}
              </p>
              <h2 className="modora-serif text-3xl sm:text-4xl font-medium text-[#161513]">
                {t("modoraDemo.home.newArrivals", "New Arrivals")}
              </h2>
            </div>
            <Link
              to="/portfolio/ecommerce-demo/shop?filter=new"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#161513] hover:text-[#6C665D] border-b border-[#161513] pb-0.5 self-start sm:self-auto"
            >
              <span>{t("modoraDemo.home.viewNewArrivals", "View New Arrivals")}</span>
              <LuArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {newArrivals.map((product) => (
              <ModoraProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          FEATURED COLLECTION EDITORIAL SECTION
          ===================================================================== */}
      <section className="relative w-full min-h-[540px] flex items-center overflow-hidden">
        <img
          src={modoraMedia.collectionEditorial}
          alt="Designed for Everyday Living"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,21,19,0.22) 0%, rgba(22,21,19,0.58) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-20 text-center text-[#FAF8F5]">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#E6DFD3] mb-3">
            {t("modoraDemo.home.featuredEyebrow", "The Signature Edit")}
          </p>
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
            className="inline-flex items-center gap-2 bg-[#FAF8F5] text-[#161513] hover:bg-[#EFEAE2] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
          >
            <span>{t("modoraDemo.home.exploreSignature", "Explore Signature Edit")}</span>
            <LuArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* =====================================================================
          PROMOTIONAL BANNER
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#F2EDE5] border border-[#E6DFD3] overflow-hidden">
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px]">
            <img
              src={modoraMedia.promoLifestyle}
              alt="Find Your Everyday Favorites"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-3">
              {t("modoraDemo.home.promoEyebrow", "Seasonal Curation")}
            </p>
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
                className="modora-btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold"
              >
                <span>{t("modoraDemo.home.browseAll", "Browse All Pieces")}</span>
                <LuArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          NEWSLETTER SUBSCRIPTION
          ===================================================================== */}
      <section className="border-t border-[#E6DFD3] bg-[#FAF8F5]">
        <div className="max-w-2xl mx-auto px-4 sm:px-8 py-16 sm:py-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-2">
            {t("modoraDemo.home.journalEyebrow", "The MODORA Journal")}
          </p>
          <h2 className="modora-serif text-3xl sm:text-4xl font-medium text-[#161513] mb-3">
            {t("modoraDemo.home.newsletterHeading", "Stay in the Loop.")}
          </h2>
          <p className="text-sm text-[#6C665D] leading-relaxed mb-8">
            {t(
              "modoraDemo.home.newsletterDesc",
              "Be the first to discover limited releases, seasonal lookbooks, and quiet craftsmanship stories."
            )}
          </p>

          {newsletterDone ? (
            <div className="inline-flex items-center gap-2 bg-[#F2EDE5] border border-[#D4C9B8] px-5 py-3.5 text-xs text-[#161513]">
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
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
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
                className="modora-btn-primary px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
              >
                {t("modoraDemo.home.subscribe", "Subscribe")}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
