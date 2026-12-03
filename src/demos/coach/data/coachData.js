import heroPortrait from "../../../assets/modora/hero-editorial.jpg";
import deskLifestyle from "../../../assets/modora/promo-lifestyle.jpg";
import studioEditorial from "../../../assets/modora/collection-editorial.jpg";
import groupWorkshop from "../../../assets/about1.jpg";
import strategyWhiteboard from "../../../assets/about2.jpg";
import executiveMentorship from "../../../assets/about3.jpg";
import oneOnOneConnection from "../../../assets/about5.jpg";
import quietSpace from "../../../assets/cafe/story-cafe-interior.jpg";

export const coachMedia = {
  heroPortrait,
  aboutPortrait: heroPortrait,
  deskLifestyle,
  studioEditorial,
  groupWorkshop,
  strategyWhiteboard,
  executiveMentorship,
  oneOnOneConnection,
  quietSpace,
};

export const coachPrograms = [
  {
    id: "one-on-one",
    title: "One-on-One Coaching",
    shortLabel: "Private Advisory",
    tagline: "Deep-focus partnership for personal clarity and intentional momentum.",
    summary:
      "Weekly or bi-weekly private sessions designed to untangle complex decisions, refine daily rhythms, and align goals with calm execution.",
    duration: "12 Weeks (Illustrative)",
    cadence: "Weekly 60-minute private sessions",
    format: "Private video sessions + async voice notes",
    image: oneOnOneConnection,
    imageAlt: "Fictional editorial scene representing private one-on-one coaching alignment",
    whoItIsFor: [
      "Founders, executives, and independent professionals navigating a pivotal transition",
      "High-performing leaders feeling stretched thin without a clear strategic compass",
      "Individuals ready to replace reactive urgency with calm, intentional leadership",
    ],
    challenges: [
      "Persistent decision fatigue across competing priorities and responsibilities",
      "Outgrowing past definitions of success without a clear plan for the next stage",
      "Struggling to protect deep work, boundaries, and personal energy consistently",
    ],
    approach:
      "Rather than prescribing rigid templates, every session begins with what matters most right now. Together we map core bottlenecks, simplify commitments, design repeatable weekly habits, and review progress transparently.",
    included: [
      "90-minute Clarity & Direction Foundation Intensive",
      "12 private 60-minute coaching conversations (bi-weekly or weekly pacing)",
      "Custom Decision & Priority Map shared between sessions",
      "Thoughtful mid-week check-ins for timely perspective and accountability",
    ],
    sessionStructure: [
      {
        step: "01",
        phase: "Weeks 1 – 3: Clarity Audit",
        description:
          "Audit commitments, clarify non-negotiable values, and define one grounded 90-day horizon.",
      },
      {
        step: "02",
        phase: "Weeks 4 – 8: Rhythm & Execution",
        description:
          "Install sustainable leadership boundaries, weekly review rituals, and calm communication habits.",
      },
      {
        step: "03",
        phase: "Weeks 9 – 12: Integration",
        description:
          "Stress-test new systems under real-world pressure and build a self-sustaining operating cadence.",
      },
    ],
    faqs: [
      {
        q: "How do I know if One-on-One Coaching is the right format?",
        a: "If you prefer confidential, individualized attention adapted directly to your calendar, leadership role, and personal context, this format provides direct flexibility. (Placeholder demo description.)",
      },
      {
        q: "What happens during the Discovery Call?",
        a: "We spend 25 minutes discussing where you feel stuck, what progress looks like over the next quarter, and whether this coaching style fits your goals.",
      },
      {
        q: "Is there homework between sessions?",
        a: "Light, practical reflections or single focused experiments—never busywork designed to overwhelm an already full week.",
      },
    ],
  },
  {
    id: "group",
    title: "Group Coaching",
    shortLabel: "Peer Cohort",
    tagline: "Structured growth alongside thoughtful peers walking the same path.",
    summary:
      "Intimate small-cohort discussions combining guided frameworks, peer accountability, and honest reflection in a supportive editorial circle.",
    duration: "8 Weeks (Illustrative)",
    cadence: "Bi-weekly 90-minute cohort salons",
    format: "Small curated cohort of 8–10 participants",
    image: groupWorkshop,
    imageAlt: "Fictional group workshop setting around a studio table",
    whoItIsFor: [
      "Creators, consultants, and managers seeking grounded peer accountability",
      "Professionals building new habits who thrive on shared reflection and perspective",
      "Lifelong learners wanting structured momentum without isolated guesswork",
    ],
    challenges: [
      "Feeling isolated when making meaningful career or personal pivots",
      "Losing consistency on important goals once initial enthusiasm fades",
      "Overthinking next steps instead of testing small, clear actions",
    ],
    approach:
      "Growth accelerates when thoughtful people gather in an honest, low-ego room. Each salon pairs a concise strategic framework with guided hot-seat coaching and concrete two-week commitments.",
    included: [
      "Four 90-minute live facilitated cohort sessions",
      "Curated Reflection & Weekly Action Workbook (digital PDF format)",
      "Structured Accountability Pairs matched inside the cohort",
      "Dedicated Q&A salon closing the eight-week cycle",
    ],
    sessionStructure: [
      {
        step: "01",
        phase: "Salons 1 – 2: Direction & Focus",
        description:
          "Clarify your central quarter intention and strip away low-leverage obligations.",
      },
      {
        step: "02",
        phase: "Salons 3 – 4: Confidence in Motion",
        description:
          "Practice consistent weekly delivery through peer feedback and realistic pacing.",
      },
      {
        step: "03",
        phase: "Closing Salon: Continuity Plan",
        description:
          "Synthesize lessons learned into a simple 90-day personal operating rhythm.",
      },
    ],
    faqs: [
      {
        q: "How large is each cohort?",
        a: "Cohorts are intentionally capped at around eight to ten participants so every voice has space to share openly.",
      },
      {
        q: "What if I miss a live salon?",
        a: "Key framework summaries and reflection prompts are shared afterward so you stay aligned with your accountability partner.",
      },
      {
        q: "Are cohort discussions confidential?",
        a: "Yes. Every group opens with shared agreements around privacy, candor, and mutual respect.",
      },
    ],
  },
  {
    id: "business-mentorship",
    title: "Business Mentorship",
    shortLabel: "Founder & Studio Advisory",
    tagline: "Calm strategic architecture for founders building enduring, human-centered businesses.",
    summary:
      "Hands-on mentorship bridging positioning, client experience, sustainable pricing, and operational clarity for boutique studios and service founders.",
    duration: "16 Weeks (Illustrative)",
    cadence: "Twice-monthly 75-minute strategy reviews",
    format: "Executive strategy sessions + positioning audit",
    image: executiveMentorship,
    imageAlt: "Fictional strategic business mentorship consultation over an oak desk",
    whoItIsFor: [
      "Studio owners, independent consultants, and solo founders scaling sustainably",
      "Service businesses transitioning from feast-or-famine referrals to calm predictability",
      "Leaders redesigning offers, messaging, and boundaries around life priorities",
    ],
    challenges: [
      "Revenue growth arriving at the cost of evenings, weekends, and creative focus",
      "Unclear positioning that makes every client proposal feel reinvented from scratch",
      "Difficulty delegating or simplifying workflows without diluting quality",
    ],
    approach:
      "We treat your business as an ecosystem—examining offer clarity, client onboarding, pricing confidence, and weekly leadership cadence so profitability supports life rather than consuming it.",
    included: [
      "Comprehensive Offer, Positioning & Client Journey Review",
      "8 strategic 75-minute mentorship sessions over four months",
      "Proposal & Scope Clarity Templates adapted to your brand voice",
      "Direct asynchronous feedback on messaging, offers, or leadership decisions",
    ],
    sessionStructure: [
      {
        step: "01",
        phase: "Month 1: Positioning & Offer Clarity",
        description:
          "Refine core services, articulate undeniable client value, and simplify pricing tiers.",
      },
      {
        step: "02",
        phase: "Months 2 – 3: Sustainable Delivery",
        description:
          "Streamline onboarding, client communication boundaries, and weekly founder focus.",
      },
      {
        step: "03",
        phase: "Month 4: Calm Growth Horizon",
        description:
          "Build a repeatable pipeline rhythm that protects craft, margin, and personal energy.",
      },
    ],
    faqs: [
      {
        q: "How does Business Mentorship differ from general life coaching?",
        a: "While life alignment remains foundational, sessions dive directly into commercial decisions—offers, positioning, pricing clarity, and studio operations.",
      },
      {
        q: "Is this only for large teams?",
        a: "No. It is equally well-suited to independent founders, boutique agencies, and small studios under ten people.",
      },
      {
        q: "Do we review actual business materials?",
        a: "Yes. We routinely refine service pages, onboarding outlines, and quarterly roadmaps during advisory cycles.",
      },
    ],
  },
];

export const coachTestimonials = [
  {
    id: "testimonial-elena",
    quote:
      "Working together helped me step out of constant reaction mode. Within six weeks, I redesigned how my studio schedules client work and reclaimed calm mornings for strategic thinking.",
    author: "Elena Vance",
    role: "Creative Director, Independent Studio (Fictional Sample Client)",
    program: "Business Mentorship",
  },
  {
    id: "testimonial-marcus",
    quote:
      "There is no loud hustle noise here—just thoughtful questions that cut straight through hesitation. I entered feeling scattered across four directions and left with one clear plan I actually kept.",
    author: "Marcus Chen",
    role: "Product Lead & Advisor (Fictional Sample Client)",
    program: "One-on-One Coaching",
  },
  {
    id: "testimonial-sofia",
    quote:
      "The cohort circle gave me language for boundaries I had avoided for years. Hearing peers navigate similar transitions made consistent action feel grounded rather than intimidating.",
    author: "Sofia Alvarez",
    role: "Architectural Consultant (Fictional Sample Client)",
    program: "Group Coaching",
  },
];

export const coachArticles = [
  {
    slug: "how-to-find-clarity-when-you-feel-stuck",
    title: "How to Find Clarity When You Feel Stuck",
    category: "Clarity",
    date: "October 14, 2025",
    readTime: "5 min read",
    featured: true,
    image: deskLifestyle,
    imageAlt: "Sunlit travertine desk with coffee and linen journal",
    excerpt:
      "Why forcing a five-year answer rarely works when you feel overwhelmed—and how three quiet questions restore direction within a single afternoon.",
    content: [
      "Most moments of feeling stuck do not come from a lack of ambition or capability. They arrive when too many half-formed expectations compete for your attention at once.",
      "When everything feels urgent, the mind confuses motion with direction. We open more tabs, collect more opinions, and mistake exhaustion for progress—only to end the week further from a genuine decision.",
      "Clarity rarely arrives through dramatic reinvention. More often, it begins with subtraction: naming what you are willing to pause for the next ninety days so one meaningful priority finally has room to breathe.",
      "Try setting aside thirty uninterrupted minutes with pen and paper. Ask yourself three questions: What commitment is draining energy without creating alignment? What single conversation have I postponed that would restore momentum? And if this quarter only accomplished one enduring shift, what would deserve my quiet best?",
      "Once the noise settles, the next honest step usually looks smaller—and far more doable—than we feared.",
    ],
  },
  {
    slug: "building-confidence-through-consistent-action",
    title: "Building Confidence Through Consistent Action",
    category: "Confidence",
    date: "September 28, 2025",
    readTime: "4 min read",
    featured: false,
    image: strategyWhiteboard,
    imageAlt: "Quiet planning session over handwritten notes",
    excerpt:
      "Confidence is rarely a prerequisite for starting. It is the quiet byproduct of keeping small promises to yourself under ordinary conditions.",
    content: [
      "We often treat confidence like a mood we have to summon before stepping onto a bigger stage. In practice, waiting to feel ready keeps capable people parked at the starting line.",
      "Real self-trust is built downstream from behavior. Every time you define a modest, honest commitment—writing for forty minutes, making the outreach call, closing the laptop at six—and follow through without drama, you gather evidence that your word means something.",
      "Consistency does not mean intensity. Grand resolutions fail because they rely on peak willpower rather than repeatable architecture. Smaller actions anchored to steady daily rhythms outlast bursts of adrenaline every time.",
      "Start with one keystone promise narrow enough that you can honor it even on a Tuesday afternoon when energy runs low. Let steady repetition do what perfectionism never could.",
    ],
  },
  {
    slug: "the-power-of-setting-meaningful-goals",
    title: "The Power of Setting Meaningful Goals",
    category: "Leadership",
    date: "September 9, 2025",
    readTime: "6 min read",
    featured: false,
    image: studioEditorial,
    imageAlt: "Minimal editorial workspace bathed in natural warm light",
    excerpt:
      "Moving beyond borrowed metrics to design goals anchored in your season of life, craft standards, and long-term sustainability.",
    content: [
      "Many ambitious professionals work relentlessly toward targets they never consciously chose. Borrowed milestones—bigger headcount, louder visibility, constant availability—often look impressive from afar while feeling hollow up close.",
      "A meaningful goal answers two tests simultaneously: it stretches your craft while honoring the life you want to inhabit while pursuing it.",
      "Before mapping quarterly targets, step back to consider both outcomes and cadence. What does success look like externally, and how do your days need to feel internally for that growth to remain sustainable?",
      "When your goals reflect genuine conviction rather than comparison, discipline softens into stewardship. You stop negotiating with every distraction because your direction finally belongs to you.",
    ],
  },
  {
    slug: "designing-calm-weekly-rhythms-for-founders",
    title: "Designing Calm Weekly Rhythms for Founders",
    category: "Business",
    date: "August 21, 2025",
    readTime: "5 min read",
    featured: false,
    image: quietSpace,
    imageAlt: "Calm architectural room with natural oak and plaster",
    excerpt:
      "How a 45-minute Friday review protects creative depth, stabilizes client communication, and simplifies Monday mornings.",
    content: [
      "Chaos in a growing business usually traces back to unscheduled transitions. When weeks blur together without reflection, urgent client requests dictate every hour.",
      "Installing a calm 45-minute weekly review creates a clean threshold between finishing and beginning. Capture open loops, review upcoming commitments, protect two deep-work blocks before meetings fill them, and step away cleanly.",
      "Calm leadership is not slower; it is deliberate. When your calendar reflects clear boundaries, your team and clients experience steadier presence and sharper decisions.",
    ],
  },
];

export const coachFaqs = [
  {
    q: "Are the ELEVATE testimonials and client results real?",
    a: "No. ELEVATE is a fictional personal brand and coaching demonstration created exclusively for the Legacy IT portfolio. All names, sample testimonials, articles, and contact details are illustrative placeholders.",
  },
  {
    q: "How does the Discovery Call booking demo work?",
    a: "Selecting a program, date, time, and submitting the form displays an interactive confirmation preview directly in your browser. No data is transmitted to a live backend or payment processor.",
  },
  {
    q: "Who would this coaching website structure serve in real life?",
    a: "This editorial architecture is designed for executive coaches, business mentors, leadership advisors, and personal development brands seeking high trust, calm authority, and effortless booking clarity.",
  },
  {
    q: "Can Legacy IT customize a similar platform for a real coaching brand?",
    a: "Yes. Return to the main Legacy IT portfolio via the top bar to inquire about custom brand strategy, editorial design, scheduling integrations, and multilingual web development.",
  },
];
