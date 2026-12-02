import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuPlus } from "react-icons/lu";
import { useModoraCart } from "../context/ModoraCartContext";

export default function ModoraProductCard({ product }) {
  const { t } = useTranslation();
  const { addItem } = useModoraCart();

  const name = t(`modoraDemo.products.${product.id}.name`, product.name);
  const category = t(`modoraDemo.categories.${product.category}`, product.category);
  const badge = product.badge
    ? t(`modoraDemo.badges.${product.badge}`, product.badge)
    : null;

  return (
    <div className="group flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-[#F2EDE5] overflow-hidden mb-4">
        <Link
          to={`/portfolio/ecommerce-demo/product/${product.id}`}
          className="block w-full h-full"
        >
          <img
            src={product.images[0]}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Optional NEW / SALE Badge */}
        {badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold ${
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
          type="button"
          onClick={() => addItem(product)}
          className="
            absolute bottom-3 left-3 right-3
            bg-[#FAF8F5]/95 hover:bg-[#161513] text-[#161513] hover:text-[#FAF8F5]
            border border-[#E6DFD3] hover:border-[#161513]
            py-2.5 px-3 text-[11px] uppercase tracking-[0.14em] font-medium
            flex items-center justify-center gap-1.5
            opacity-100 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0
            transition-all duration-300 cursor-pointer shadow-sm
          "
        >
          <LuPlus className="w-3.5 h-3.5" />
          <span>{t("modoraDemo.card.quickAdd", "Quick Add")}</span>
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 justify-between gap-1">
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
