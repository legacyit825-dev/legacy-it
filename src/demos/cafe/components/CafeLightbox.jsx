import React, { useEffect, useLayoutEffect, useRef } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import {
  CAFE_EASE,
  cafePrefersReducedMotion,
  gsap,
} from "../animations/cafeGsap";

export default function CafeLightbox({
  photos,
  activeIndex,
  captionResolver,
  onClose,
  onSelectIndex,
}) {
  const backdropRef = useRef(null);
  const frameRef = useRef(null);
  const closingRef = useRef(false);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  useLayoutEffect(() => {
    if (activeIndex === null) return undefined;
    closingRef.current = false;

    if (cafePrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: CAFE_EASE.micro }
      );
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, scale: 0.94, y: 16 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.36,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    });

    return () => ctx.revert();
  }, [activeIndex]);

  const handleClose = () => {
    if (closingRef.current) return;
    if (cafePrefersReducedMotion() || !frameRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    closingRef.current = true;
    gsap.to(frameRef.current, {
      opacity: 0,
      scale: 0.95,
      y: 12,
      duration: 0.22,
      ease: "power2.in",
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.24,
      ease: "power2.in",
      onComplete: () => {
        closingRef.current = false;
        onClose();
      },
    });
  };

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!photo) return null;

  return (
    <div
      ref={backdropRef}
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-[#211915]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      <div
        ref={frameRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full bg-[#F5F0E8] border border-[#E4DACB] overflow-hidden shadow-2xl"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#211915]/80 text-[#FFFDF8] hover:bg-[#B98255] flex items-center justify-center transition-colors cursor-pointer"
        >
          <LuX className="w-4 h-4" />
        </button>

        <div className="relative aspect-[16/10] bg-[#211915] overflow-hidden">
          <img
            src={photo.src}
            alt={captionResolver(photo)}
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#211915]/70 text-[#FFFDF8] hover:bg-[#B98255] flex items-center justify-center transition-colors cursor-pointer"
          >
            <LuChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#211915]/70 text-[#FFFDF8] hover:bg-[#B98255] flex items-center justify-center transition-colors cursor-pointer"
          >
            <LuChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F5F0E8] text-[#382820]">
          <div>
            <p className="cafe-serif text-lg sm:text-xl font-medium">
              {photo.title}
            </p>
            <p className="text-xs sm:text-sm text-[#6B5A4E]">
              {captionResolver(photo)}
            </p>
          </div>
          <span className="text-xs font-mono text-[#89917A] shrink-0">
            0{activeIndex + 1} / 0{photos.length}
          </span>
        </div>
      </div>
    </div>
  );
}
