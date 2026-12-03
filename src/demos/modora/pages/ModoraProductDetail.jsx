import React, { useLayoutEffect, useRef, useState } from "react";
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
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
  prefersReducedMotion,
} from "../animations/gsapConfig";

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

  const pageRef = useRef(null);
  const mainFrameRef = useRef(null);
  const mainImgRef = useRef(null);
  const qtyValueRef = useRef(null);
  const addBtnRef = useRef(null);
  const relatedGridRef = useRef(null);
  const didSwitchImageRef = useRef(false);
  const didChangeQtyRef = useRef(false);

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

  // Page entrance + related products scroll choreography
  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: MODORA_EASE.editorial } });

        tl.from(".modora-pd-breadcrumb", {
          y: 10,
          opacity: 0,
          duration: 0.4,
          clearProps: "transform,opacity",
        })
          .fromTo(
            mainFrameRef.current,
            { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.6 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.85,
              ease: MODORA_EASE.image,
              clearProps: "clipPath,opacity",
            },
            0.08
          )
          .from(
            mainImgRef.current,
            {
              scale: 1.07,
              duration: 1.0,
              ease: MODORA_EASE.image,
              clearProps: "transform",
            },
            0.08
          )
          .from(
            ".modora-pd-thumb",
            {
              y: 12,
              opacity: 0,
              duration: 0.45,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.2
          )
          .from(
            ".modora-pd-info-item",
            {
              y: 18,
              opacity: 0,
              duration: 0.6,
              stagger: 0.065,
              clearProps: "transform,opacity",
            },
            0.16
          );

        if (relatedGridRef.current) {
          gsap.from(".modora-related-grid .modora-product-card", {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: MODORA_EASE.editorial,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".modora-related-section",
              start: "top 84%",
              once: true,
            },
          });
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [product.id]);

  // Smooth main image crossfade + scale settle when switching gallery thumbnails
  useLayoutEffect(() => {
    if (!didSwitchImageRef.current) {
      didSwitchImageRef.current = true;
      return undefined;
    }
    if (prefersReducedMotion() || !mainImgRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainImgRef.current,
        { opacity: 0.35, scale: 1.03 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    });

    return () => ctx.revert();
  }, [selectedImage]);

  // Tactile quantity readout pulse
  useLayoutEffect(() => {
    if (!didChangeQtyRef.current) {
      didChangeQtyRef.current = true;
      return undefined;
    }
    if (prefersReducedMotion() || !qtyValueRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        qtyValueRef.current,
        { scale: 1.2 },
        { scale: 1, duration: 0.22, ease: MODORA_EASE.micro, clearProps: "scale" }
      );
    });

    return () => ctx.revert();
  }, [quantity]);

  const handleAddToCart = () => {
    addItem(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);

    if (!prefersReducedMotion() && addBtnRef.current) {
      gsap.fromTo(
        addBtnRef.current,
        { scale: 0.97 },
        { scale: 1, duration: 0.24, ease: MODORA_EASE.micro, clearProps: "scale" }
      );
    }
  };

  return (
    <div ref={pageRef} className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
      {/* Breadcrumb */}
      <nav className="modora-pd-breadcrumb flex items-center gap-2 text-xs text-[#6C665D] mb-8 flex-wrap">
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
                className={`modora-pd-thumb w-16 sm:w-20 aspect-[3/4] bg-[#F2EDE5] overflow-hidden border transition-all duration-200 cursor-pointer shrink-0 ${
                  selectedImage === idx
                    ? "border-[#161513] opacity-100"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${name} ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
            ))}
          </div>

          {/* Primary Large Image */}
          <div
            ref={mainFrameRef}
            className="flex-1 relative aspect-[3/4] bg-[#F2EDE5] overflow-hidden"
          >
            <img
              ref={mainImgRef}
              src={product.images[selectedImage] || product.images[0]}
              alt={name}
              className="w-full h-full object-cover will-change-transform"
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
          <div className="modora-pd-info-item flex items-center justify-between gap-2 text-xs text-[#8E7B62] uppercase tracking-[0.16em] font-medium mb-2">
            <span>{category}</span>
            <span className="text-[#9C9489]">{product.sku}</span>
          </div>

          <h1 className="modora-pd-info-item modora-serif text-3xl sm:text-4xl font-medium text-[#161513] leading-tight mb-3">
            {name}
          </h1>

          {/* Price & Rating */}
          <div className="modora-pd-info-item flex items-center justify-between pb-6 mb-6 border-b border-[#E6DFD3]">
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

          <p className="modora-pd-info-item text-sm text-[#5E584F] leading-relaxed mb-7">
            {description}
          </p>

          {/* Color Variant Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="modora-pd-info-item mb-6">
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
                    className={`px-3.5 py-2 text-xs border transition-all duration-200 active:scale-95 cursor-pointer ${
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
            <div className="modora-pd-info-item mb-7">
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
                    className={`min-w-[48px] px-3.5 py-2 text-xs border transition-all duration-200 active:scale-95 cursor-pointer ${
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
          <div className="modora-pd-info-item flex items-stretch gap-3 mb-7">
            <div className="inline-flex items-center border border-[#DFD7C9] bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-3 text-[#161513] hover:bg-[#F2EDE5] transition-colors cursor-pointer active:scale-90"
              >
                <LuMinus className="w-3.5 h-3.5" />
              </button>
              <span
                ref={qtyValueRef}
                className="w-10 text-center text-sm font-medium text-[#161513] inline-block"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-3 text-[#161513] hover:bg-[#F2EDE5] transition-colors cursor-pointer active:scale-90"
              >
                <LuPlus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              ref={addBtnRef}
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
          <div className="modora-pd-info-item bg-[#F2EDE5] border border-[#E6DFD3] p-4 space-y-2.5 text-xs text-[#5E584F] mb-7">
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
          <div className="modora-pd-info-item">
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
      <section className="modora-related-section pt-14 sm:pt-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="modora-serif text-2xl sm:text-3xl font-medium text-[#161513]">
              {t("modoraDemo.productDetail.relatedHeading", "Related Products")}
            </h2>
          </div>
          <Link
            to="/portfolio/ecommerce-demo/shop"
            className="modora-nav-link text-xs uppercase tracking-[0.14em] font-medium pb-1 text-[#161513]"
          >
            {t("modoraDemo.productDetail.viewAll", "View All")}
          </Link>
        </div>

        <div
          ref={relatedGridRef}
          className="modora-related-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7"
        >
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
