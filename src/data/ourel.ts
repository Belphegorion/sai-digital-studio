export interface ActDefinition {
  act: number;
  letter: string;
  word: string;
  processStep: string;
  processLabel: string;
  headline: string;
  lead: string;
  body: string;
  desktopAnchor: "lower-left" | "lower-right" | "upper-left" | "center-bottom";
}

export interface ClientBrand {
  name: string;
  slug: string;
  logo: string;
  sector: string;
  logoStatus: "verified" | "needs-vector-lock";
}

export interface WorkProject {
  id: number;
  slug: string;
  brand: string;
  title: string;
  categorySlug: "brand" | "performance" | "micro-drama" | "social" | "motion";
  categoryLabel: string;
  summary: string;
  poster: string;
  brandLogo: string;
  reelUrl: string | null;
  deliverables: string[];
  clientConfirmNeeded?: boolean;
}

export interface ServiceItem {
  num: string;
  slug: string;
  title: string;
  shortDescription: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  designation: string;
  company: string;
  quote: string;
  approved: true;
}

export interface StudioLocation {
  city: string;
  role: string;
  address: string;
  pin: string;
  notes: string;
  mapsQuery: string;
}

export const SITE_INFO = {
  brand: "Ourel Ads",
  tagline: "We build ideas that build brands.",
  description:
    "Ourel Ads is a creative production and advertising agency founded in 2022 across New Delhi and Bhopal, crafting brand films, performance video, micro-dramas, and motion systems in-house.",
  founded: 2022,
  email: "info@ourelads.com",
  phone: "+91 80762 92036",
  phoneHref: "tel:+918076292036",
  whatsappHref: "https://wa.me/918076292036",
  instagramHref: "https://instagram.com/ourelads",
  instagramHandle: "@ourelads",
  linkedinHref: "https://linkedin.com/company/ourel-ads",
  linkedinHandle: "/company/ourel-ads",
};

export const ONE_TAKE_ACTS: ActDefinition[] = [
  {
    act: 1,
    letter: "O",
    word: "Outreach",
    processStep: "01",
    processLabel: "Understand",
    headline: "We build ideas that build brands.",
    lead: "Brand films, performance video, and storytelling",
    body: "crafted in-house from first insight to final cut.",
    desktopAnchor: "lower-left",
  },
  {
    act: 2,
    letter: "U",
    word: "Understanding",
    processStep: "02",
    processLabel: "Strategise",
    headline: "Find the cultural truth.",
    lead: "Before a frame is shot, we map audience tension,",
    body: "category noise, and the single narrative hook worth owning.",
    desktopAnchor: "lower-right",
  },
  {
    act: 3,
    letter: "R",
    word: "Reach",
    processStep: "03",
    processLabel: "Create",
    headline: "Built to travel far.",
    lead: "Scripts, treatments, and visual systems engineered",
    body: "so the right buyer stops scrolling in the first two seconds.",
    desktopAnchor: "upper-left",
  },
  {
    act: 4,
    letter: "E",
    word: "Engagement",
    processStep: "04",
    processLabel: "Produce",
    headline: "Every frame earns attention.",
    lead: "In-house direction, casting, soundstage shoots, and post",
    body: "built simultaneously for cinema widescreen and 9:16 feeds.",
    desktopAnchor: "lower-left",
  },
  {
    act: 5,
    letter: "L",
    word: "Loyalty",
    processStep: "05",
    processLabel: "Deliver",
    headline: "Ideas that outlast the campaign.",
    lead: "Color, sound design, motion graphics, and performance variants",
    body: "delivered under one roof as a lasting brand world.",
    desktopAnchor: "lower-left",
  },
];

export const CONFIRMED_CLIENTS: ClientBrand[] = [
  { name: "Infinix", slug: "infinix", logo: "/images/clients/infinix.jpeg", sector: "Consumer Tech", logoStatus: "verified" },
  { name: "GoodScore", slug: "goodscore", logo: "/images/clients/goodscore.jpeg", sector: "FinTech", logoStatus: "verified" },
  { name: "Seekho", slug: "seekho", logo: "/images/clients/seekho.jpeg", sector: "EdTech", logoStatus: "verified" },
  { name: "Brands.live", slug: "brands-live", logo: "/images/clients/brands-live.jpeg", sector: "SaaS", logoStatus: "verified" },
  { name: "GoCredit", slug: "gocredit", logo: "/images/clients/gocredit.jpeg", sector: "FinTech", logoStatus: "verified" },
  { name: "Vyapar", slug: "vyapar", logo: "/images/clients/vyapar.jpeg", sector: "SME Software", logoStatus: "verified" },
  { name: "Bansal Group", slug: "bansal-group", logo: "/images/clients/bansal-group.jpeg", sector: "Enterprise", logoStatus: "verified" },
  { name: "FatakPay", slug: "fatakpay", logo: "/images/clients/fatakpay.jpeg", sector: "FinTech", logoStatus: "verified" },
  { name: "Bachatt", slug: "bachatt", logo: "/images/clients/bachatt.jpeg", sector: "FinTech", logoStatus: "verified" },
  { name: "Jar", slug: "jar", logo: "/images/clients/jar.jpeg", sector: "Wealth Tech", logoStatus: "verified" },
  { name: "Oolka", slug: "oolka", logo: "/images/clients/oolka.png", sector: "Consumer FinTech", logoStatus: "needs-vector-lock" },
  { name: "Dainik Bhaskar", slug: "dainik-bhaskar", logo: "/images/clients/dainik-bhaskar.png", sector: "Media", logoStatus: "needs-vector-lock" },
  { name: "Guru", slug: "guru", logo: "/images/clients/guru.jpeg", sector: "Consumer App", logoStatus: "needs-vector-lock" },
  { name: "HabitGold", slug: "habit-gold", logo: "/images/clients/habit-gold.jpeg", sector: "Gold Savings", logoStatus: "needs-vector-lock" },
  { name: "upGrad", slug: "upgrad", logo: "/images/reels/upgrad.jpg", sector: "EdTech", logoStatus: "needs-vector-lock" },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: 1,
    slug: "infinix-product-launch",
    brand: "Infinix",
    title: "Product Launch Campaign",
    categorySlug: "brand",
    categoryLabel: "Brand Film",
    summary: "Flagship device launch film pairing high-contrast product choreography with digital cutdowns.",
    poster: "/images/clients/infinix.jpeg",
    brandLogo: "/images/clients/infinix.jpeg",
    reelUrl: null,
    deliverables: ["Brand Film", "Product Cinematography", "Cutdowns"],
    clientConfirmNeeded: true,
  },
  {
    id: 2,
    slug: "goodscore-financial",
    brand: "GoodScore",
    title: "Financial Wellbeing Ad",
    categorySlug: "performance",
    categoryLabel: "Performance",
    summary: "Conversion-led performance video creative built around everyday credit clarity and first-3-second hooks.",
    poster: "/images/reels/good-score.jpg",
    brandLogo: "/images/clients/goodscore.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/good-score.mp4",
    deliverables: ["Performance Ads", "Hook Variations", "A/B Cuts"],
  },
  {
    id: 3,
    slug: "seekho-learning",
    brand: "Seekho",
    title: "Learning Platform Reel",
    categorySlug: "performance",
    categoryLabel: "Performance",
    summary: "Story-driven acquisition reels translating complex skill upgrades into relatable, fast-paced hooks.",
    poster: "/images/reels/seekho.jpg",
    brandLogo: "/images/clients/seekho.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/seekho.mp4",
    deliverables: ["Micro-Drama Reels", "Performance Video", "Casting"],
  },
  {
    id: 4,
    slug: "brands-live-creator",
    brand: "Brands.live",
    title: "Creator Economy Film",
    categorySlug: "brand",
    categoryLabel: "Brand Film",
    summary: "Brand film and motion showcase demonstrating automated festive marketing workflows for Indian SMBs.",
    poster: "/images/reels/brand-live.jpg",
    brandLogo: "/images/clients/brands-live.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/brand-live.mp4",
    deliverables: ["Brand Film", "Product UI Motion", "Social Cuts"],
  },
  {
    id: 5,
    slug: "gocredit-micro-drama",
    brand: "GoCredit",
    title: "Credit Score Micro-Drama",
    categorySlug: "micro-drama",
    categoryLabel: "Micro-Drama",
    summary: "Episodic character-driven vertical dramas turning credit anxiety into memorable social conversations.",
    poster: "/images/reels/go-credit.jpg",
    brandLogo: "/images/clients/gocredit.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/go-credit.mp4",
    deliverables: ["Micro-Drama", "Scriptwriting", "9:16 Series"],
  },
  {
    id: 6,
    slug: "vyapar-storytelling",
    brand: "Vyapar",
    title: "SME Storytelling Series",
    categorySlug: "social",
    categoryLabel: "Social",
    summary: "Grounded merchant storytelling connecting billing software utility to everyday shopkeeper pride.",
    poster: "/images/reels/vyapar.jpg",
    brandLogo: "/images/clients/vyapar.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/vyapar.mp4",
    deliverables: ["Storytelling Series", "Regional Casting", "Performance"],
  },
  {
    id: 7,
    slug: "bansal-brand-identity",
    brand: "Bansal Group",
    title: "Brand Identity Film",
    categorySlug: "brand",
    categoryLabel: "Brand Film",
    summary: "Institutional brand film uniting multi-vertical heritage under one restrained architectural visual language.",
    poster: "/images/clients/bansal-group.jpeg",
    brandLogo: "/images/clients/bansal-group.jpeg",
    reelUrl: null,
    deliverables: ["Brand Film", "Direction", "Sound Design"],
    clientConfirmNeeded: true,
  },
  {
    id: 8,
    slug: "fatakpay-bnpl",
    brand: "FatakPay",
    title: "BNPL Awareness Campaign",
    categorySlug: "performance",
    categoryLabel: "Performance",
    summary: "Direct-response explainer and scenario ads simplifying instant credit access for working professionals.",
    poster: "/images/reels/fatak-pay.jpg",
    brandLogo: "/images/clients/fatakpay.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/fatak-pay.mp4",
    deliverables: ["Performance Creative", "Motion Overlays", "Multi-Ratio Cuts"],
  },
  {
    id: 9,
    slug: "bachatt-social",
    brand: "Bachatt",
    title: "Social Media Content",
    categorySlug: "social",
    categoryLabel: "Social",
    summary: "High-frequency daily savings reels combining kinetic motion graphics with punchy creator delivery.",
    poster: "/images/reels/bachatt.jpg",
    brandLogo: "/images/clients/bachatt.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/bachatt.mp4",
    deliverables: ["Social Reels", "Motion GFX", "Monthly Retainer"],
  },
  {
    id: 10,
    slug: "jar-habit-motion",
    brand: "Jar",
    title: "Micro-Savings Motion Reel",
    categorySlug: "motion",
    categoryLabel: "Motion",
    summary: "Motion-led product communication translating automated digital gold savings into crisp visual beats.",
    poster: "/images/reels/jar.jpg",
    brandLogo: "/images/clients/jar.jpeg",
    reelUrl: "https://ourelads.com/assets/reels/jar.mp4",
    deliverables: ["Motion Graphics", "Explainer GFX", "9:16 Delivery"],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    num: "01",
    slug: "performance-marketing-videos",
    title: "Performance Marketing Videos",
    shortDescription:
      "Short-form videos designed around attention, conversion, leads and product communication.",
    deliverables: ["Hooks", "Product demos", "Lead gen", "A/B cuts"],
  },
  {
    num: "02",
    slug: "brand-films-tvcs",
    title: "Brand Films & TVCs",
    shortDescription:
      "High-quality brand films, TVCs, product films and campaign films that define identity.",
    deliverables: ["TVC", "Brand film", "Product film"],
  },
  {
    num: "03",
    slug: "micro-dramas-storytelling",
    title: "Micro-Dramas & Storytelling",
    shortDescription:
      "Short narrative content built around real-life situations, characters and emotional arcs.",
    deliverables: ["Scripts", "Casting", "Series"],
  },
  {
    num: "04",
    slug: "creative-production",
    title: "Creative Production",
    shortDescription:
      "Complete production: Research → Concept → Script → Casting → Shoot → Edit → Delivery.",
    deliverables: ["Direction", "Shoot", "Post"],
  },
  {
    num: "05",
    slug: "content-marketing",
    title: "Content Marketing",
    shortDescription:
      "Strategic content creation for brands across all digital platforms and touchpoints.",
    deliverables: ["Calendars", "Campaigns", "Series"],
  },
  {
    num: "06",
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription:
      "Creative-led digital marketing and brand communication that drives measurable results.",
    deliverables: ["Media", "Creative", "Growth"],
  },
  {
    num: "07",
    slug: "social-media-content",
    title: "Social Media Content",
    shortDescription:
      "Reels, short-form videos, campaign creatives and social-first storytelling for all platforms.",
    deliverables: ["Reels", "Creatives", "Thumbnails"],
  },
  {
    num: "08",
    slug: "motion-graphics",
    title: "Motion Graphics & Visual GFX",
    shortDescription:
      "Motion graphics, explainer videos, product animations and branded visual content.",
    deliverables: ["Motion", "Explainers", "GFX"],
  },
];

export const APPROVED_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 6,
    name: "Rohit Sharma",
    designation: "Marketing Director",
    company: "Infinix",
    quote:
      "Ourel Ads transformed our digital presence. The brand film they produced completely changed how our audience perceives us. Their team is creative, professional, and delivers beyond expectations.",
    approved: true,
  },
  {
    id: 7,
    name: "Priya Patel",
    designation: "Founder",
    company: "GoodScore",
    quote:
      "Working with Ourel was a breeze. They understood our vision from day one and executed the performance videos perfectly. Our conversion rates have seen a significant bump since we launched the campaign.",
    approved: true,
  },
  {
    id: 8,
    name: "Amit Desai",
    designation: "CMO",
    company: "Seekho",
    quote:
      "Their understanding of storytelling and modern marketing is unmatched. The micro-dramas they created for our brand went viral within a week. Highly recommend them for any creative production needs.",
    approved: true,
  },
];

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
  needsClientInput: boolean;
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: "50+",
    label: "Brands partnered",
    detail: "Across FinTech, EdTech, Consumer Tech, and D2C [NEEDS CLIENT INPUT — confirm exact count]",
    needsClientInput: true,
  },
  {
    value: "1,000+",
    label: "Videos produced",
    detail: "Brand films, TVCs, performance cuts, and micro-dramas [NEEDS CLIENT INPUT — confirm exact count]",
    needsClientInput: true,
  },
  {
    value: "100M+",
    label: "Cumulative views",
    detail: "Reported across organic & paid campaigns [NEEDS CLIENT INPUT — confirm analytics source]",
    needsClientInput: true,
  },
  {
    value: "02",
    label: "In-house studios",
    detail: "New Delhi HQ (110034) and MP Nagar studio, Bhopal — active since 2022",
    needsClientInput: false,
  },
];

export const STUDIOS: StudioLocation[] = [
  {
    city: "New Delhi HQ",
    role: "Strategy, Brand Films & Key Accounts",
    address: "New Delhi, Delhi 110034, India",
    pin: "PIN 110034",
    notes: "Client servicing, campaign scripting, casting & post-production leadership.",
    mapsQuery: "https://maps.google.com/?q=New+Delhi+110034+India",
  },
  {
    city: "Bhopal Studio",
    role: "In-House Soundstage & High-Velocity Shoot Unit",
    address: "MP Nagar, Bhopal, Madhya Pradesh, India",
    pin: "MP NAGAR",
    notes: "Dedicated multi-set shoot floor, lighting grid, edit bays & motion desk.",
    mapsQuery: "https://maps.google.com/?q=MP+Nagar+Bhopal+Madhya+Pradesh",
  },
];

export const BUDGET_TIERS = [
  "Under ₹1L",
  "₹1–5L",
  "₹5–15L",
  "₹15–50L",
  "₹50L+",
];
