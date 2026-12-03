import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowRight,
  LuCheck,
  LuClock,
  LuCoffee,
  LuCroissant,
  LuInfo,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSun,
} from "react-icons/lu";
import "../cafe.css";
import CafeNavbar from "../components/CafeNavbar";
import CafeFooter from "../components/CafeFooter";
import CafeLightbox from "../components/CafeLightbox";
import CoffeeBeanScatterSection from "../components/CoffeeBeanScatterSection";
import {
  cafeGalleryPhotos,
  cafeMedia,
  cafeMenuCategories,
  cafeMenuItems,
} from "../data/cafeData";
import {
  CAFE_EASE,
  CAFE_QUERIES,
  CAFE_TIMING,
  gsap,
  ScrollTrigger,
} from "../animations/cafeGsap";

const FALLBACK_STAGES = [
  {
    step: "01",
    title: "Thoughtful Origin",
    body: "Single-origin washed and honey-processed lots roasted in quiet small batches to highlight chocolate, stone fruit, and caramel warmth.",
  },
  {
    step: "02",
    title: "Crafted Pour by Pour",
    body: "Calibrated water chemistry, weighed espresso ratios, and hand-steamed milk silky enough to turn each morning cup into a pause.",
  },
  {
    step: "03",
    title: "Warmth on Every Plate",
    body: "Laminated butter pastries pulled golden from the oven alongside seasonal sourdough plates prepared fresh to order.",
  },
];

const FALLBACK_WHY = [
  {
    title: "Thoughtfully Sourced Coffee",
    description:
      "Seasonal micro-lots selected for clean sweetness, roasted in small batches and dialed in fresh every morning.",
  },
  {
    title: "Freshly Prepared Food",
    description:
      "From laminated breakfast pastries to hearty brunch plates and house desserts, everything is plated to linger over.",
  },
  {
    title: "A Space to Feel at Home",
    description:
      "Unrushed seating, soft acoustics, natural oak textures, and warm daylight tailored for quiet work or unhurried conversation.",
  },
];

const FALLBACK_TESTIMONIALS = [
  {
    id: "g1",
    quote:
      "Morning light at the window bar with a Flat White and crisp croissant feels like the calmest half hour of the week.",
    author: "Elena S. (Sample Guest)",
    visit: "Morning Regular · Placeholder",
  },
  {
    id: "g2",
    quote:
      "Thoughtful music volume, warm espresso, and genuinely memorable Avocado Toast — easy to settle in with a book or notebook.",
    author: "Rohan M. (Sample Guest)",
    visit: "Weekend Brunch · Placeholder",
  },
  {
    id: "g3",
    quote:
      "From the caramel sweetness of the Spanish Latte to the creamy Basque Cheesecake, everything arrives unhurried and balanced.",
    author: "Clara P. (Sample Guest)",
    visit: "Afternoon Table · Placeholder",
  },
];

function getClipFrom(direction) {
  if (direction === "left") return "inset(0% 100% 0% 0%)";
  if (direction === "right") return "inset(0% 0% 0% 100%)";
  if (direction === "top") return "inset(0% 0% 100% 0%)";
  return "inset(100% 0% 0% 0%)";
}

export default function BrewBloomLanding() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("coffee");
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [mapHighlighted, setMapHighlighted] = useState(false);

  const [reservation, setReservation] = useState({
    name: "",
    email: "",
    date: "",
    time: "09:30",
    guests: "2",
    requests: "",
  });
  const [reservationSubmitted, setReservationSubmitted] = useState(null);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const pageRef = useRef(null);
  const heroMaskRef = useRef(null);
  const heroImgRef = useRef(null);
  const menuGridRef = useRef(null);
  const mapCardRef = useRef(null);
  const didMountMenuRef = useRef(false);

  useEffect(() => {
    document.title = "BREW & BLOOM — A Little Moment. A Better Brew. | Legacy IT Demo";
    return () => {
      document.title = "Legacy IT - Technology & Digital Solutions";
    };
  }, []);

  // Main GSAP + ScrollTrigger Motion Choreography
  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    // Shared choreography (desktop + tablet + mobile) when motion is allowed
    mm.add(CAFE_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        /* 1. CINEMATIC HERO TIMELINE */
        const heroTl = gsap.timeline({ defaults: { ease: CAFE_EASE.editorial } });

        heroTl
          .fromTo(
            heroMaskRef.current,
            { clipPath: "inset(4% 3% 6% 3%)", opacity: 0.7 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.2,
              ease: CAFE_EASE.image,
              clearProps: "clipPath,opacity",
            },
            0
          )
          .fromTo(
            heroImgRef.current,
            { scale: 1.12 },
            {
              scale: 1,
              duration: CAFE_TIMING.hero,
              ease: CAFE_EASE.image,
              clearProps: "transform",
            },
            0
          )
          .from(
            ".cafe-hero-line",
            {
              yPercent: 112,
              opacity: 0,
              duration: 0.9,
              stagger: 0.13,
              ease: CAFE_EASE.cinematic,
              clearProps: "transform,opacity",
            },
            0.22
          )
          .from(
            ".cafe-hero-sub",
            {
              y: 18,
              opacity: 0,
              duration: 0.7,
              clearProps: "transform,opacity",
            },
            0.72
          )
          .from(
            ".cafe-hero-cta",
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              stagger: 0.11,
              clearProps: "transform,opacity",
            },
            0.88
          )
          .from(
            ".cafe-scroll-indicator",
            {
              opacity: 0,
              y: 12,
              duration: 0.55,
              clearProps: "transform,opacity",
            },
            1.05
          );

        /* 2. BRAND STORY REVEAL */
        gsap.fromTo(
          ".cafe-story-photo-mask",
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: CAFE_EASE.image,
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: "#cafe-story",
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.from(".cafe-story-copy-item", {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#cafe-story",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".cafe-story-stage", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cafe-story-stages",
            start: "top 82%",
            once: true,
          },
        });

        /* 3. MENU HEADER & CATEGORY TABS */
        gsap.from(".cafe-menu-header > *", {
          y: 22,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#cafe-menu",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".cafe-menu-tab", {
          y: 14,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cafe-menu-tabs",
            start: "top 85%",
            once: true,
          },
        });

        /* 4. FEATURED EXPERIENCE BREAK ("Every Cup Has a Story.") */
        gsap.fromTo(
          ".cafe-exp-media",
          { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.65 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.15,
            ease: CAFE_EASE.image,
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: "#cafe-experience",
              start: "top 78%",
              once: true,
            },
          }
        );

        gsap.from(".cafe-exp-copy > *", {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#cafe-experience",
            start: "top 76%",
            once: true,
          },
        });

        /* 5. EDITORIAL GALLERY DIRECTIONAL CLIP-PATH REVEALS */
        gsap.from(".cafe-gallery-header > *", {
          y: 20,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#cafe-gallery",
            start: "top 82%",
            once: true,
          },
        });

        const galleryTiles = gsap.utils.toArray(".cafe-gallery-tile");
        galleryTiles.forEach((tile, idx) => {
          const dir = tile.getAttribute("data-clip-dir") || "bottom";
          gsap.fromTo(
            tile,
            { clipPath: getClipFrom(dir), opacity: 0.35 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.95,
              delay: (idx % 3) * 0.08,
              ease: CAFE_EASE.image,
              clearProps: "clipPath,opacity",
              scrollTrigger: {
                trigger: tile,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

        /* 6. WHY VISIT US */
        gsap.from(".cafe-why-header > *", {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#cafe-why",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".cafe-why-card", {
          y: 24,
          opacity: 0,
          duration: 0.68,
          stagger: 0.11,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cafe-why-grid",
            start: "top 82%",
            once: true,
          },
        });

        /* 7. TESTIMONIALS */
        gsap.from(".cafe-test-header > *", {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#cafe-testimonials",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".cafe-test-card", {
          y: 22,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cafe-test-grid",
            start: "top 82%",
            once: true,
          },
        });

        /* 8. VISIT US + RESERVATION */
        gsap.from(".cafe-visit-col", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#cafe-visit",
            start: "top 80%",
            once: true,
          },
        });

        /* 9. NEWSLETTER */
        const newsTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#cafe-newsletter",
            start: "top 84%",
            once: true,
          },
        });

        newsTl
          .from(".cafe-news-rule", {
            scaleX: 0,
            duration: 0.85,
            ease: CAFE_EASE.editorial,
            clearProps: "transform",
          })
          .from(
            ".cafe-news-item",
            {
              y: 18,
              opacity: 0,
              duration: 0.62,
              stagger: 0.09,
              ease: CAFE_EASE.editorial,
              clearProps: "transform,opacity",
            },
            0.12
          );
      }, root);

      return () => ctx.revert();
    });

    // Desktop-only subtle scrubbed parallax & pinned storytelling portrait
    mm.add(CAFE_QUERIES.desktop, () => {
      const ctx = gsap.context(() => {
        // Subtle parallax on hero background
        if (heroImgRef.current) {
          gsap.fromTo(
            heroImgRef.current,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 7,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: "#cafe-hero",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // Botanical seal gentle rotation in Brand Story
        gsap.to(".cafe-story-seal", {
          rotation: 45,
          ease: "none",
          scrollTrigger: {
            trigger: "#cafe-story",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // Pinned café portrait in Our Story while reading through story stages
        const pinMedia = root.querySelector(".cafe-story-pin-target");
        const pinWrapper = root.querySelector(".cafe-story-pin-scope");
        if (pinMedia && pinWrapper) {
          ScrollTrigger.create({
            trigger: pinWrapper,
            start: "top 110px",
            end: () => `+=${Math.max(120, pinWrapper.offsetHeight - pinMedia.offsetHeight)}`,
            pin: pinMedia,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });
        }

        // Subtle scrubbed parallax on Featured Experience photograph
        const expImg = root.querySelector(".cafe-exp-img");
        if (expImg) {
          gsap.fromTo(
            expImg,
            { yPercent: -7, scale: 1.12 },
            {
              yPercent: 7,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: "#cafe-experience",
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

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => mm.revert();
  }, []);

  // Animate Menu Items smoothly on category or full-menu switch
  useLayoutEffect(() => {
    const grid = menuGridRef.current;
    if (!grid) return undefined;

    const mm = gsap.matchMedia();
    mm.add(CAFE_QUERIES.motionOk, () => {
      const cards = grid.querySelectorAll(".cafe-menu-card");
      if (!cards.length) return undefined;

      if (!didMountMenuRef.current) {
        didMountMenuRef.current = true;
        gsap.from(cards, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.055,
          ease: CAFE_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: grid,
            start: "top 84%",
            once: true,
          },
        });
      } else {
        gsap.fromTo(
          cards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: { amount: 0.28, from: "start" },
            ease: CAFE_EASE.editorial,
            clearProps: "transform,opacity",
          }
        );
      }

      ScrollTrigger.refresh();
      return undefined;
    });

    return () => mm.revert();
  }, [activeCategory, showFullMenu]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const storyStages = t("cafeDemo.story.stages", {
    returnObjects: true,
    defaultValue: FALLBACK_STAGES,
  });
  const whyItems = t("cafeDemo.whyVisit.items", {
    returnObjects: true,
    defaultValue: FALLBACK_WHY,
  });
  const testimonialItems = t("cafeDemo.testimonials.items", {
    returnObjects: true,
    defaultValue: FALLBACK_TESTIMONIALS,
  });

  const visibleMenuItems = showFullMenu
    ? cafeMenuItems
    : cafeMenuItems.filter((item) => item.category === activeCategory);

  const handleFindUsClick = () => {
    setMapHighlighted(true);
    mapCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setMapHighlighted(false), 1800);
  };

  const handleReservationSubmit = (e) => {
    e.preventDefault();
    setReservationSubmitted({
      name: reservation.name,
      date: reservation.date || "Weekend Morning",
      time: reservation.time,
      guests: reservation.guests,
    });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  const galleryCaptionResolver = (photo) => {
    const key = photo.captionKey || photo.id;
    return t(`cafeDemo.gallery.captions.${key}`, photo.title);
  };

  const whyIcons = [LuCoffee, LuCroissant, LuSun];

  return (
    <div ref={pageRef} className="cafe-root">
      <CafeNavbar />

      <main className="flex-1">
        {/* ===================================================================
            B. CINEMATIC HERO SECTION
            =================================================================== */}
        <section
          id="cafe-hero"
          className="relative w-full min-h-[86vh] lg:min-h-[92vh] flex items-end sm:items-center overflow-hidden bg-[#211915]"
        >
          <div
            ref={heroMaskRef}
            className="absolute inset-0 w-full h-full overflow-hidden"
          >
            <img
              ref={heroImgRef}
              src={cafeMedia.heroMorningCoffee}
              alt="BREW & BLOOM Specialty Coffee Bar"
              className="w-full h-full object-cover object-center will-change-transform"
            />
          </div>

          {/* Warm Deep Espresso Scrim for Editorial Contrast */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(33,25,21,0.78) 0%, rgba(33,25,21,0.52) 48%, rgba(33,25,21,0.22) 100%)",
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-20 sm:py-28">
            <div className="max-w-2xl text-[#FFFDF8]">
              <h1 className="cafe-serif text-4xl sm:text-6xl lg:text-[4.35rem] font-medium leading-[1.06] tracking-tight mb-6">
                <span className="block overflow-hidden pb-1">
                  <span className="cafe-hero-line block">
                    {t("cafeDemo.hero.headlineLine1", "Slow Mornings.")}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="cafe-hero-line block text-[#E6C7A8] italic font-normal">
                    {t("cafeDemo.hero.headlineLine2", "Beautiful Coffee.")}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="cafe-hero-line block">
                    {t("cafeDemo.hero.headlineLine3", "Better Moments.")}
                  </span>
                </span>
              </h1>

              <p className="cafe-hero-sub text-sm sm:text-base md:text-lg text-[#F5F0E8]/90 leading-relaxed max-w-lg mb-9 font-light">
                {t(
                  "cafeDemo.hero.subtext",
                  "Discover thoughtfully brewed coffee, freshly prepared delights, and a cozy space made for the moments worth slowing down for."
                )}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("cafe-menu")}
                  className="cafe-hero-cta group inline-flex items-center gap-2.5 bg-[#FFFDF8] text-[#211915] hover:bg-[#F5F0E8] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <span>{t("cafeDemo.hero.exploreMenu", "Explore Our Menu")}</span>
                  <LuArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("cafe-story")}
                  className="cafe-hero-cta inline-flex items-center gap-2 border border-[#FFFDF8]/60 text-[#FFFDF8] hover:bg-white/15 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <span>
                    {t("cafeDemo.hero.discoverStory", "Discover Our Story")}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Animated Scroll Indicator */}
          <button
            type="button"
            onClick={() => scrollToSection("cafe-story")}
            aria-label="Scroll to story"
            className="cafe-scroll-indicator hidden sm:flex flex-col items-center gap-2 absolute bottom-8 right-8 z-10 text-[#F5F0E8]/80 hover:text-[#FFFDF8] cursor-pointer"
          >
            <span className="text-[10px] uppercase tracking-[0.26em] font-medium">
              {t("cafeDemo.hero.scrollCue", "Scroll")}
            </span>
            <span className="w-5 h-9 rounded-full border border-[#F5F0E8]/45 flex justify-center pt-2 overflow-hidden">
              <span className="w-px h-3 bg-[#B98255]" />
            </span>
          </button>
        </section>

        {/* ===================================================================
            B2. PINNED COFFEE BEAN SCATTERING SCROLL SECTION
            =================================================================== */}
        <CoffeeBeanScatterSection />

        {/* ===================================================================
            C. BRAND STORY + PINNED DESKTOP STORYTELLING
            =================================================================== */}
        <section
          id="cafe-story"
          className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-28"
        >
          <div className="cafe-story-pin-scope grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Pinned Portrait Frame (pinned on Desktop via ScrollTrigger, unpinned on Mobile) */}
            <div className="lg:col-span-5">
              <div className="cafe-story-pin-target">
                <div className="relative">
                <div className="cafe-story-photo-mask aspect-[4/5] bg-[#E8DFD1] overflow-hidden rounded-2xl">
                  <img
                    src={cafeMedia.storyCafeInterior}
                    alt="Sunlit BREW & BLOOM corner table"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Subtle Organic Botanical Seal */}
                <div className="cafe-story-seal hidden sm:flex items-center justify-center w-24 h-24 rounded-full bg-[#FFFDF8] border border-[#E4DACB] shadow-md absolute -bottom-5 -right-5 text-[#89917A]">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M11 29C11 19 17 12 29 11C28 22 21 29 11 29Z"
                      stroke="#89917A"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M11 29C16 24 21 19 26 14"
                      stroke="#B98255"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>
                </div>
                <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-[#89917A] font-medium">
                  {t("cafeDemo.story.noteLabel", "Morning Rituals · Warm Hospitality")}
                </p>
              </div>
            </div>

            {/* Right Editorial Copy + Storytelling Stages */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-6">
                <p className="cafe-story-copy-item text-xs uppercase tracking-[0.22em] text-[#89917A] font-semibold">
                  {t("cafeDemo.story.eyebrow", "Our Story · Fictional Concept")}
                </p>

                <h2 className="cafe-story-copy-item cafe-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium text-[#382820] leading-[1.1] whitespace-pre-line">
                  {t("cafeDemo.story.heading", "More Than Coffee.\nIt’s a Feeling.")}
                </h2>

                <p className="cafe-story-copy-item text-base sm:text-lg text-[#5C4A3E] leading-relaxed max-w-xl">
                  {t(
                    "cafeDemo.story.description",
                    "At BREW & BLOOM, we believe the best moments are often the simplest. From carefully selected coffee beans to freshly prepared food, every detail is designed to make your visit special."
                  )}
                </p>

                <div className="cafe-story-copy-item pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection("cafe-menu")}
                    className="cafe-nav-link inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#382820] hover:text-[#B98255] pb-1 cursor-pointer group"
                  >
                    <span>{t("cafeDemo.story.cta", "Discover Our Story")}</span>
                    <LuArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Pinned Scroll Storytelling Stages */}
              <div className="cafe-story-stages space-y-6 pt-8 border-t border-[#E4DACB]">
                {(Array.isArray(storyStages) ? storyStages : FALLBACK_STAGES).map(
                  (stage) => (
                    <div
                      key={stage.step}
                      className="cafe-story-stage bg-[#FFFDF8] border border-[#E4DACB] rounded-2xl p-6 sm:p-7 flex items-start gap-5"
                    >
                      <span className="cafe-serif text-2xl sm:text-3xl font-medium text-[#B98255] leading-none shrink-0">
                        {stage.step}
                      </span>
                      <div>
                        <h3 className="cafe-serif text-xl sm:text-2xl font-medium text-[#382820] mb-1.5">
                          {stage.title}
                        </h3>
                        <p className="text-sm text-[#6B5A4E] leading-relaxed">
                          {stage.body}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            D. SIGNATURE MENU (Fictional NPR Prices + Category Switcher)
            =================================================================== */}
        <section
          id="cafe-menu"
          className="bg-[#FFFDF8] border-y border-[#E4DACB] py-20 sm:py-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="cafe-menu-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] text-[#89917A] font-semibold mb-3">
                  {t("cafeDemo.menu.eyebrow", "Menu Preview · Sample Prices (NPR)")}
                </p>
                <h2 className="cafe-serif text-4xl sm:text-5xl font-medium text-[#382820] leading-[1.1] whitespace-pre-line mb-3">
                  {t("cafeDemo.menu.heading", "Made with Care.\nServed with Love.")}
                </h2>
                <p className="text-sm text-[#6B5A4E] leading-relaxed">
                  {t(
                    "cafeDemo.menu.subtext",
                    "Illustrative café menu items and fictional NPR pricing created for the BREW & BLOOM concept demonstration."
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowFullMenu((prev) => !prev)}
                className="cafe-btn-outline self-start lg:self-auto px-6 py-3 rounded-full text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer active:scale-[0.98]"
              >
                {showFullMenu
                  ? t("cafeDemo.menu.showFeaturedMenu", "Show Signature Selection")
                  : t("cafeDemo.menu.viewFullMenu", "View Full Menu")}
              </button>
            </div>

            {/* Category Tabs */}
            <div className="cafe-menu-tabs flex flex-wrap items-center gap-2.5 mb-10">
              {cafeMenuCategories.map((cat) => {
                const isActive = !showFullMenu && activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setShowFullMenu(false);
                      setActiveCategory(cat.id);
                    }}
                    className={`cafe-menu-tab px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-all duration-200 active:scale-95 cursor-pointer border ${
                      isActive
                        ? "bg-[#382820] text-[#FFFDF8] border-[#382820]"
                        : "bg-[#F5F0E8] text-[#5C4A3E] border-[#E4DACB] hover:border-[#B98255] hover:text-[#382820]"
                    }`}
                  >
                    {t(`cafeDemo.menu.categories.${cat.key}`, cat.id)}
                  </button>
                );
              })}
            </div>

            {/* Menu Items Grid */}
            <div
              ref={menuGridRef}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleMenuItems.map((item) => {
                const key = item.itemTranslationKey || item.id;
                const itemName = t(`cafeDemo.menu.items.${key}.name`, item.name);
                const itemDesc = t(
                  `cafeDemo.menu.items.${key}.desc`,
                  "Thoughtfully prepared with fresh ingredients in our concept kitchen."
                );
                const catLabel = t(
                  `cafeDemo.menu.categories.${item.category}`,
                  item.category
                );
                return (
                  <article
                    key={item.id}
                    className="cafe-menu-card group bg-[#F5F0E8]/70 border border-[#E4DACB] hover:border-[#B98255]/60 rounded-2xl overflow-hidden flex flex-col transition-colors duration-300"
                  >
                    <div className="relative aspect-[16/10] bg-[#E8DFD1] overflow-hidden">
                      <img
                        src={item.image}
                        alt={itemName}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFFDF8]/92 text-[#382820] text-[10px] uppercase tracking-[0.14em] font-medium">
                        {catLabel}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="cafe-serif text-xl sm:text-2xl font-medium text-[#382820] leading-snug">
                            {itemName}
                          </h3>
                          <span className="text-xs sm:text-sm font-semibold text-[#B98255] shrink-0 pt-1">
                            NPR {item.priceNpr}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#6B5A4E] leading-relaxed">
                          {itemDesc}
                        </p>
                      </div>

                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#89917A] font-medium pt-3 border-t border-[#E4DACB]">
                        {item.note}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            E. FEATURED EXPERIENCE SECTION ("Every Cup Has a Story.")
            =================================================================== */}
        <section
          id="cafe-experience"
          className="bg-[#211915] text-[#FFFDF8] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-14 lg:p-20 cafe-exp-copy space-y-6">
              <h2 className="cafe-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] whitespace-pre-line">
                {t("cafeDemo.experience.heading", "Every Cup\nHas a Story.")}
              </h2>
              <p className="text-sm sm:text-base text-[#E4DACB]/90 leading-relaxed max-w-md font-light">
                {t(
                  "cafeDemo.experience.description",
                  "From early roast profiles to warm porcelain in hand, each pour invites a slower rhythm in the middle of the day."
                )}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection("cafe-gallery")}
                  className="cafe-btn-caramel group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer active:scale-[0.98]"
                >
                  <span>
                    {t("cafeDemo.experience.cta", "Explore the Gallery")}
                  </span>
                  <LuArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[580px] h-full overflow-hidden">
              <div className="cafe-exp-media w-full h-full min-h-[360px] lg:min-h-[580px] overflow-hidden">
                <img
                  src={cafeMedia.pourOverRitual}
                  alt="Slow pour-over coffee preparation"
                  loading="lazy"
                  className="cafe-exp-img w-full h-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            F. OUR ATMOSPHERE / ASYMMETRIC GALLERY + LIGHTBOX
            =================================================================== */}
        <section
          id="cafe-gallery"
          className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-28"
        >
          <div className="cafe-gallery-header max-w-2xl mb-12">
            <h2 className="cafe-serif text-4xl sm:text-5xl font-medium text-[#382820] leading-[1.1] whitespace-pre-line mb-4">
              {t(
                "cafeDemo.gallery.heading",
                "A Space to Stay\na Little Longer."
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#6B5A4E] leading-relaxed">
              {t(
                "cafeDemo.gallery.subtext",
                "Sunlight across timber tables, steamed milk in warm stoneware, and quiet tables tucked near the window. Select any frame to inspect."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {cafeGalleryPhotos.map((photo, index) => {
              const caption = galleryCaptionResolver(photo);
              return (
                <button
                  key={photo.id}
                  type="button"
                  data-clip-dir={photo.clipDirection}
                  onClick={() => setLightboxIdx(index)}
                  className={`cafe-gallery-tile group relative overflow-hidden rounded-2xl bg-[#E8DFD1] text-left cursor-pointer ${photo.spanClass}`}
                >
                  <img
                    src={photo.src}
                    alt={caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#211915]/75 via-[#211915]/10 to-transparent opacity-70 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div className="text-[#FFFDF8] transform lg:translate-y-2 lg:group-hover:translate-y-0 transition-transform duration-300">
                      <p className="cafe-serif text-xl font-medium">
                        {photo.title}
                      </p>
                      <p className="text-xs text-[#E4DACB] mt-0.5 line-clamp-2">
                        {caption}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            G. WHY VISIT US
            =================================================================== */}
        <section
          id="cafe-why"
          className="bg-[#FFFDF8] border-y border-[#E4DACB] py-20 sm:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="cafe-why-header max-w-2xl mx-auto text-center mb-14">
              <h2 className="cafe-serif text-3xl sm:text-4xl font-medium text-[#382820]">
                {t("cafeDemo.whyVisit.heading", "Designed Around Everyday Comfort.")}
              </h2>
            </div>

            <div className="cafe-why-grid grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {(Array.isArray(whyItems) ? whyItems : FALLBACK_WHY).map(
                (item, idx) => {
                  const Icon = whyIcons[idx] || LuCoffee;
                  return (
                    <div
                      key={item.title}
                      className="cafe-why-card group bg-[#F5F0E8]/60 border border-[#E4DACB] rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#B98255]"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-full bg-[#FFFDF8] border border-[#E4DACB] text-[#B98255] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="cafe-serif text-2xl font-medium text-[#382820] mb-3">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#6B5A4E] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            H. TESTIMONIALS (Clearly Fictional Placeholder Reviews)
            =================================================================== */}
        <section
          id="cafe-testimonials"
          className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-24"
        >
          <div className="cafe-test-header max-w-2xl mx-auto text-center mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#89917A] font-semibold mb-2.5">
              {t(
                "cafeDemo.testimonials.eyebrow",
                "Guest Notes · Illustrative Placeholder Reviews"
              )}
            </p>
            <h2 className="cafe-serif text-3xl sm:text-4xl font-medium text-[#382820] mb-3">
              {t("cafeDemo.testimonials.heading", "Kind Words from Our Guests.")}
            </h2>
            <p className="text-xs text-[#6B5A4E]">
              {t(
                "cafeDemo.testimonials.disclaimer",
                "Fictional placeholder reviews included solely to demonstrate café template layout and typography."
              )}
            </p>
          </div>

          <div className="cafe-test-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {(Array.isArray(testimonialItems)
              ? testimonialItems
              : FALLBACK_TESTIMONIALS
            ).map((item) => (
              <blockquote
                key={item.id}
                className="cafe-test-card bg-[#FFFDF8] border border-[#E4DACB] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span
                    className="cafe-serif text-4xl text-[#B98255] leading-none block mb-3"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="text-sm text-[#382820] leading-relaxed mb-6">
                    {item.quote}
                  </p>
                </div>
                <footer className="pt-4 border-t border-[#E4DACB]">
                  <p className="text-xs font-semibold text-[#382820]">
                    {item.author}
                  </p>
                  <p className="text-[11px] text-[#89917A] mt-0.5">{item.visit}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* ===================================================================
            I. VISIT US & TABLE RESERVATION (Demo Interface Only)
            =================================================================== */}
        <section
          id="cafe-visit"
          className="bg-[#FFFDF8] border-t border-[#E4DACB] py-20 sm:py-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Address Placeholders & Courtyard Map Placeholder */}
              <div className="lg:col-span-6 space-y-8 cafe-visit-col">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#89917A] font-semibold mb-2.5">
                    {t(
                      "cafeDemo.visit.eyebrow",
                      "Visit & Reservations · Demo Interface"
                    )}
                  </p>
                  <h2 className="cafe-serif text-4xl sm:text-5xl font-medium text-[#382820] mb-4">
                    {t("cafeDemo.visit.heading", "Your Table Is Waiting.")}
                  </h2>
                  <p className="text-sm text-[#6B5A4E] leading-relaxed max-w-lg">
                    {t(
                      "cafeDemo.visit.subtext",
                      "All location details, hours, and table booking interactions below are fictional concept placeholders built by Legacy IT."
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div className="bg-[#F5F0E8] border border-[#E4DACB] rounded-xl p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#B98255]">
                      <LuMapPin className="w-3.5 h-3.5" />
                      <span>
                        {t("cafeDemo.visit.addressLabel", "Café Address (Placeholder)")}
                      </span>
                    </div>
                    <p className="text-[#382820] text-xs sm:text-sm leading-relaxed">
                      {t(
                        "cafeDemo.visit.addressValue",
                        "148 Linden Courtyard · Fictional Concept Street (Demo Only)"
                      )}
                    </p>
                  </div>

                  <div className="bg-[#F5F0E8] border border-[#E4DACB] rounded-xl p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#89917A]">
                      <LuClock className="w-3.5 h-3.5" />
                      <span>
                        {t("cafeDemo.visit.hoursLabel", "Sample Opening Hours")}
                      </span>
                    </div>
                    <p className="text-[#382820] text-xs sm:text-sm leading-relaxed">
                      {t(
                        "cafeDemo.visit.hoursValue",
                        "Daily · 07:30 AM – 08:30 PM"
                      )}
                    </p>
                  </div>

                  <div className="bg-[#F5F0E8] border border-[#E4DACB] rounded-xl p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#B98255]">
                      <LuPhone className="w-3.5 h-3.5" />
                      <span>
                        {t("cafeDemo.visit.phoneLabel", "Telephone (Placeholder)")}
                      </span>
                    </div>
                    <p className="text-[#382820] text-xs sm:text-sm">
                      {t(
                        "cafeDemo.visit.phoneValue",
                        "+977 01-000-0000 (Sample Only)"
                      )}
                    </p>
                  </div>

                  <div className="bg-[#F5F0E8] border border-[#E4DACB] rounded-xl p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#89917A]">
                      <LuMail className="w-3.5 h-3.5" />
                      <span>
                        {t("cafeDemo.visit.emailLabel", "Email (Placeholder)")}
                      </span>
                    </div>
                    <p className="text-[#382820] text-xs sm:text-sm truncate">
                      {t("cafeDemo.visit.emailValue", "hello@brewbloom-demo.example")}
                    </p>
                  </div>
                </div>

                {/* Stylized Placeholder Courtyard Map */}
                <div
                  ref={mapCardRef}
                  className={`rounded-2xl border p-5 transition-all duration-300 ${
                    mapHighlighted
                      ? "border-[#B98255] bg-[#EFE6D8] shadow-md"
                      : "border-[#E4DACB] bg-[#F5F0E8]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#382820]">
                      {t("cafeDemo.visit.mapTitle", "Illustrative Location Preview")}
                    </span>
                    <span className="text-[11px] text-[#89917A] font-medium">
                      Demo Map Placeholder
                    </span>
                  </div>
                  <div className="relative rounded-xl bg-[#EAE1D3] border border-[#DDD1BF] h-44 overflow-hidden flex items-center justify-center">
                    <svg
                      viewBox="0 0 420 180"
                      className="w-full h-full opacity-75"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M0 55H420M0 125H420M115 0V180M295 0V180" stroke="#D1C3AF" strokeWidth="2" />
                      <path d="M40 165L205 90L390 25" stroke="#B98255" strokeWidth="1.5" strokeDasharray="5 5" />
                      <rect x="135" y="72" width="140" height="40" rx="8" fill="#FFFDF8" fillOpacity="0.65" />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="w-9 h-9 rounded-full bg-[#382820] text-[#FFFDF8] flex items-center justify-center shadow-lg">
                        <LuMapPin className="w-4 h-4 text-[#B98255]" />
                      </span>
                      <span className="mt-1.5 px-3 py-1 rounded-full bg-[#FFFDF8] border border-[#E4DACB] text-[11px] font-semibold text-[#382820]">
                        BREW &amp; BLOOM (Concept Pin)
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#6B5A4E] mt-2.5">
                    {t(
                      "cafeDemo.visit.mapCaption",
                      "Placeholder Neighborhood Map · Interactive Concept Layout"
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleFindUsClick}
                    className="cafe-btn-primary px-6 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer active:scale-[0.98]"
                  >
                    {t("cafeDemo.visit.findUsBtn", "Find Us")}
                  </button>
                  <Link
                    to="/contact"
                    className="cafe-btn-outline px-6 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-semibold active:scale-[0.98]"
                  >
                    {t("cafeDemo.visit.contactBtn", "Contact Legacy IT")}
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Table Reservation Form (Demo Only) */}
              <div
                id="cafe-reservation-form"
                className="lg:col-span-6 cafe-visit-col bg-[#F5F0E8] border border-[#E4DACB] rounded-2xl p-6 sm:p-10"
              >
                <div className="flex items-start gap-2.5 bg-[#FFFDF8] border border-[#E4DACB] rounded-xl px-4 py-3 mb-6 text-xs text-[#5C4A3E]">
                  <LuInfo className="w-4 h-4 text-[#B98255] shrink-0 mt-0.5" />
                  <span>
                    {t(
                      "cafeDemo.visit.formDisclaimer",
                      "Demo interface only — no actual restaurant booking is stored or transmitted."
                    )}
                  </span>
                </div>

                <h3 className="cafe-serif text-2xl sm:text-3xl font-medium text-[#382820] mb-6">
                  {t("cafeDemo.visit.formTitle", "Reserve a Table (Demo Interaction)")}
                </h3>

                {reservationSubmitted ? (
                  <div className="bg-[#FFFDF8] border border-[#E4DACB] rounded-xl p-6 sm:p-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#382820] text-[#FFFDF8] flex items-center justify-center mx-auto">
                      <LuCheck className="w-6 h-6 text-[#B98255]" />
                    </div>
                    <h4 className="cafe-serif text-2xl font-medium text-[#382820]">
                      {t(
                        "cafeDemo.visit.demoSubmittedTitle",
                        "Demo Table Preview Recorded"
                      )}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6B5A4E] leading-relaxed">
                      {t(
                        "cafeDemo.visit.demoSubmittedBody",
                        "This confirmation preview illustrates the reservation UX for BREW & BLOOM. No real table reservation was placed."
                      )}
                    </p>
                    <div className="bg-[#F5F0E8] border border-[#E4DACB] rounded-lg p-4 text-xs text-[#382820] space-y-1 text-left">
                      <p>
                        <strong>Guest:</strong> {reservationSubmitted.name}
                      </p>
                      <p>
                        <strong>Party Size:</strong> {reservationSubmitted.guests} ·{" "}
                        {reservationSubmitted.date} at {reservationSubmitted.time}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReservationSubmitted(null)}
                      className="cafe-btn-outline px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
                    >
                      {t("cafeDemo.visit.resetFormBtn", "Preview Another Request")}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleReservationSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#6B5A4E] mb-1.5">
                          {t("cafeDemo.visit.nameLabel", "Full Name")}
                        </label>
                        <input
                          type="text"
                          required
                          value={reservation.name}
                          onChange={(e) =>
                            setReservation((r) => ({ ...r, name: e.target.value }))
                          }
                          placeholder="Maya Tamang"
                          className="cafe-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#6B5A4E] mb-1.5">
                          {t("cafeDemo.visit.emailFieldLabel", "Email Address")}
                        </label>
                        <input
                          type="email"
                          required
                          value={reservation.email}
                          onChange={(e) =>
                            setReservation((r) => ({ ...r, email: e.target.value }))
                          }
                          placeholder="guest@example.com"
                          className="cafe-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#6B5A4E] mb-1.5">
                          {t("cafeDemo.visit.dateLabel", "Preferred Date")}
                        </label>
                        <input
                          type="date"
                          required
                          value={reservation.date}
                          onChange={(e) =>
                            setReservation((r) => ({ ...r, date: e.target.value }))
                          }
                          className="cafe-input w-full rounded-xl px-3 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#6B5A4E] mb-1.5">
                          {t("cafeDemo.visit.timeLabel", "Preferred Time")}
                        </label>
                        <select
                          value={reservation.time}
                          onChange={(e) =>
                            setReservation((r) => ({ ...r, time: e.target.value }))
                          }
                          className="cafe-input w-full rounded-xl px-3 py-2.5 text-sm"
                        >
                          <option value="08:30">08:30 AM</option>
                          <option value="09:30">09:30 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="17:00">05:00 PM</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#6B5A4E] mb-1.5">
                          {t("cafeDemo.visit.guestsLabel", "Guests")}
                        </label>
                        <select
                          value={reservation.guests}
                          onChange={(e) =>
                            setReservation((r) => ({ ...r, guests: e.target.value }))
                          }
                          className="cafe-input w-full rounded-xl px-3 py-2.5 text-sm"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="6">6 Guests</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#6B5A4E] mb-1.5">
                        {t("cafeDemo.visit.requestsLabel", "Special Requests")}
                      </label>
                      <textarea
                        rows={3}
                        value={reservation.requests}
                        onChange={(e) =>
                          setReservation((r) => ({ ...r, requests: e.target.value }))
                        }
                        placeholder={t(
                          "cafeDemo.visit.requestsPlaceholder",
                          "Window table, oat milk preference, quiet corner..."
                        )}
                        className="cafe-input w-full rounded-xl px-3.5 py-2.5 text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="cafe-btn-primary w-full py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer active:scale-[0.99]"
                    >
                      {t("cafeDemo.visit.submitBtn", "Preview Reservation Request")}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            J. NEWSLETTER SECTION
            =================================================================== */}
        <section
          id="cafe-newsletter"
          className="bg-[#F5F0E8] border-t border-[#E4DACB] py-16 sm:py-24"
        >
          <div className="max-w-2xl mx-auto px-4 sm:px-8 text-center">
            <div className="cafe-news-rule w-14 h-px bg-[#B98255] mx-auto mb-6 origin-center" />
            <h2 className="cafe-news-item cafe-serif text-3xl sm:text-4xl font-medium text-[#382820] mb-3">
              {t(
                "cafeDemo.newsletter.heading",
                "A Little Something Brewing in Your Inbox."
              )}
            </h2>
            <p className="cafe-news-item text-sm text-[#6B5A4E] leading-relaxed mb-8">
              {t(
                "cafeDemo.newsletter.subtext",
                "Seasonal roast menus, pastry box drops, and slow weekend tasting invitations (demo-only subscription preview)."
              )}
            </p>

            {newsletterDone ? (
              <div className="cafe-news-item inline-flex items-center gap-2 bg-[#FFFDF8] border border-[#E4DACB] rounded-full px-6 py-3 text-xs text-[#382820]">
                <LuCheck className="w-4 h-4 text-[#89917A]" />
                <span>
                  {t(
                    "cafeDemo.newsletter.success",
                    "Thank you — your demo subscription preview has been noted."
                  )}
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="cafe-news-item flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t(
                    "cafeDemo.newsletter.placeholder",
                    "Enter your email address"
                  )}
                  className="cafe-input flex-1 rounded-full px-5 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="cafe-btn-primary px-7 py-3 rounded-full text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer active:scale-[0.98]"
                >
                  {t("cafeDemo.newsletter.button", "Subscribe")}
                </button>
              </form>
            )}
            <div className="cafe-news-rule w-14 h-px bg-[#B98255] mx-auto mt-10 origin-center" />
          </div>
        </section>
      </main>

      <CafeFooter />

      {/* Editorial Lightbox Modal */}
      <CafeLightbox
        photos={cafeGalleryPhotos}
        activeIndex={lightboxIdx}
        captionResolver={galleryCaptionResolver}
        onClose={() => setLightboxIdx(null)}
        onSelectIndex={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </div>
  );
}
