export interface JourneyStage {
  step: number;
  num: string;
  phase: string;
  title: string;
  headline: string;
  lead: string;
  body: string;
  iconKey: "consultation" | "prewedding" | "capture" | "grading" | "album";
}

export interface ShowcaseHighlight {
  name: string;
  slug: string;
  image: string;
  category: string;
  alt: string;
}

export interface PortfolioEntry {
  id: number;
  slug: string;
  coupleOrSubject: string;
  title: string;
  categorySlug: "wedding" | "pre-wedding" | "candid" | "engagement" | "fashion";
  categoryLabel: string;
  locationNote: string;
  summary: string;
  image: string;
  youtubeId?: string;
  youtubeEmbed?: string;
  deliverables: string[];
  clientConfirmNeeded?: boolean;
}

export interface StudioFilm {
  id: string;
  title: string;
  subtitle: string;
  youtubeId: string;
  embedUrl: string;
  poster: string;
  category: string;
}

export interface StudioService {
  num: string;
  slug: string;
  serviceId: number;
  title: string;
  tagline: string;
  shortDescription: string;
  deliverables: string[];
  galleryImages: string[];
  needsClientCopy?: boolean;
}

export interface PackageTier {
  id: string;
  group: "cinematic" | "professional" | "bothside" | "prewedding";
  groupTitle: string;
  name: string;
  badge?: string;
  featured?: boolean;
  pricingByDays: { label: string; days: number; price: string }[];
  features: string[];
  deliveryNote?: string;
}

export interface LegalClause {
  num: string;
  title: string;
  summary: string;
}

export const SITE_INFO = {
  brand: "Sai Digital Studio",
  legalName: "THE SAI DIGITAL STUDIO",
  heroBadge: "Wedding · Pre-Wedding · Candid · Films",
  tagline: "Premium photography for your once-in-a-lifetime moments.",
  heroSubtitle:
    "Based in Jagatsinghpur, Odisha. We capture authentic emotions with a cinematic, luxury finish.",
  description:
    "Sai Digital Studio offers premium wedding, pre-wedding, candid, fashion photography and cinematic wedding films in Jagatsinghpur, Cuttack, Bhubaneswar, Puri and Paradeep, Odisha.",
  founded: 2018,
  email: "info@saidigitalstudio.in",
  phone: "+91 79786 81115",
  phoneHref: "tel:+917978681115",
  whatsappHref: "https://wa.me/917978681115?text=Hi",
  facebookHref: "https://www.facebook.com/saidigitalstudio.in/",
  youtubeHref: "https://www.youtube.com/channel/UCpQUEOxH5znTbDWcE81qw2w",
  address: "Redhua, Jagatsinghpur, Odisha 754104, India",
  pinCode: "754104",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.4952156733607!2d86.20783391439588!3d20.321150816933866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a197f44ef14fe0d%3A0xcb57b72c7798d97b!2sSai+Digital+Studio!5e0!3m2!1sen!2sin!4v1556711561712!5m2!1sen!2sin",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Sai+Digital+Studio+Redhua+Jagatsinghpur+Odisha+754104",
  geo: { lat: 20.3211508, lng: 86.2078339 },
  areasServed: ["Jagatsinghpur", "Cuttack", "Bhubaneswar", "Puri", "Paradeep"],
  showreelYoutubeId: "nehDM6-XA_k",
  showreelEmbedUrl: "https://www.youtube.com/embed/nehDM6-XA_k?autoplay=1&rel=0",
  footerCraftStatement:
    "We provide best services of photography, cinematography and all the related craftsmanship. Our art arises from the best of our abilities with perfect finesse, expertise skills and undying dedication.",
};

export const FOUNDER_PROFILE = {
  name: "Biswajit Biswal",
  role: "Founder · Lead Photographer & Cinematographer",
  education: "Studied Photography, Cinematography & Photojournalism at Biju Patnaik Film and Television Institute of Odisha",
  portrait: "/images/sai/biswal.jpg",
  paragraphs: [
    "When God made humans, he gave them eyes to view, live and encompass the moment then and there. But what about the days after the moment has passed? That is where we come in — to capture and enliven the feelings and memories once again and forever.",
    "My name is Biswajit Biswal. I studied Photography, Cinematography, and Photojournalism at Biju Patnaik Film and Television Institute of Odisha.",
    "Established since 2018, our work is not just a job but a passion — to immortalise the events, moments, experiences, and family bonds we witness.",
    "For us, clients are never just bookings; they become part of our extended family. Collecting genuine tokens of joy across Odisha celebrations is our craft.",
  ],
};

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: 1,
    num: "01",
    phase: "Planning & Dates",
    title: "Consultation",
    headline: "Your date, venue, and vision mapped clearly.",
    lead: "Share your ceremony schedule across Jagatsinghpur, Cuttack, Bhubaneswar, Puri, or Paradeep.",
    body: "We confirm crew availability, select your photography and cinema tier, and lock your booking with transparent terms.",
    iconKey: "consultation",
  },
  {
    step: 2,
    num: "02",
    phase: "Couple Session",
    title: "Pre-Wedding",
    headline: "Location scouting, styling, and relaxed direction.",
    lead: "Romantic couple portraits tailored to coastal light, heritage architecture, and natural chemistry.",
    body: "Included guidance on timing, wardrobe palettes, and unforced posing before your wedding week begins.",
    iconKey: "prewedding",
  },
  {
    step: 3,
    num: "03",
    phase: "Ceremony",
    title: "Ceremony Capture",
    headline: "Every ritual and unscripted glance preserved.",
    lead: "Traditional ceremony coverage paired discreetly with candid storytellers and calibrated 4K cinema rigs.",
    body: "From intimate haldi mornings and baraat energy to quiet bidai farewells — without missing a single family member.",
    iconKey: "capture",
  },
  {
    step: 4,
    num: "04",
    phase: "Post-Production",
    title: "Cinema Edit & Color",
    headline: "Color-graded storytelling and sound design.",
    lead: "Raw pictures shared promptly within 1–3 days after events while our edit desk crafts your teaser, reels, and wedding film.",
    body: "Timeless warm color grading that keeps skin tones honest and silk tones rich decades later.",
    iconKey: "grading",
  },
  {
    step: 5,
    num: "05",
    phase: "Heirloom",
    title: "Albums & Delivery",
    headline: "Handcrafted photobooks built to outlast trends.",
    lead: "Select favourites within 7 days of previewing; albums and final edited wedding movies deliver within 45 days (4–8 weeks by package).",
    body: "Presented in archival print quality with digital online access and backup options per your selected package.",
    iconKey: "album",
  },
];

export const SHOWCASE_HIGHLIGHTS: ShowcaseHighlight[] = [
  {
    name: "Wedding Ceremony",
    slug: "wedding-ceremony",
    image: "/images/sai/cat-wedding.jpg",
    category: "Wedding · Jagatsinghpur",
    alt: "Traditional Odisha wedding ceremony rituals captured by Sai Digital Studio",
  },
  {
    name: "Pre-Wedding Portrait",
    slug: "prewedding-portrait",
    image: "/images/sai/cat-prewedding.jpg",
    category: "Pre-Wedding",
    alt: "Romantic pre-wedding couple portrait in warm natural light",
  },
  {
    name: "Raja & Moni",
    slug: "raja-moni",
    image: "/images/sai/raja-moni.jpg",
    category: "Candid Story",
    alt: "Raja and Moni wedding portrait captured outdoors by Sai Digital Studio",
  },
  {
    name: "Candid Moments",
    slug: "candid-moments",
    image: "/images/sai/cat-candid.jpg",
    category: "Candid",
    alt: "Unposed joyful candid bridal celebration",
  },
  {
    name: "Editorial Fashion",
    slug: "editorial-fashion",
    image: "/images/sai/cat-fashion.jpg",
    category: "Fashion",
    alt: "Editorial fashion portrait session photographed in studio lighting",
  },
  {
    name: "Bridal Elegance",
    slug: "bridal-elegance",
    image: "/images/sai/hero-1.jpg",
    category: "Wedding Film Still",
    alt: "Indian bride and groom holding hands in embroidered pastel attire with floral garlands",
  },
  {
    name: "Golden Hour Couple",
    slug: "golden-hour",
    image: "/images/sai/hero-3.jpg",
    category: "Pre-Wedding",
    alt: "Couple photographed in warm afternoon golden light",
  },
  {
    name: "Sacred Vows",
    slug: "sacred-vows",
    image: "/images/sai/hero-4.jpg",
    category: "Wedding",
    alt: "Intimate Indian wedding mandap ceremony photograph",
  },
];

export const PORTFOLIO_ITEMS: PortfolioEntry[] = [
  {
    id: 1,
    slug: "raja-moni-wedding-story",
    coupleOrSubject: "Raja & Moni",
    title: "Raja & Moni — Wedding Celebration",
    categorySlug: "wedding",
    categoryLabel: "Wedding",
    locationNote: "Odisha",
    summary: "Intimate outdoor wedding portraits blending warm natural greenery with traditional pastel ensembles and candid joy.",
    image: "/images/sai/raja-moni.jpg",
    youtubeId: "nehDM6-XA_k",
    youtubeEmbed: "https://www.youtube.com/embed/nehDM6-XA_k?autoplay=1&rel=0",
    deliverables: ["Candid Stills", "Traditional Coverage", "4K Wedding Film"],
  },
  {
    id: 2,
    slug: "bridal-hands-ivory-lehenga",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Wedding — Varmala & Ivory Ensemble",
    categorySlug: "wedding",
    categoryLabel: "Wedding",
    locationNote: "Jagatsinghpur · Odisha",
    summary: "Softly lit portrait of the bride and groom clasped hand-in-hand surrounded by rose garlands and henna detailing.",
    image: "/images/sai/hero-1.jpg",
    youtubeId: "vMk2IhlObjQ",
    youtubeEmbed: "https://www.youtube.com/embed/vMk2IhlObjQ?autoplay=1&rel=0",
    deliverables: ["Wedding Stills", "Highlight Trailer", "Premium Album"],
    clientConfirmNeeded: true,
  },
  {
    id: 3,
    slug: "scenic-prewedding-portrait",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Pre-Wedding — Golden Hour Narrative",
    categorySlug: "pre-wedding",
    categoryLabel: "Pre-Wedding",
    locationNote: "Odisha",
    summary: "Directed scenic couple session balancing wide architectural composition with unforced, intimate expressions.",
    image: "/images/sai/cat-prewedding.jpg",
    youtubeId: "Ep7xnBG2lgc",
    youtubeEmbed: "https://www.youtube.com/embed/Ep7xnBG2lgc?autoplay=1&rel=0",
    deliverables: ["Pre-Wedding Film", "Drone Aerials", "30 Edited Stills"],
    clientConfirmNeeded: true,
  },
  {
    id: 4,
    slug: "candid-ritual-laughter",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Candid — Real Emotions & Family Warmth",
    categorySlug: "candid",
    categoryLabel: "Candid",
    locationNote: "Cuttack / Jagatsinghpur",
    summary: "Unposed moments from celebratory haldi, sangeet, and wedding mornings captured discreetly on fast prime lenses.",
    image: "/images/sai/cat-candid.jpg",
    deliverables: ["Candid Photography", "Social Reels", "Color Graded Stills"],
    clientConfirmNeeded: true,
  },
  {
    id: 5,
    slug: "engagement-ring-ceremony",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Engagement — Ring Exchange & Portraits",
    categorySlug: "engagement",
    categoryLabel: "Engagement",
    locationNote: "Odisha",
    summary: "Authentic ring-exchange coverage with warm ambient flash work and editorial couple close-ups.",
    image: "/images/sai/srv-engagement.jpg",
    youtubeId: "6uV9AXSIFYg",
    youtubeEmbed: "https://www.youtube.com/embed/6uV9AXSIFYg?autoplay=1&rel=0",
    deliverables: ["Engagement Film", "Candid Stills", "Family Group Portraits"],
    clientConfirmNeeded: true,
  },
  {
    id: 6,
    slug: "fashion-editorial-series",
    coupleOrSubject: "[MISSING — Talent / Brand Name]",
    title: "Fashion — Studio & Editorial Lookbook",
    categorySlug: "fashion",
    categoryLabel: "Fashion",
    locationNote: "Bhubaneswar / Studio",
    summary: "Controlled lighting portraits crafted for model portfolios, designer textiles, and commercial brand campaigns.",
    image: "/images/sai/cat-fashion.jpg",
    deliverables: ["Studio Lighting", "High-Res Retouching", "Lookbook Edits"],
    clientConfirmNeeded: true,
  },
  {
    id: 7,
    slug: "coastal-couple-series",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Pre-Wedding — Heritage Courtyard Study",
    categorySlug: "pre-wedding",
    categoryLabel: "Pre-Wedding",
    locationNote: "Puri / Odisha",
    summary: "Warm limestone courtyard pre-wedding frames crafted with natural reflectors and 50mm depth.",
    image: "/images/sai/prewed-01.jpg",
    deliverables: ["Couple Session", "Curated Photobook", "Teaser Edit"],
    clientConfirmNeeded: true,
  },
  {
    id: 8,
    slug: "mandap-sacred-ceremony",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Wedding — Sacred Rituals & Details",
    categorySlug: "wedding",
    categoryLabel: "Wedding",
    locationNote: "Odisha",
    summary: "Complete multi-day traditional and cinematic wedding documentation preserving ceremonial grace and family ties.",
    image: "/images/sai/cat-wedding.jpg",
    deliverables: ["Full Wedding Movie", "Multi-Angle Rig", "40-Page Album"],
    clientConfirmNeeded: true,
  },
  {
    id: 9,
    slug: "bridal-portrait-study-i",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Candid — Bridal Portrait Study",
    categorySlug: "candid",
    categoryLabel: "Candid",
    locationNote: "Odisha",
    summary: "Soft natural light bridal preparation portraits before entering the wedding mandap.",
    image: "/images/sai/port-01.jpg",
    deliverables: ["Bridal Portraits", "Raw & Edited Archive"],
    clientConfirmNeeded: true,
  },
  {
    id: 10,
    slug: "evening-reception-gala",
    coupleOrSubject: "[MISSING — Couple Name]",
    title: "Wedding — Reception Evening Frame",
    categorySlug: "wedding",
    categoryLabel: "Wedding",
    locationNote: "Bhubaneswar · Odisha",
    summary: "Balanced warm key light and background ambience during evening reception entrances.",
    image: "/images/sai/hero-5.jpg",
    deliverables: ["Reception Stills", "4K Trailer", "Reel Cutdown"],
    clientConfirmNeeded: true,
  },
];

export const STUDIO_FILMS: StudioFilm[] = [
  {
    id: "film-showreel",
    title: "Cinematic Wedding Story",
    subtitle: "Luxury wedding film captured by Sai Digital Studio across Odisha celebrations.",
    youtubeId: "nehDM6-XA_k",
    embedUrl: "https://www.youtube.com/embed/nehDM6-XA_k?autoplay=1&rel=0",
    poster: "/images/sai/hero-1.jpg",
    category: "Showreel",
  },
  {
    id: "film-prewed",
    title: "Pre-Wedding Shoot",
    subtitle: "Romantic cinematic couple session filmed in golden hour locations.",
    youtubeId: "Ep7xnBG2lgc",
    embedUrl: "https://www.youtube.com/embed/Ep7xnBG2lgc?autoplay=1&rel=0",
    poster: "/images/sai/cat-prewedding.jpg",
    category: "Pre-Wedding",
  },
  {
    id: "film-engagement",
    title: "Engagement Film",
    subtitle: "Authentic ring-ceremony rituals and emotional family reactions beautifully documented.",
    youtubeId: "6uV9AXSIFYg",
    embedUrl: "https://www.youtube.com/embed/6uV9AXSIFYg?autoplay=1&rel=0",
    poster: "/images/sai/srv-engagement.jpg",
    category: "Engagement",
  },
  {
    id: "film-highlights",
    title: "Cinematic Wedding Highlights",
    subtitle: "Premium wedding trailer crafted with live sound design and color grading.",
    youtubeId: "vMk2IhlObjQ",
    embedUrl: "https://www.youtube.com/embed/vMk2IhlObjQ?autoplay=1&rel=0",
    poster: "/images/sai/raja-moni.jpg",
    category: "Wedding Trailer",
  },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    num: "01",
    slug: "wedding-photography-cinematography",
    serviceId: 4,
    title: "Wedding Photography & Cinematography",
    tagline: "Rituals, emotions, details",
    shortDescription:
      "Traditional and cinematic multi-day wedding documentation built around real family warmth, heirloom albums, and 4K wedding films.",
    deliverables: ["Traditional + Candid", "4K Wedding Movie", "Teaser & Highlight", "Premium Album"],
    galleryImages: ["/images/sai/srv-wedding.jpg", "/images/sai/cat-wedding.jpg"],
  },
  {
    num: "02",
    slug: "pre-post-wedding-photography",
    serviceId: 3,
    title: "Pre / Post Wedding Photography",
    tagline: "Concept, locations, posing direction, cinematic edits",
    shortDescription:
      "Scenic destination and local couple sessions crafted with wardrobe guidance, drone vistas, and relaxed natural posing.",
    deliverables: ["Location Styling", "Couple Cinema Film", "Edited Stills", "Drone Aerials"],
    galleryImages: ["/images/sai/prewed-01.jpg", "/images/sai/cat-prewedding.jpg"],
  },
  {
    num: "03",
    slug: "candid-wedding-photography",
    serviceId: 101,
    title: "Candid Wedding Photography",
    tagline: "Unposed moments captured naturally",
    shortDescription:
      "Story-first candid coverage preserving unscripted laughter, sacred vows, and fleeting ceremonial glances without stiff posing.",
    deliverables: ["Unposed Storytelling", "Portrait Depth", "Reels Cutdowns"],
    galleryImages: ["/images/sai/cat-candid.jpg", "/images/sai/raja-moni.jpg"],
  },
  {
    num: "04",
    slug: "engagement-photography-videography",
    serviceId: 7,
    title: "Engagement Photography & Videography",
    tagline: "Authentic ring-ceremony rituals",
    shortDescription:
      "Complete engagement evening coverage combining formal family portraits with candid ring-exchange photography and highlight films.",
    deliverables: ["Engagement Highlight", "Candid Portraits", "Family Groupings"],
    galleryImages: ["/images/sai/srv-engagement.jpg"],
    needsClientCopy: true,
  },
  {
    num: "05",
    slug: "fashion-editorial-photography",
    serviceId: 102,
    title: "Fashion & Editorial Portraits",
    tagline: "Editorial lighting, portfolio shoots, brand campaigns",
    shortDescription:
      "Studio and outdoor editorial sessions tailored for personal portfolios, bridal designers, and regional lifestyle campaigns.",
    deliverables: ["Editorial Lighting", "Model Portfolios", "Brand Campaigns"],
    galleryImages: ["/images/sai/cat-fashion.jpg"],
  },
  {
    num: "06",
    slug: "maternity-shoot",
    serviceId: 6,
    title: "Maternity Shoot",
    tagline: "Warm intimate motherhood portraits",
    shortDescription:
      "Gentle, comfort-led indoor and outdoor maternity portraits celebrating expecting parents. [MISSING — Detailed subpage copy requested from studio]",
    deliverables: ["Gentle Posing", "Warm Tones", "Edited Prints"],
    galleryImages: ["/images/sai/srv-maternity.jpg"],
    needsClientCopy: true,
  },
  {
    num: "07",
    slug: "birthday-photoshoot-videography",
    serviceId: 5,
    title: "Birthday Photoshoot & Videography",
    tagline: "Family milestones & celebration films",
    shortDescription:
      "Joyful milestone birthday coverage preserving candid family moments and highlight reels. [MISSING — Detailed subpage copy requested from studio]",
    deliverables: ["Event Coverage", "Highlight Reel", "Photobook"],
    galleryImages: ["/images/sai/srv-birthday.jpg"],
    needsClientCopy: true,
  },
];

export const PACKAGES_LIST: PackageTier[] = [
  {
    id: "cinematic-basic",
    group: "cinematic",
    groupTitle: "Cinematic Packages",
    name: "Cinematic — Basic",
    pricingByDays: [
      { label: "1 Day", days: 1, price: "₹27,500" },
      { label: "2 Days", days: 2, price: "₹46,500" },
      { label: "3 Days", days: 3, price: "₹65,000" },
    ],
    features: [
      "One Candid / Traditional Photographer",
      "One Cinematographer",
      "Cinematic Wedding Movie",
      "Photo Album — 15 Pages (1 Day) · 20 Pages (2 Days) · 40 Pages (3 Days)",
      "1 Reel per day (1 / 2 / 3 Reels)",
    ],
  },
  {
    id: "cinematic-medium",
    group: "cinematic",
    groupTitle: "Cinematic Packages",
    name: "Cinematic — Medium",
    badge: "Most Requested",
    featured: true,
    pricingByDays: [
      { label: "1 Day", days: 1, price: "₹32,500" },
      { label: "2 Days", days: 2, price: "₹54,500" },
      { label: "3 Days", days: 3, price: "₹78,500" },
    ],
    features: [
      "One Traditional Photographer + One Candid Photographer",
      "One Cinematographer",
      "Wedding Invitation Video + Wedding Teaser (2 & 3 Days)",
      "Cinematic Wedding Movie",
      "Premium Album — 20 Pages (1 Day) · 35 Pages (2 Days) · 45 Pages (3 Days)",
      "2 to 4 Wedding Reels",
    ],
  },
  {
    id: "cinematic-excellent",
    group: "cinematic",
    groupTitle: "Cinematic Packages",
    name: "Cinematic — Excellent",
    pricingByDays: [
      { label: "1 Day", days: 1, price: "₹45,500" },
      { label: "2 Days", days: 2, price: "₹75,500" },
      { label: "3 Days", days: 3, price: "₹1,05,500" },
    ],
    features: [
      "Traditional + Candid Photographer + Traditional Videographer + Cinematographer",
      "Wedding Invitation Video, Teaser & Highlight",
      "Drone Coverage for Barat (3 Days tier)",
      "Cinematic Wedding Movie",
      "Premium Album — 30 Pages (1 Day) · 35 Pages (2 Days) · 45 Pages (3 Days)",
      "3 to 5 Reels",
    ],
  },
  {
    id: "professional-silver",
    group: "professional",
    groupTitle: "Professional Packages",
    name: "Silver Level",
    pricingByDays: [
      { label: "1 Day", days: 1, price: "₹74,999" },
      { label: "2 Days", days: 2, price: "₹1,29,999" },
      { label: "3 Days", days: 3, price: "₹1,79,999" },
    ],
    features: [
      "Traditional Photographer + Candid Photographer + Wide Angle Photographer",
      "Traditional Videographer + Cinematographer + Filmmaker",
      "Drone (Only Barat)",
      "Invitation Video, Teaser & Highlight + Cinematic Wedding Movie",
      "Premium Album (30–40 Pages) + 3 Reels",
    ],
  },
  {
    id: "professional-gold",
    group: "professional",
    groupTitle: "Professional Packages",
    name: "Gold Level",
    badge: "Flagship",
    featured: true,
    pricingByDays: [
      { label: "1 Day", days: 1, price: "₹1,09,999" },
      { label: "2 Days", days: 2, price: "₹1,99,999" },
      { label: "3 Days", days: 3, price: "₹2,89,999" },
    ],
    features: [
      "Full Professional Team + Drone Coverage",
      "Invitation Video + 7 Save The Date Templates",
      "Per Event Reel (4 Reels) + Highlight & 2 Teasers + Cinematic Wedding Film",
      "Selected Edited Photos + Luxurious Album (35+ Pages)",
      "Table Calendar + 1TB Hard Drive (Raw + Edited)",
    ],
  },
  {
    id: "bothside-basic",
    group: "bothside",
    groupTitle: "Both Side Package",
    name: "Bothside — Cinematic Basic",
    pricingByDays: [{ label: "4 Days Coverage", days: 4, price: "₹1,25,000" }],
    features: [
      "2 Candid / Traditional Photographers + 2 Cinematographers across 4 days",
      "Drone (Only Barat)",
      "2 Premium Photobooks (30 to 35 Pages) + Two Complimentary 12×18″ Frames",
      "Full Wedding Film (60–80 mins) + Wedding Teaser + 4 Reels",
      "50 Edited Social Photos + Online Access Free (2 Months)",
    ],
    deliveryNote: "Raw pictures in 1–3 days · Videos 4–6 weeks · Albums 6–8 weeks",
  },
  {
    id: "bothside-professional",
    group: "bothside",
    groupTitle: "Both Side Package",
    name: "Bothside — Cinematic Professional",
    badge: "Complete Bride & Groom",
    featured: true,
    pricingByDays: [{ label: "4 Days Coverage", days: 4, price: "₹1,99,000" }],
    features: [
      "2 Traditional Photographers + 1 Candid Photographer + 1 Traditional Videographer + 2 Cinematographers",
      "4 Days Event Coverage + Drone (Only Barat)",
      "Two Full Wedding Films (60–80 mins) + Teaser & Highlights + 6 Reels",
      "2 Premium Photobooks (40 to 45 Pages) + Two 12×18″ Frames",
      "100 Edited Social Photos + Online Access Free (3 Months)",
    ],
    deliveryNote: "Raw pictures in 1–3 days · Videos 4–6 weeks · Albums 6–8 weeks",
  },
  {
    id: "prewedding-cinematic",
    group: "prewedding",
    groupTitle: "Pre-Wedding Packages",
    name: "Cinematic Pre-Wedding",
    pricingByDays: [{ label: "1 Day", days: 1, price: "₹25,500" }],
    features: [
      "1 Cinematographer + 1 Candid Photographer",
      "1 Cinematic Pre-Wedding Edited Video",
      "30 Edited Photos (Soft Copy) + All Raw Data",
      "Online Access All Photos Free (1 Month)",
    ],
  },
  {
    id: "prewedding-professional",
    group: "prewedding",
    groupTitle: "Pre-Wedding Packages",
    name: "Professional Pre-Wedding",
    pricingByDays: [{ label: "1 Day", days: 1, price: "₹40,500" }],
    features: [
      "1 Cinematographer + 1 Candid Photographer + 1 Drone Operator",
      "1 Cinematic Pre-Wedding Edited Video",
      "Premium Photo Album (10 Pages) + All Raw Data",
      "Online Access All Photos Free (2 Months)",
    ],
  },
  {
    id: "prewedding-creative",
    group: "prewedding",
    groupTitle: "Pre-Wedding Packages",
    name: "Creative Pre-Wedding",
    pricingByDays: [{ label: "1 Day", days: 1, price: "₹60,500" }],
    features: [
      "1 Cinematographer + 1 Candid Photographer + Drone Operator",
      "Cinematic Pre-Wedding Edited Video + Pre-Wedding Teaser",
      "Premium Photo Album (15 Pages) + All Raw Data",
      "Online Access All Photos Free (3 Months)",
    ],
  },
];

export const PROOF_METRICS = [
  {
    value: "2018",
    label: "Established",
    detail: "Serving weddings & families across coastal Odisha from Redhua, Jagatsinghpur",
  },
  {
    value: "1,000+",
    label: "Weddings captured",
    detail: "Documented with in-house traditional, candid & 4K cinema crews",
  },
  {
    value: "4.9+",
    label: "Client rating",
    detail: "Overall client satisfaction score reported across verified bookings",
  },
  {
    value: "05",
    label: "Core Odisha cities",
    detail: "Jagatsinghpur, Cuttack, Bhubaneswar, Puri & Paradeep coverage",
  },
];

export const LEGAL_CLAUSES: LegalClause[] = [
  {
    num: "01",
    title: "Copyrights & Display",
    summary:
      "Sai Digital Studio retains worldwide copyright over all captures. Unless objected to in writing prior to the event, the studio may showcase photographs and films across its portfolio, website, and exhibitions.",
  },
  {
    num: "02",
    title: "Coverage & Reproduction",
    summary:
      "Angles, lighting, and venue constraints fall under the photographer's creative discretion. Requested family groupings are attempted in good faith subject to event flow.",
  },
  {
    num: "03",
    title: "Payment Policy",
    summary:
      "30% advance at booking (non-refundable) · 60% due on the first event date · 10% prior to final album and film delivery.",
  },
  {
    num: "04",
    title: "On the Day",
    summary:
      "Sai Digital Studio acts as the exclusive professional visual team unless agreed in writing. Meal breaks and uninterrupted venue power supply are arranged by the client, along with travel and accommodation for outstation dates.",
  },
  {
    num: "05",
    title: "Failure to Perform",
    summary:
      "Force majeure events, severe weather, transit strikes, or regulatory restrictions beyond human control carry no consequential liability beyond refunding unperformed fees.",
  },
  {
    num: "06",
    title: "Cancellation & Postponement",
    summary:
      "Booking advances are non-refundable. Notice within 24 hours invokes 30% of the contracted fee (80% once the crew has departed or the event begun). Rescheduling depends on studio calendar availability.",
  },
  {
    num: "07",
    title: "Delivery & Deliverables",
    summary:
      "Edited albums and videos deliver within 45 days after client photo selection. Photo selections are requested within 7 days of preview. Raw data is retained for collection within 4 months and cleared 7 days post-final delivery; Sundays and public holidays are off for editing.",
  },
  {
    num: "08",
    title: "Digital Files",
    summary:
      "Final resolution, compression standards, and online gallery formats remain at studio discretion without indefinite backup guarantees beyond 30 days.",
  },
  {
    num: "09",
    title: "Equipment & Safety",
    summary:
      "Cameras will not operate under damaging laser shows or unsafe weather. Local drone flight permissions must be secured by the client prior to the ceremony.",
  },
  {
    num: "10",
    title: "Misconduct & Non-Payment",
    summary:
      "A designated family coordinator is expected on-site. Harassment or withheld payment authorizes immediate crew withdrawal with remaining contracted balances still due.",
  },
];

export const CITIES_LIST = [
  "Jagatsinghpur",
  "Cuttack",
  "Bhubaneswar",
  "Puri",
  "Paradeep",
  "Other Odisha Venue",
];
