import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuPlus } from "react-icons/lu";
import { useModoraCart } from "../context/ModoraCartContext";
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
  prefersReducedMotion,
} from "../animations/gsapConfig";

export default function ModoraProductCard({ product, className = "" }) {
  const { t } = useTranslation();
  const { addItem } = useModoraCart();

  const cardRef = useRef(null);
  const primaryImgRef = useRef(null);
  const secondaryImgRef = useRef(null);
  const quickAddRef = useRef(null);
  const infoRef = useRef(null);
  const hoverTlRef = useRef(null);

  const name = t(`modoraDemo.products.${product.id}.name`, product.name);
  const category = t(`modoraDemo.categories.${product.category}`, product.category);
  const badge = product.badge
    ? t(`modoraDemo.badges.${product.badge}`, product.badge)
    : null;
  const secondaryImage =
    product.images && product.images.length > 1 ? product.images[1] : null;

  useLayoutEffect(() => {
    const card = cardRef.current;
    const primary = primaryImgRef.current;
    const secondary = secondaryImgRef.current;
    const quickAdd = quickAddRef.current;
    const info = infoRef.current;
    if (!card || !primary) return undefined;

    const mm = gsap.matchMedia();

    // Pointer-hover animation strictly for desktop/hover-capable screens
    mm.add(
      `${MODORA_MM_QUERIES.desktop} and (hover: hover)`,
      () => {
        if (quickAdd) {
          gsap.set(quickAdd, { opacity: 0, y: 10 });
        }
        if (secondary) {
          gsap.set(secondary, { opacity: 0, scale: 1.03 });
        }

        const tl = gsap.timeline({
          paused: true,
          defaults: { duration: 0.36, ease: MODORA_EASE.editorial },
        });

        tl.to(primary, { scale: 1.045 }, 0);

        if (secondary) {
          tl.to(secondary, { opacity: 1, scale: 1.045, duration: 0.42 }, 0);
        }

        if (quickAdd) {
          tl.to(
            quickAdd,
            { opacity: 1, y: 0, duration: 0.28, ease: MODORA_EASE.micro },
            0.04
          );
        }

        if (info) {
          tl.to(info, { y: -2, duration: 0.3 }, 0);
        }

        hoverTlRef.current = tl;
        return () => {
          tl.kill();
          hoverTlRef.current = null;
        };
      }
    );

    return () => {
      hoverTlRef.current = null;
      mm.revert();
    };
  }, [secondaryImage]);

  const handleMouseEnter = () => {
    hoverTlRef.current?.play();
  };

  const handleMouseLeave = () => {
    hoverTlRef.current?.reverse();
  };

  const handleQuickAdd = () => {
    addItem(product);

    if (!prefersReducedMotion() && quickAddRef.current) {
      gsap.fromTo(
        quickAddRef.current,
        { scale: 0.96 },
        {
          scale: 1,
          duration: 0.24,
          ease: MODORA_EASE.micro,
          clearProps: "scale",
        }
      );
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className={`modora-product-card group flex flex-col ${className}`}
    >
      {/* Image Container */}
      <div className="modora-card-media relative aspect-[3/4] bg-[#F2EDE5] overflow-hidden mb-4">
        <Link
          to={`/portfolio/ecommerce-demo/product/${product.id}`}
          className="block w-full h-full relative"
        >
          <img
            ref={primaryImgRef}
            src={product.images[0]}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover will-change-transform"
          />
          {secondaryImage && (
            <img
              ref={secondaryImgRef}
              src={secondaryImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="hidden lg:block absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none will-change-transform"
            />
          )}
        </Link>

        {/* Optional NEW / SALE Badge */}
        {badge && (
          <span
            className={`pointer-events-none absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold ${
              product.badge === "SALE"
                ? "bg-[#161513] text-[#FAF8F5]"
                : "bg-[#FAF8F5]/95 text-[#161513] border border-[#E6DFD3]"
            }`}
          >
            {badge}
          </span>
        )}

        {/* Quick Add Button */}
        <button
          ref={quickAddRef}
          type="button"
          onClick={handleQuickAdd}
          className="
            absolute bottom-3 left-3 right-3 z-10
            bg-[#FAF8F5]/95 hover:bg-[#161513] text-[#161513] hover:text-[#FAF8F5]
            border border-[#E6DFD3] hover:border-[#161513]
            py-2.5 px-3 text-[11px] uppercase tracking-[0.14em] font-medium
            flex items-center justify-center gap-1.5
            transition-colors duration-200 cursor-pointer shadow-sm
          "
        >
          <LuPlus className="w-3.5 h-3.5" />
          <span>{t("modoraDemo.card.quickAdd", "Quick Add")}</span>
        </button>
      </div>

      {/* Product Info */}
      <div
        ref={infoRef}
        className="modora-card-info flex flex-col flex-1 justify-between gap-1"
      >
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/portfolio/ecommerce-demo/product/${product.id}`}
            className="text-sm font-medium text-[#161513] hover:text-[#6C665D] transition-colors leading-snug"
          >
            {name}
          </Link>
        </div>

        <div className="flex items-center justify-between text-xs text-[#6C665D]">
          <span>{category}</span>
          <div className="flex items-center gap-2 font-medium text-[#161513]">
            {product.originalPrice && (
              <span className="line-through text-[#9C9489] font-normal">
                ${product.originalPrice}
              </span>
            )}
            <span>${product.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
