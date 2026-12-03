import heroMorningCoffee from "../../../assets/cafe/hero-morning-coffee.jpg";
import storyCafeInterior from "../../../assets/cafe/story-cafe-interior.jpg";
import latteArtCloseup from "../../../assets/cafe/latte-art-closeup.jpg";
import pourOverRitual from "../../../assets/cafe/pour-over-ritual.jpg";
import bakeryCroissant from "../../../assets/cafe/bakery-croissant.jpg";
import brunchAvocadoToast from "../../../assets/cafe/brunch-avocado-toast.jpg";
import icedMatchaColdbrew from "../../../assets/cafe/iced-matcha-coldbrew.jpg";
import dessertTiramisu from "../../../assets/cafe/dessert-tiramisu.jpg";
import cafeCounterAmbiance from "../../../assets/cafe/cafe-counter-ambiance.jpg";

export const cafeMedia = {
  heroMorningCoffee,
  storyCafeInterior,
  latteArtCloseup,
  pourOverRitual,
  bakeryCroissant,
  brunchAvocadoToast,
  icedMatchaColdbrew,
  dessertTiramisu,
  cafeCounterAmbiance,
};

export const cafeMenuCategories = [
  { id: "coffee", key: "coffee" },
  { id: "bakery", key: "bakery" },
  { id: "food", key: "food" },
  { id: "desserts", key: "desserts" },
  { id: "cold", key: "cold" },
];

export const cafeMenuItems = [
  // Signature Coffee
  {
    id: "classic-cappuccino",
    category: "coffee",
    name: "Classic Cappuccino",
    priceNpr: 340,
    image: latteArtCloseup,
    featured: true,
    note: "Double Shot · Velvety Foam",
  },
  {
    id: "vanilla-latte",
    category: "coffee",
    name: "Vanilla Latte",
    priceNpr: 390,
    image: heroMorningCoffee,
    featured: true,
    note: "House Madagascar Bean",
  },
  {
    id: "caramel-macchiato",
    category: "coffee",
    name: "Caramel Macchiato",
    priceNpr: 420,
    image: icedMatchaColdbrew,
    featured: false,
    note: "Toasted Sugar Drizzle",
  },
  {
    id: "flat-white",
    category: "coffee",
    name: "Flat White",
    priceNpr: 360,
    image: latteArtCloseup,
    featured: true,
    note: "Double Ristretto",
  },
  {
    id: "spanish-latte",
    category: "coffee",
    name: "Spanish Latte",
    priceNpr: 430,
    image: icedMatchaColdbrew,
    featured: false,
    note: "Sweet Condensed Fold",
  },
  {
    id: "cold-brew",
    category: "coffee",
    name: "Cold Brew",
    priceNpr: 350,
    image: pourOverRitual,
    featured: true,
    note: "16h Slow Steeped",
  },

  // Freshly Baked
  {
    id: "butter-croissant",
    category: "bakery",
    name: "Butter Croissant",
    priceNpr: 280,
    image: bakeryCroissant,
    featured: true,
    note: "Cultured Butter · Warm",
  },
  {
    id: "chocolate-croissant",
    category: "bakery",
    name: "Chocolate Croissant",
    priceNpr: 330,
    image: bakeryCroissant,
    featured: true,
    note: "Dark Couverture Batons",
  },
  {
    id: "cinnamon-roll",
    category: "bakery",
    name: "Cinnamon Roll",
    priceNpr: 320,
    image: bakeryCroissant,
    featured: false,
    note: "Ceylon Cinnamon · Glazed",
  },
  {
    id: "blueberry-muffin",
    category: "bakery",
    name: "Blueberry Muffin",
    priceNpr: 290,
    image: bakeryCroissant,
    featured: false,
    note: "Lemon Zest & Wild Berry",
  },

  // Breakfast & Brunch
  {
    id: "avocado-toast",
    category: "food",
    name: "Avocado Toast",
    priceNpr: 580,
    image: brunchAvocadoToast,
    featured: true,
    note: "Sourdough · Poached Egg",
  },
  {
    id: "classic-breakfast-plate",
    category: "food",
    name: "Classic Breakfast Plate",
    priceNpr: 690,
    image: brunchAvocadoToast,
    featured: true,
    note: "Farm Eggs · Roasted Tomatoes",
  },
  {
    id: "grilled-chicken-sandwich",
    category: "food",
    name: "Grilled Chicken Sandwich",
    priceNpr: 650,
    image: brunchAvocadoToast,
    featured: false,
    note: "Herb Marinade · Aged Cheddar",
  },
  {
    id: "berry-pancakes",
    category: "food",
    name: "Pancakes with Fresh Berries",
    priceNpr: 560,
    image: brunchAvocadoToast,
    featured: false,
    note: "Whipped Buttermilk · Maple",
  },

  // Desserts
  {
    id: "chocolate-brownie",
    category: "desserts",
    name: "Chocolate Brownie",
    priceNpr: 320,
    image: dessertTiramisu,
    featured: true,
    note: "70% Single-Estate Cacao",
  },
  {
    id: "cheesecake",
    category: "desserts",
    name: "Cheesecake",
    priceNpr: 460,
    image: dessertTiramisu,
    featured: true,
    note: "Caramelized Basque Style",
  },
  {
    id: "tiramisu",
    category: "desserts",
    name: "Tiramisu",
    priceNpr: 490,
    image: dessertTiramisu,
    featured: true,
    note: "House Espresso · Mascarpone",
  },

  // Cold Beverages (showcase mix matching signature cold menu requests)
  {
    id: "cold-brew-iced",
    category: "cold",
    itemTranslationKey: "cold-brew",
    name: "Cold Brew",
    priceNpr: 350,
    image: icedMatchaColdbrew,
    featured: true,
    note: "Over Hand-Cut Ice",
  },
  {
    id: "spanish-latte-iced",
    category: "cold",
    itemTranslationKey: "spanish-latte",
    name: "Spanish Latte",
    priceNpr: 440,
    image: icedMatchaColdbrew,
    featured: true,
    note: "Chilled · Caramel Swirl",
  },
  {
    id: "caramel-macchiato-iced",
    category: "cold",
    itemTranslationKey: "caramel-macchiato",
    name: "Caramel Macchiato",
    priceNpr: 430,
    image: icedMatchaColdbrew,
    featured: false,
    note: "Iced Espresso Cascade",
  },
];

export const cafeGalleryPhotos = [
  {
    id: "interior",
    src: cafeCounterAmbiance,
    title: "Espresso Counter & Shelf",
    spanClass: "md:col-span-7 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[440px]",
    clipDirection: "bottom",
  },
  {
    id: "latte",
    src: latteArtCloseup,
    title: "Rosette Microfoam",
    spanClass: "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[210px]",
    clipDirection: "right",
  },
  {
    id: "pastries",
    src: bakeryCroissant,
    title: "Warm Morning Viennoiserie",
    spanClass: "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[210px]",
    clipDirection: "top",
  },
  {
    id: "pourover",
    src: pourOverRitual,
    title: "Filter Pour-Over Craft",
    spanClass: "md:col-span-4 aspect-[4/5]",
    clipDirection: "left",
  },
  {
    id: "brunch",
    src: brunchAvocadoToast,
    title: "Sourdough & Seasonal Plates",
    spanClass: "md:col-span-4 aspect-[4/5]",
    clipDirection: "bottom",
  },
  {
    id: "interior-seat",
    captionKey: "interior",
    src: storyCafeInterior,
    title: "Sunlit Window Seating",
    spanClass: "md:col-span-4 aspect-[4/5]",
    clipDirection: "right",
  },
];
