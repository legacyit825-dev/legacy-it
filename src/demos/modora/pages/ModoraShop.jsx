import React, { useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuSearch, LuSlidersHorizontal, LuX } from "react-icons/lu";
import { modoraProducts } from "../data/products";
import ModoraProductCard from "../components/ModoraProductCard";
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
} from "../animations/gsapConfig";

const CATEGORIES = ["All", "Clothing", "Accessories", "Footwear", "Lifestyle"];

export default function ModoraShop() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState("featured");

  const shopRef = useRef(null);
  const gridRef = useRef(null);
  const emptyRef = useRef(null);

  const rawCategory = searchParams.get("category") || "All";
  const selectedCategory = CATEGORIES.includes(rawCategory)
    ? rawCategory
    : "All";
  const collectionFilter = searchParams.get("filter") || "all";
  const searchQuery = searchParams.get("q") || "";

  const updateUrlParams = (nextCategory, nextFilter, nextQuery) => {
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "All") params.set("category", nextCategory);
    if (nextFilter && nextFilter !== "all") params.set("filter", nextFilter);
    if (nextQuery && nextQuery.trim()) params.set("q", nextQuery);
    setSearchParams(params, { replace: true });
  };

  const handleCategoryChange = (cat) => {
    updateUrlParams(cat, collectionFilter, searchQuery);
  };

  const handleCollectionChange = (filter) => {
    updateUrlParams(selectedCategory, filter, searchQuery);
  };

  const handleSearchChange = (val) => {
    updateUrlParams(selectedCategory, collectionFilter, val);
  };

  const resetFilters = () => {
    setSortBy("featured");
    setSearchParams({}, { replace: true });
  };

  const q = searchQuery.trim().toLowerCase();
  const baseFiltered = modoraProducts.filter((product) => {
    if (selectedCategory !== "All" && product.category !== selectedCategory) {
      return false;
    }
    if (collectionFilter === "new" && !product.isNewArrival) {
      return false;
    }
    if (collectionFilter === "featured" && !product.isFeatured) {
      return false;
    }
    if (q) {
      const translatedName = t(`modoraDemo.products.${product.id}.name`, product.name);
      const translatedDesc = t(
        `modoraDemo.products.${product.id}.description`,
        product.description
      );
      const haystack =
        `${product.name} ${translatedName} ${product.category} ${product.description} ${translatedDesc}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const filteredProducts =
    sortBy === "price-asc"
      ? [...baseFiltered].sort((a, b) => a.price - b.price)
      : sortBy === "price-desc"
      ? [...baseFiltered].sort((a, b) => b.price - a.price)
      : sortBy === "newest"
      ? [...baseFiltered].sort(
          (a, b) => Number(b.isNewArrival) - Number(a.isNewArrival)
        )
      : baseFiltered;

  const pageHeading =
    collectionFilter === "new"
      ? t("modoraDemo.shop.newArrivals", "New Arrivals")
      : collectionFilter === "featured"
      ? t("modoraDemo.shop.signatureCollections", "Signature Collections")
      : selectedCategory !== "All"
      ? t(`modoraDemo.categories.${selectedCategory}`, selectedCategory)
      : t("modoraDemo.shop.allProducts", "All Products");

  // Header & filter bar initial entrance
  useLayoutEffect(() => {
    const root = shopRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".modora-shop-chrome", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Product grid staggered reveal on filter / sort changes (instant while typing search)
  useLayoutEffect(() => {
    const grid = gridRef.current;
    const empty = emptyRef.current;
    const mm = gsap.matchMedia();

    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      if (grid) {
        const cards = grid.querySelectorAll(".modora-product-card");
        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: { amount: 0.35, from: "start" },
              ease: MODORA_EASE.editorial,
              clearProps: "transform,opacity",
            }
          );
        }
      } else if (empty) {
        gsap.fromTo(
          empty,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: MODORA_EASE.editorial,
            clearProps: "transform,opacity",
          }
        );
      }
    });

    return () => mm.revert();
  }, [selectedCategory, collectionFilter, sortBy, filteredProducts.length]);

  return (
    <div ref={shopRef} className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      {/* Page Title */}
      <div className="modora-shop-chrome border-b border-[#E6DFD3] pb-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-2">
            {t("modoraDemo.shop.eyebrow", "MODORA Catalog")}
          </p>
          <h1 className="modora-serif text-3xl sm:text-5xl font-medium text-[#161513]">
            {pageHeading}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#6C665D]">
          {t("modoraDemo.shop.showing", "Showing")}{" "}
          <strong className="text-[#161513]">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1
            ? t("modoraDemo.shop.piece", "piece")
            : t("modoraDemo.shop.pieces", "pieces")}
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="modora-shop-chrome flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] font-medium transition-all duration-200 active:scale-95 cursor-pointer border ${
                  active
                    ? "bg-[#161513] text-[#FAF8F5] border-[#161513]"
                    : "bg-transparent text-[#6C665D] border-[#DFD7C9] hover:border-[#161513] hover:text-[#161513]"
                }`}
              >
                {t(`modoraDemo.categories.${cat}`, cat)}
              </button>
            );
          })}

          {collectionFilter !== "all" && (
            <button
              type="button"
              onClick={() => handleCollectionChange("all")}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs bg-[#EFEAE2] text-[#161513] border border-[#D4C9B8] cursor-pointer active:scale-95"
            >
              <span>
                {collectionFilter === "new"
                  ? t("modoraDemo.shop.newArrivals", "New Arrivals")
                  : t("modoraDemo.shop.signatureEdit", "Signature Edit")}
              </span>
              <LuX className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <LuSearch className="w-4 h-4 text-[#6C665D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t("modoraDemo.shop.searchPlaceholder", "Search products...")}
              className="modora-input pl-9 pr-8 py-2 text-sm w-full sm:w-56"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6C665D] hover:text-[#161513] cursor-pointer"
              >
                <LuX className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex items-center">
            <LuSlidersHorizontal className="w-3.5 h-3.5 text-[#6C665D] absolute left-3 pointer-events-none" />
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="modora-input pl-8 pr-8 py-2 text-sm cursor-pointer appearance-none bg-white"
            >
              <option value="featured">
                {t("modoraDemo.shop.sortFeatured", "Sort: Featured")}
              </option>
              <option value="newest">
                {t("modoraDemo.shop.sortNewest", "Sort: Newest")}
              </option>
              <option value="price-asc">
                {t("modoraDemo.shop.sortLowHigh", "Price: Low to High")}
              </option>
              <option value="price-desc">
                {t("modoraDemo.shop.sortHighLow", "Price: High to Low")}
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10"
        >
          {filteredProducts.map((product) => (
            <ModoraProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div
          ref={emptyRef}
          className="bg-[#F2EDE5] border border-[#E6DFD3] py-16 px-6 text-center max-w-lg mx-auto my-8"
        >
          <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-2">
            {t("modoraDemo.shop.noMatchTitle", "No matching pieces found")}
          </h2>
          <p className="text-sm text-[#6C665D] mb-6">
            {t(
              "modoraDemo.shop.noMatchDesc",
              "Try adjusting your category filter or clearing your search query."
            )}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="modora-btn-primary px-6 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer active:scale-95"
          >
            {t("modoraDemo.shop.resetFilters", "Reset Filters")}
          </button>
        </div>
      )}
    </div>
  );
}
