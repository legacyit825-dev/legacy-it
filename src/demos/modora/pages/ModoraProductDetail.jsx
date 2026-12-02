import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowLeft,
  LuCheck,
  LuMinus,
  LuPlus,
  LuStar,
  LuTruck,
  LuRefreshCw,
} from "react-icons/lu";
import { modoraProducts } from "../data/products";
import { useModoraCart } from "../context/ModoraCartContext";
import ModoraProductCard from "../components/ModoraProductCard";

function ProductDetailContent({ product }) {
  const { t } = useTranslation();
  const { addItem } = useModoraCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0] || "One Size"
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0] || "Default"
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const name = t(`modoraDemo.products.${product.id}.name`, product.name);
  const category = t(`modoraDemo.categories.${product.category}`, product.category);
  const description = t(
    `modoraDemo.products.${product.id}.description`,
    product.description
  );
  const badge = product.badge
    ? t(`modoraDemo.badges.${product.badge}`, product.badge)
    : null;
  const details = t(`modoraDemo.products.${product.id}.details`, {
    returnObjects: true,
    defaultValue: product.details,
  });

  const relatedProducts = modoraProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(
      modoraProducts.filter(
        (p) => p.id !== product.id && p.category !== product.category
      )
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 modora-animate-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-[#6C665D] mb-8 flex-wrap">
        <Link to="/portfolio/ecommerce-demo" className="hover:text-[#161513]">
          {t("modoraDemo.nav.home", "Home")}
        </Link>
        <span>/</span>
        <Link to="/portfolio/ecommerce-demo/shop" className="hover:text-[#161513]">
          {t("modoraDemo.nav.shop", "Shop")}
        </Link>
        <span>/</span>
        <Link
          to={`/portfolio/ecommerce-demo/shop?category=${encodeURIComponent(
            product.category
          )}`}
          className="hover:text-[#161513]"
        >
          {category}
        </Link>
        <span>/</span>
        <span className="text-[#161513] font-medium">{name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-16 border-b border-[#E6DFD3]">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-20 shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`w-16 sm:w-20 aspect-[3/4] bg-[#F2EDE5] overflow-hidden border transition-all cursor-pointer shrink-0 ${
                  selectedImage === idx
                    ? "border-[#161513] opacity-100"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${name} ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Primary Large Image */}
          <div className="flex-1 relative aspect-[3/4] bg-[#F2EDE5] overflow-hidden">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={name}
              className="w-full h-full object-cover"
            />
            {badge && (
              <span
                className={`absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-[0.18em] font-semibold ${
                  product.badge === "SALE"
                    ? "bg-[#161513] text-[#FAF8F5]"
                    : "bg-[#FAF8F5]/95 text-[#161513] border border-[#E6DFD3]"
                }`}
              >
                {badge}
              </span>
            )}
          </div>
        </div>

        {/* Right: Product Info & Controls */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs text-[#8E7B62] uppercase tracking-[0.16em] font-medium mb-2">
            <span>{category}</span>
            <span className="text-[#9C9489]">{product.sku}</span>
          </div>

          <h1 className="modora-serif text-3xl sm:text-4xl font-medium text-[#161513] leading-tight mb-3">
            {name}
          </h1>

          {/* Price & Rating */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#E6DFD3]">
            <div className="flex items-baseline gap-3">
              <span className="text-xl font-semibold text-[#161513]">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm line-through text-[#9C9489]">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#6C665D]">
              <LuStar className="w-3.5 h-3.5 fill-[#161513] text-[#161513]" />
              <span className="font-medium text-[#161513]">{product.rating}</span>
              <span>
                ({product.reviewsCount} {t("modoraDemo.productDetail.reviews", "reviews")})
              </span>
            </div>
          </div>

          <p className="text-sm text-[#5E584F] leading-relaxed mb-7">
            {description}
          </p>

          {/* Color Variant Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-6">
              <div className="flex justify-between text-xs mb-2.5">
                <span className="uppercase tracking-[0.14em] text-[#6C665D] font-medium">
                  {t("modoraDemo.productDetail.shade", "Shade")}
                </span>
                <span className="font-medium text-[#161513]">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                      selectedColor === color
                        ? "border-[#161513] bg-[#161513] text-[#FAF8F5]"
                        : "border-[#DFD7C9] bg-white text-[#161513] hover:border-[#161513]"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-7">
              <div className="flex justify-between text-xs mb-2.5">
                <span className="uppercase tracking-[0.14em] text-[#6C665D] font-medium">
                  {t("modoraDemo.productDetail.size", "Size")}
                </span>
                <span className="font-medium text-[#161513]">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? "border-[#161513] bg-[#161513] text-[#FAF8F5] font-medium"
                        : "border-[#DFD7C9] bg-white text-[#161513] hover:border-[#161513]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-stretch gap-3 mb-7">
            <div className="inline-flex items-center border border-[#DFD7C9] bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-3 text-[#161513] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
              >
                <LuMinus className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-medium text-[#161513]">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-3 text-[#161513] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
              >
                <LuPlus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="modora-btn-primary flex-1 py-3.5 px-6 text-xs uppercase tracking-[0.16em] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <LuCheck className="w-4 h-4" />
                  <span>{t("modoraDemo.productDetail.addedToBag", "Added to Bag")}</span>
                </>
              ) : (
                <span>
                  {t("modoraDemo.productDetail.addToCart", "Add to Cart")} — $
                  {product.price * quantity}
                </span>
              )}
            </button>
          </div>

          {/* Service Assurances */}
          <div className="bg-[#F2EDE5] border border-[#E6DFD3] p-4 space-y-2.5 text-xs text-[#5E584F] mb-7">
            <div className="flex items-center gap-2.5">
              <LuTruck className="w-4 h-4 text-[#161513] shrink-0" />
              <span>
                {t(
                  "modoraDemo.productDetail.shippingAssurance",
                  "Complimentary express shipping on orders over $200"
                )}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <LuRefreshCw className="w-4 h-4 text-[#161513] shrink-0" />
              <span>
                {t(
                  "modoraDemo.productDetail.returnsAssurance",
                  "30-day effortless returns & size exchanges (Demo Policy)"
                )}
              </span>
            </div>
          </div>

          {/* Craft & Material Details */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#161513] mb-3">
              {t("modoraDemo.productDetail.materialsTitle", "Materials & Care")}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#5E584F]">
              {(Array.isArray(details) ? details : product.details).map(
                (detail, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#8E7B62] mt-2 shrink-0" />
                    <span>{detail}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="pt-14 sm:pt-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-1">
              {t("modoraDemo.productDetail.relatedEyebrow", "Complete the Edit")}
            </p>
            <h2 className="modora-serif text-2xl sm:text-3xl font-medium text-[#161513]">
              {t("modoraDemo.productDetail.relatedHeading", "Related Products")}
            </h2>
          </div>
          <Link
            to="/portfolio/ecommerce-demo/shop"
            className="text-xs uppercase tracking-[0.14em] font-medium border-b border-[#161513] pb-0.5 text-[#161513]"
          >
            {t("modoraDemo.productDetail.viewAll", "View All")}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {relatedProducts.map((rel) => (
            <ModoraProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function ModoraProductDetail() {
  const { t } = useTranslation();
  const { id } = useParams();
  const product = modoraProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-24 text-center">
        <h1 className="modora-serif text-3xl font-medium text-[#161513] mb-3">
          {t("modoraDemo.productDetail.notFoundTitle", "Piece Not Found")}
        </h1>
        <p className="text-sm text-[#6C665D] mb-8">
          {t(
            "modoraDemo.productDetail.notFoundDesc",
            "The product you are looking for may have moved or is no longer available."
          )}
        </p>
        <Link
          to="/portfolio/ecommerce-demo/shop"
          className="modora-btn-primary inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold"
        >
          <LuArrowLeft className="w-4 h-4" />
          <span>{t("modoraDemo.productDetail.returnToShop", "Return to Shop")}</span>
        </Link>
      </div>
    );
  }

  return <ProductDetailContent key={product.id} product={product} />;
}
