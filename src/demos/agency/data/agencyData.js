import novaBrandPhoto from "../../../assets/agency/nova-brand.jpg";
import atelierCoatPhoto from "../../../assets/modora/prod-wool-coat.jpg";
import atelierEditorialPhoto from "../../../assets/modora/collection-editorial.jpg";
import cafeLightPhoto from "../../../assets/cafe/cafe-counter-ambiance.jpg";

export const agencyMedia = {
  novaBrandPhoto,
  atelierCoatPhoto,
  atelierEditorialPhoto,
  cafeLightPhoto,
};

export const agencyProjects = [
  {
    id: "nova",
    number: "01",
    name: "NOVA",
    category: "Brand Identity",
    year: "2026 Concept",
    theme: "light",
    accent: "#C6F35A",
    visualType: "nova-photo",
    image: novaBrandPhoto,
    shortDescription: "A modern identity system for a fictional lifestyle brand.",
    overview:
      "NOVA explores a tactile identity system for an imagined botanical apothecary and home essentials house. Rather than relying on ornate logos, the concept anchors recognition in stark Swiss grid proportions, blind-embossed paper stock, and smoked amber glass.",
    creativeDirection:
      "Warm stone neutrality paired with razor-sharp grotesque typography and dramatic directional studio shadow.",
    objectives: [
      "Establish unmistakable shelf presence without illustrative clutter",
      "Create a modular packaging label matrix scalable across 18 product sizes",
      "Unify tactile print stationery with clean digital storytelling",
    ],
    designApproach:
      "Built around a 12-column mathematical baseline where numerical batch codes become the primary visual ornament alongside calm negative space.",
    highlights: [
      "Monolithic Wordmark & Type Specimen",
      "Embossed Apothecary Packaging Matrix",
      "Modular Digital Lookbook Grid",
    ],
  },
  {
    id: "atelier",
    number: "02",
    name: "ATELIER",
    category: "E-commerce Website",
    year: "2026 Concept",
    theme: "dark",
    accent: "#F4F1EB",
    visualType: "atelier-editorial",
    image: atelierCoatPhoto,
    secondaryImage: atelierEditorialPhoto,
    shortDescription:
      "An elegant digital shopping experience for a fictional fashion brand.",
    overview:
      "ATELIER reimagines luxury apparel commerce as an unhurried editorial monograph. Full-bleed garment photography meets frictionless size selection and subtle motion transitions between collection looks.",
    creativeDirection:
      "Monumental runway framing contrasted against whisper-quiet product metadata and razor-thin hairline dividers.",
    objectives: [
      "Eliminate aggressive popups and noisy promotional chrome",
      "Translate lookbook storytelling smoothly into instant variant selection",
      "Maintain mobile ergonomics without losing wide-format fashion poise",
    ],
    designApproach:
      "Alternating alabaster surfaces with obsidian gallery transitions, keeping photography dominant and purchasing actions restrained yet immediate.",
    highlights: [
      "Full-Bleed Editorial Lookbook Navigation",
      "Asymmetric Product Grid & Quick Variant Drawer",
      "Tactile Coat & Cashmere Detail Study",
    ],
  },
  {
    id: "orbit",
    number: "03",
    name: "ORBIT",
    category: "SaaS Website",
    year: "2026 Concept",
    theme: "dark",
    accent: "#C6F35A",
    visualType: "orbit-ui",
    shortDescription:
      "A clean and expressive digital platform for a fictional technology startup.",
    overview:
      "ORBIT bridges high-contrast creative agency attitude with technical clarity for an imagined cloud observability startup. Instead of generic pastel gradients, ORBIT communicates speed through brutalist grid telemetry and electric lime focal anchors.",
    creativeDirection:
      "Technical precision inspired by aerospace instrumentation, monochrome data hierarchy, and crisp kinetic micro-bars.",
    objectives: [
      "Communicate complex infrastructure value in under five seconds",
      "Present live telemetry mockups with clear scannable hierarchy",
      "Maintain sub-second perceived responsiveness across interactions",
    ],
    designApproach:
      "Engineered a high-contrast UI component preview system pairing crisp mono tabular readouts against spacious #111111 canvas blocks.",
    highlights: [
      "Interactive Node & Latency Topology Visuals",
      "Brutalist SaaS Narrative Scroll",
      "Dark-Mode Developer Documentation Preview",
    ],
  },
  {
    id: "verve",
    number: "04",
    name: "VERVE",
    category: "Digital Campaign",
    year: "2026 Concept",
    theme: "lime",
    accent: "#111111",
    visualType: "verve-campaign",
    shortDescription:
      "A creative campaign concept for a fictional beverage brand.",
    overview:
      "VERVE is an energetic social, out-of-home, and interactive web launch concept for a fictional sparkling botanical citrus spritz. Oversized compressed headlines collide with electric #C6F35A contrast frames built to command attention mid-scroll.",
    creativeDirection:
      "High-voltage poster typography mixed with crisp geometric citrus refraction and bold stop-motion cadence.",
    objectives: [
      "Design thumb-stopping campaign visuals suited for portrait and widescreen formats",
      "Translate print billboard energy directly into interactive web typography",
      "Create cohesive graphic badges adaptable across cans, posters, and reels",
    ],
    designApproach:
      "Used extreme scale contrasts between 8rem display lockups and crisp utilitarian batch specs for instant campaign punch.",
    highlights: [
      "Electric Lime OOH Billboard System",
      "Kinetic Campaign Sticker & Badge Kit",
      "Interactive Flavor Notes Landing Canvas",
    ],
  },
  {
    id: "mono",
    number: "05",
    name: "MONO",
    category: "Web Design",
    year: "2026 Concept",
    theme: "light",
    accent: "#111111",
    visualType: "mono-architecture",
    image: cafeLightPhoto,
    shortDescription:
      "A minimalist website experience for a fictional architecture studio.",
    overview:
      "MONO presents residential concrete pavilions and timber studios through generous silence, horizontal scroll sequences, and blueprint-inspired indexing. Every interaction paces itself like walking through a sunlit gallery.",
    creativeDirection:
      "Pure structural restraint guided by shadow lines, travertine palettes, and serene typographic cadence.",
    objectives: [
      "Let architectural proportion breathe without heavy chrome borders",
      "Pair elevation photography with schematic floor notes",
      "Ensure effortless keyboard and mobile browsing across long galleries",
    ],
    designApproach:
      "Stripped navigation down to a single coordinate rail while letting wide elevation frames anchor the viewport.",
    highlights: [
      "Monolithic Elevation Gallery",
      "Architectural Plan & Material Index",
      "Calm Scroll-Driven Narrative Flow",
    ],
  },
];

export const agencyServices = [
  {
    id: "brand-identity",
    number: "01",
    title: "Brand Identity & Strategy",
    description:
      "Positioning, naming systems, wordmarks, typographic palettes, and comprehensive visual guidelines built to outlast trends.",
    deliverables: ["Positioning", "Identity Systems", "Brand Books"],
  },
  {
    id: "web-design-dev",
    number: "02",
    title: "Website Design & Development",
    description:
      "Custom responsive flagships engineered cleanly with modern architectural layouts and fluid interactive motion.",
    deliverables: ["Editorial Sites", "Interactive Demos", "Frontend Systems"],
  },
  {
    id: "ui-ux",
    number: "03",
    title: "UI/UX Design",
    description:
      "Intuitive user journeys, design token libraries, and conversion-focused interfaces validated from wireframe to launch.",
    deliverables: ["Design Systems", "Product UI", "Prototyping"],
  },
  {
    id: "creative-direction",
    number: "04",
    title: "Creative Direction",
    description:
      "Art direction, photography styling, digital storytelling frameworks, and cohesive campaign visual worlds.",
    deliverables: ["Art Direction", "Campaign Concepts", "Visual Worlds"],
  },
  {
    id: "digital-campaigns",
    number: "05",
    title: "Digital Marketing & Campaigns",
    description:
      "Launch narratives, modular social ad architectures, and landing page ecosystems crafted to convert attention.",
    deliverables: ["Launch Systems", "Social Visuals", "Conversion Copy"],
  },
  {
    id: "motion-content",
    number: "06",
    title: "Motion Design & Visual Content",
    description:
      "Scroll transitions, micro-interactions, and kinetic typography built around layout hierarchy.",
    deliverables: ["Scroll Choreography", "Micro-interactions", "Kinetic Type"],
  },
];

export const agencyProcessSteps = [
  {
    step: "01",
    title: "Discover",
    description: "Understanding the brand, audience, and goals.",
  },
  {
    step: "02",
    title: "Define",
    description: "Building the strategy and creative direction.",
  },
  {
    step: "03",
    title: "Design",
    description: "Creating the visual identity and digital experience.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Developing, refining, and launching the final solution.",
  },
];
