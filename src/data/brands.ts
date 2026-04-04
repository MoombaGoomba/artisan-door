/**
 * Brand data for all garage door manufacturers carried by Artisan Door Co.
 * Each entry provides SEO metadata, product collections, pricing, FAQs,
 * structured data (schema.org), and cross-links used on /brands/[slug] pages.
 */

interface BrandData {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  heroSubtitle: string;
  stats: { value: string; label: string }[];
  overview: { heading: string; paragraphs: string[] };
  collections: {
    tier: string;
    name: string;
    description: string;
    specs: { label: string; value: string }[];
    price: string;
  }[];
  pricing: {
    tier: string;
    name: string;
    range: string;
    featured?: boolean;
    includes: string[];
  }[];
  serviceAreaHeading: string;
  serviceAreaDescription: string;
  faqs: { question: string; answer: string }[];
  faqSchemaJson: object;
  localBusinessSchemaJson: object;
  relatedPages: { label: string; title: string; href: string }[];
  ctaHeading: string;
  ctaSubtitle: string;
}

/* -------------------------------------------------------------------------- */
/*  Helper: generates FAQPage schema.org JSON-LD from an array of Q&A pairs   */
/* -------------------------------------------------------------------------- */

function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

/* -------------------------------------------------------------------------- */
/*  Helper: generates LocalBusiness schema.org JSON-LD for Artisan Door Co.   */
/* -------------------------------------------------------------------------- */

function buildLocalBusinessSchema(brandName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Artisan Door Co.",
    description: `Authorized ${brandName} dealer providing garage door installation, repair, and service in Mason, Cincinnati, and Greater Ohio.`,
    url: "https://artisandoorco.com",
    telephone: "+1-513-202-4719",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mason",
      addressRegion: "OH",
      postalCode: "45040",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 39.36,
      longitude: -84.31,
    },
    areaServed: [
      { "@type": "City", name: "Mason" },
      { "@type": "City", name: "Cincinnati" },
      { "@type": "City", name: "Montgomery" },
      { "@type": "City", name: "Indian Hill" },
      { "@type": "City", name: "West Chester" },
      { "@type": "City", name: "Liberty Township" },
      { "@type": "City", name: "Loveland" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
  };
}

/* ========================================================================== */
/*  CLOPAY                                                                    */
/* ========================================================================== */

const clopayFaqs: { question: string; answer: string }[] = [
  {
    question: "Is Artisan Door Co. an authorized Clopay dealer in Cincinnati?",
    answer:
      "Yes. Artisan Door Co. is a <strong>factory-authorized Clopay dealer</strong> serving Mason, Montgomery, Indian Hill, West Chester, and the greater Cincinnati area. Because Clopay sells exclusively through authorized dealers, you will not find their doors at big-box retailers. Purchasing through us ensures a valid manufacturer warranty and proper installation.",
  },
  {
    question: "What is the most popular Clopay door in the Cincinnati area?",
    answer:
      "The <strong>Clopay Coachman collection</strong> is by far our most-requested line in the Mason and Montgomery areas. Its composite overlay and steel construction deliver the look of real wood without the maintenance, and R-values up to R-16 handle Ohio winters with ease. We install more Coachman doors than any other single model.",
  },
  {
    question: "How long does a Clopay garage door last?",
    answer:
      "Clopay doors are engineered for <strong>20 to 30+ years of daily use</strong> when properly installed and maintained. Every Clopay residential door carries a lifetime limited warranty on the door sections. Our Cincinnati-area installation crews follow Clopay factory guidelines to ensure your warranty stays fully intact.",
  },
  {
    question: "What is the best-insulated Clopay door for Ohio winters?",
    answer:
      "The <strong>Canyon Ridge collection tops out at R-18</strong>, which is the highest insulation rating in the Clopay lineup. For homeowners in Mason, Montgomery, or anywhere in the Greater Cincinnati area, an R-12 or higher door makes a noticeable difference in garage temperature during January and February. We can help you choose the right R-value for your home.",
  },
  {
    question: "How much does a Clopay garage door cost installed in Cincinnati?",
    answer:
      "Installed pricing in the Mason/Cincinnati market typically ranges from <strong>$1,200 for a Classic steel door to $4,500+ for a fully loaded Canyon Ridge or Avante</strong>. Final cost depends on size, insulation, windows, and hardware. We provide free on-site estimates with no pressure and no hidden fees.",
  },
  {
    question: "Can I see Clopay doors in person before I buy?",
    answer:
      "Absolutely. We keep Clopay sample panels, color chips, and window inserts at our Mason facility so you can see and touch the materials in person. You can also use Clopay's online Door Imagination System to visualize a door on a photo of your own home before committing. <strong>Schedule a free design consultation</strong> with us anytime.",
  },
];

const clopay: BrandData = {
  slug: "clopay",
  name: "Clopay",
  title: "Clopay Garage Doors Cincinnati | Authorized Dealer | Artisan Door Co.",
  metaDescription:
    "Authorized Clopay dealer in Mason & Cincinnati OH. Classic, Coachman, Canyon Ridge, Avante & Bridgeport collections installed with lifetime warranty. Free quotes.",
  eyebrow: "Authorized Clopay Dealer",
  heroSubtitle:
    "America's favorite garage door brand, installed by Cincinnati's most trusted crew. Dealer-exclusive access to every Clopay collection with lifetime warranty coverage.",
  stats: [
    { value: "1964", label: "Founded" },
    { value: "R-18", label: "Max Insulation" },
    { value: "Lifetime", label: "Warranty" },
    { value: "Dealer-Only", label: "Availability" },
  ],
  overview: {
    heading: "Why Cincinnati homeowners choose Clopay",
    paragraphs: [
      "Clopay has been the best-selling residential garage door brand in the United States for over two decades, and there is a reason for that. Every door is manufactured in the U.S. with a focus on consistent quality, broad design options, and warranty coverage that actually means something.",
      "As an authorized Clopay dealer, Artisan Door Co. has access to every collection, every color, and every configuration Clopay offers. That includes the Coachman carriage house line, the ultra-premium Canyon Ridge collection, and the modern Avante full-view series. You will not find these at Home Depot or Lowe's because Clopay restricts distribution to trained installers.",
      "Whether you are building new in Mason, renovating a mid-century home in Montgomery, or upgrading curb appeal in Indian Hill, we will match the right Clopay door to your home's architecture, your insulation needs, and your budget.",
    ],
  },
  collections: [
    {
      tier: "Good",
      name: "Classic",
      description:
        "Steel raised-panel and flush doors available in short or long panel profiles. The most affordable entry point into the Clopay lineup with optional insulation packages up to R-12.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-6.3 to R-12.9" },
        { label: "Gauge", value: "25-gauge" },
        { label: "Colors", value: "12+ factory finishes" },
        { label: "Windows", value: "Optional" },
      ],
      price: "From ~$1,200 installed",
    },
    {
      tier: "Better",
      name: "Coachman",
      description:
        "Composite overlay on a steel base creates authentic carriage house aesthetics with zero wood maintenance. Multiple overlay patterns, arched window options, and hardware kits give this collection showroom-level curb appeal.",
      specs: [
        { label: "Material", value: "Composite / Steel" },
        { label: "Insulation", value: "R-12.9 to R-16.22" },
        { label: "Gauge", value: "25-gauge steel base" },
        { label: "Colors", value: "15+ factory finishes" },
        { label: "Windows", value: "8 insert styles" },
      ],
      price: "From ~$2,100 installed",
    },
    {
      tier: "Best",
      name: "Canyon Ridge",
      description:
        "Five-layer composite construction mimics the grain and depth of real wood. This is Clopay's flagship residential product with the highest insulation and the widest range of architectural detail.",
      specs: [
        { label: "Material", value: "5-layer composite" },
        { label: "Insulation", value: "Up to R-18.4" },
        { label: "Gauge", value: "N/A (composite core)" },
        { label: "Colors", value: "20+ faux-wood finishes" },
        { label: "Windows", value: "12+ insert styles" },
      ],
      price: "From ~$3,200 installed",
    },
    {
      tier: "Modern",
      name: "Avante",
      description:
        "Full-view aluminum and glass panels for homeowners who want maximum natural light and a contemporary look. Multiple glass options from clear to frosted to obscure. Popular on modern farmhouse and custom builds.",
      specs: [
        { label: "Material", value: "Aluminum / Glass" },
        { label: "Insulation", value: "Up to R-7.7" },
        { label: "Frame", value: "Anodized aluminum" },
        { label: "Glass options", value: "Clear, frosted, tinted, obscure" },
        { label: "Colors", value: "10+ powder-coat finishes" },
      ],
      price: "From ~$3,800 installed",
    },
    {
      tier: "Specialty",
      name: "Bridgeport",
      description:
        "Flush-panel steel doors with a clean, modern silhouette. Available in single or double-wide configurations with insulation options up to R-18. A strong mid-market choice for contemporary homes.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-12.9 to R-18.4" },
        { label: "Gauge", value: "24-gauge" },
        { label: "Colors", value: "8+ factory finishes" },
        { label: "Windows", value: "Optional slim-line" },
      ],
      price: "From ~$1,600 installed",
    },
  ],
  pricing: [
    {
      tier: "Good",
      name: "Classic Steel",
      range: "$1,200 - $1,800",
      includes: [
        "Steel raised-panel door",
        "R-6.3 polystyrene insulation",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Better",
      name: "Coachman Carriage House",
      range: "$2,100 - $3,200",
      featured: true,
      includes: [
        "Composite carriage house door",
        "R-12.9 to R-16.22 insulation",
        "Decorative hardware kit",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Best",
      name: "Canyon Ridge",
      range: "$3,200 - $4,800",
      includes: [
        "5-layer composite door",
        "Up to R-18.4 insulation",
        "Custom faux-wood finish",
        "Decorative hardware kit",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
  ],
  serviceAreaHeading: "Clopay installation across Greater Cincinnati",
  serviceAreaDescription:
    "Artisan Door Co. installs Clopay garage doors throughout Mason, Montgomery, Indian Hill, West Chester, Liberty Township, Loveland, and the wider Cincinnati metro. Same-day estimates and next-week installation available on most Clopay models.",
  faqs: clopayFaqs,
  faqSchemaJson: buildFaqSchema(clopayFaqs),
  localBusinessSchemaJson: buildLocalBusinessSchema("Clopay"),
  relatedPages: [
    { label: "Amarr", title: "Amarr Garage Doors", href: "/brands/amarr" },
    { label: "C.H.I.", title: "C.H.I. Overhead Doors", href: "/brands/chi" },
    { label: "Wayne Dalton", title: "Wayne Dalton Garage Doors", href: "/brands/wayne-dalton" },
    { label: "CGI", title: "CGI Garage Doors", href: "/brands/cgi" },
    { label: "All Doors", title: "Door Styles & Types", href: "/doors" },
  ],
  ctaHeading: "Ready to see Clopay on your home?",
  ctaSubtitle:
    "Get a free on-site estimate with no pressure and no hidden fees. We bring sample panels, color chips, and window inserts right to your door.",
};

/* ========================================================================== */
/*  AMARR                                                                     */
/* ========================================================================== */

const amarrFaqs: { question: string; answer: string }[] = [
  {
    question: "Is Artisan Door Co. an authorized Amarr dealer in Cincinnati?",
    answer:
      "Yes. We are a <strong>factory-authorized Amarr dealer</strong> covering Mason, Montgomery, West Chester, Indian Hill, and the entire Greater Cincinnati market. While Amarr doors are also available through select retailers, purchasing through an authorized dealer like us guarantees proper installation and full warranty validation.",
  },
  {
    question: "What makes Amarr different from other garage door brands?",
    answer:
      "Amarr has been manufacturing garage doors since <strong>1951</strong>, making them one of the oldest names in the industry. Their Safe Guard pinch-resistant panel design is standard across every residential line, and their warranty program is among the most comprehensive available. For Cincinnati homeowners, the Stratford and Heritage lines deliver excellent value.",
  },
  {
    question: "Which Amarr door is best for cold Ohio winters?",
    answer:
      "The <strong>Amarr Heritage collection with triple-layer construction reaches R-12.76</strong>, which is ideal for attached garages in the Mason and Cincinnati area. If your garage shares a wall with living space, upgrading to an insulated Amarr door can noticeably reduce energy costs during January and February.",
  },
  {
    question: "How much does an Amarr garage door cost installed in Cincinnati?",
    answer:
      "Installed Amarr pricing in the Cincinnati market runs from <strong>$1,100 for a basic Stratford to $3,500+ for a fully loaded Vista full-view door</strong>. Exact pricing depends on door size, insulation package, window inserts, and finish selection. We offer free on-site estimates with itemized breakdowns.",
  },
  {
    question: "Does Amarr offer a carriage house style door?",
    answer:
      "Absolutely. The <strong>Amarr Heritage collection</strong> features steel carriage house designs with decorative hardware and arched window inserts. The Oak Summit collection adds composite overlays for a more authentic wood look. Both are popular choices in Montgomery, Indian Hill, and historic Cincinnati neighborhoods.",
  },
  {
    question: "How long does it take to install an Amarr door?",
    answer:
      "A standard single-car Amarr door installation takes our crew <strong>3 to 4 hours</strong>, including removal and haul-away of your old door. Double-car installations typically take 4 to 5 hours. We stock popular Amarr models locally in Mason, so most installations can be scheduled within one to two weeks of your estimate.",
  },
];

const amarr: BrandData = {
  slug: "amarr",
  name: "Amarr",
  title: "Amarr Garage Doors Cincinnati | Authorized Dealer | Artisan Door Co.",
  metaDescription:
    "Authorized Amarr dealer in Mason & Cincinnati OH. Stratford, Heritage, Oak Summit & Vista collections. SafeGuard panels, lifetime warranty. Free estimates.",
  eyebrow: "Authorized Amarr Dealer",
  heroSubtitle:
    "One of the oldest and most trusted names in garage doors, installed by a local team that knows your neighborhood. Full access to every Amarr collection with lifetime warranty.",
  stats: [
    { value: "1951", label: "Founded" },
    { value: "R-17.5", label: "Max Insulation" },
    { value: "Lifetime", label: "Warranty" },
    { value: "Dealer + Retail", label: "Availability" },
  ],
  overview: {
    heading: "Why Cincinnati homeowners choose Amarr",
    paragraphs: [
      "Amarr has been building garage doors longer than almost anyone in the business. Founded in 1951, they have spent seven decades refining steel construction, insulation systems, and safety features. Their patented Safe Guard panel design is pinch-resistant on every residential model, which is a real consideration for families with kids.",
      "As an authorized dealer, Artisan Door Co. carries the full Amarr residential catalog: the value-driven Stratford, the carriage house Heritage, the composite Oak Summit, and the contemporary Vista full-view line. We install more Amarr doors in the Mason and Montgomery area than any other local company.",
      "Amarr doors are available through both dealer and retail channels, but dealer installation is the only way to guarantee proper spring calibration, track alignment, and full warranty coverage. We handle every detail from measurement through final adjustment.",
    ],
  },
  collections: [
    {
      tier: "Good",
      name: "Stratford",
      description:
        "Steel raised-panel doors with clean lines and reliable performance. Available in short or long panel profiles with optional polystyrene or polyurethane insulation packages.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-6.5 to R-12.76" },
        { label: "Gauge", value: "25-gauge" },
        { label: "Colors", value: "10+ factory finishes" },
        { label: "Windows", value: "Optional" },
      ],
      price: "From ~$1,100 installed",
    },
    {
      tier: "Better",
      name: "Heritage",
      description:
        "Steel carriage house doors featuring decorative overlay patterns, arched window inserts, and optional hardware kits. Triple-layer construction delivers strong insulation in a classic silhouette.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "Up to R-12.76" },
        { label: "Gauge", value: "24-gauge" },
        { label: "Colors", value: "12+ factory finishes" },
        { label: "Windows", value: "6 insert styles" },
      ],
      price: "From ~$1,800 installed",
    },
    {
      tier: "Best",
      name: "Oak Summit",
      description:
        "Composite carriage house doors with realistic woodgrain textures. The composite overlay resists cracking, warping, and fading, making it an ideal low-maintenance upgrade over real wood.",
      specs: [
        { label: "Material", value: "Composite / Steel" },
        { label: "Insulation", value: "Up to R-17.5" },
        { label: "Gauge", value: "24-gauge steel base" },
        { label: "Colors", value: "8+ woodgrain finishes" },
        { label: "Windows", value: "8 insert styles" },
      ],
      price: "From ~$2,400 installed",
    },
    {
      tier: "Modern",
      name: "Vista",
      description:
        "Full-view aluminum and glass panels designed for maximum light and minimal visual weight. Frosted, tinted, and clear glass options let you dial in privacy and aesthetics.",
      specs: [
        { label: "Material", value: "Aluminum / Glass" },
        { label: "Insulation", value: "Up to R-7.4" },
        { label: "Frame", value: "Anodized aluminum" },
        { label: "Glass options", value: "Clear, frosted, tinted, obscure" },
        { label: "Colors", value: "8+ powder-coat finishes" },
      ],
      price: "From ~$3,200 installed",
    },
  ],
  pricing: [
    {
      tier: "Good",
      name: "Stratford Steel",
      range: "$1,100 - $1,700",
      includes: [
        "Steel raised-panel door",
        "R-6.5 polystyrene insulation",
        "SafeGuard pinch-resistant panels",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Better",
      name: "Heritage Carriage House",
      range: "$1,800 - $2,800",
      featured: true,
      includes: [
        "Steel carriage house door",
        "Up to R-12.76 insulation",
        "Decorative hardware kit",
        "SafeGuard pinch-resistant panels",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Best",
      name: "Oak Summit Composite",
      range: "$2,400 - $3,800",
      includes: [
        "Composite carriage house door",
        "Up to R-17.5 insulation",
        "Woodgrain finish",
        "Decorative hardware kit",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
  ],
  serviceAreaHeading: "Amarr installation across Greater Cincinnati",
  serviceAreaDescription:
    "Artisan Door Co. installs Amarr garage doors throughout Mason, Montgomery, Indian Hill, West Chester, Liberty Township, Loveland, and the wider Cincinnati metro. We stock popular Amarr models locally for faster turnaround.",
  faqs: amarrFaqs,
  faqSchemaJson: buildFaqSchema(amarrFaqs),
  localBusinessSchemaJson: buildLocalBusinessSchema("Amarr"),
  relatedPages: [
    { label: "Clopay", title: "Clopay Garage Doors", href: "/brands/clopay" },
    { label: "C.H.I.", title: "C.H.I. Overhead Doors", href: "/brands/chi" },
    { label: "Wayne Dalton", title: "Wayne Dalton Garage Doors", href: "/brands/wayne-dalton" },
    { label: "CGI", title: "CGI Garage Doors", href: "/brands/cgi" },
    { label: "All Doors", title: "Door Styles & Types", href: "/doors" },
  ],
  ctaHeading: "Ready to see Amarr on your home?",
  ctaSubtitle:
    "Get a free on-site estimate with no pressure and no hidden fees. We stock popular Amarr models locally for fast installation.",
};

/* ========================================================================== */
/*  C.H.I. OVERHEAD DOORS                                                    */
/* ========================================================================== */

const chiFaqs: { question: string; answer: string }[] = [
  {
    question: "Is Artisan Door Co. an authorized C.H.I. dealer in Cincinnati?",
    answer:
      "Yes. Artisan Door Co. is a <strong>factory-authorized C.H.I. Overhead Doors dealer</strong> serving Mason, Montgomery, Indian Hill, West Chester, and the entire Greater Cincinnati area. C.H.I. sells exclusively through authorized dealers, so you will not find their products at big-box stores.",
  },
  {
    question: "What is the most popular C.H.I. door in the Cincinnati area?",
    answer:
      "The <strong>C.H.I. Stamped Carriage House series</strong> is our best-seller across Mason, Montgomery, and West Chester. Homeowners love the authentic carriage house detail at a mid-range price point. The steel construction handles Ohio weather without the maintenance headaches of real wood.",
  },
  {
    question: "How does C.H.I. compare to Clopay?",
    answer:
      "Both brands are <strong>dealer-only and offer lifetime warranties</strong>. C.H.I. is known for industry-leading customization options, including more standard color choices and window configurations than most competitors. Clopay edges ahead on composite construction with their Canyon Ridge line. We install both and can help you compare side by side.",
  },
  {
    question: "What insulation options does C.H.I. offer?",
    answer:
      "C.H.I. residential doors range from <strong>non-insulated single-layer to R-17.5 triple-layer polyurethane</strong>. For Cincinnati-area garages, we generally recommend R-12 or higher if your garage shares a wall with conditioned living space. Our team can measure your garage and recommend the right insulation level for your home.",
  },
  {
    question: "How much does a C.H.I. garage door cost installed?",
    answer:
      "Installed pricing in the Mason/Cincinnati area typically ranges from <strong>$1,100 for a basic Raised Panel to $4,000+ for a fully customized Overlay Carriage House or Full View door</strong>. We provide free itemized estimates so you can see exactly what you are paying for, with no hidden costs.",
  },
  {
    question: "Does C.H.I. offer a modern full-view glass door?",
    answer:
      "Yes. The <strong>C.H.I. Full View aluminum series</strong> features slim aluminum frames with multiple glass options including clear, frosted, tinted, and obscure. These doors are increasingly popular on modern farmhouse builds in Liberty Township, Mason, and the newer developments around West Chester.",
  },
];

const chi: BrandData = {
  slug: "chi",
  name: "C.H.I. Overhead Doors",
  title: "C.H.I. Garage Doors Cincinnati | Authorized Dealer | Artisan Door Co.",
  metaDescription:
    "Authorized C.H.I. Overhead Doors dealer in Mason & Cincinnati OH. Raised Panel, Stamped Carriage House, Overlay & Full View collections. Lifetime warranty. Free quotes.",
  eyebrow: "Authorized C.H.I. Dealer",
  heroSubtitle:
    "Industry-leading customization and American-made quality since 1981. Dealer-exclusive access to every C.H.I. collection with lifetime warranty coverage.",
  stats: [
    { value: "1981", label: "Founded" },
    { value: "R-17.5", label: "Max Insulation" },
    { value: "Lifetime", label: "Warranty" },
    { value: "Dealer-Only", label: "Availability" },
  ],
  overview: {
    heading: "Why Cincinnati homeowners choose C.H.I.",
    paragraphs: [
      "C.H.I. Overhead Doors has built a reputation on one thing: giving dealers and homeowners more options than anyone else. More standard colors, more window configurations, more panel profiles, and more hardware combinations. If you want a door that is truly custom without custom pricing, C.H.I. is the brand to explore.",
      "Founded in 1981 in Arthur, Illinois, C.H.I. manufactures every door in the U.S. and sells exclusively through authorized dealers. That means consistent quality control and a warranty backed by a company that stands behind its installers. Artisan Door Co. has been installing C.H.I. doors across the Cincinnati metro for years.",
      "From the entry-level Raised Panel series to the premium Overlay Carriage House and contemporary Full View lines, C.H.I. covers every style and price point. Whether your home is a traditional Colonial in Indian Hill or a new build in Liberty Township, there is a C.H.I. door that fits.",
    ],
  },
  collections: [
    {
      tier: "Good",
      name: "Raised Panel",
      description:
        "Traditional steel raised-panel doors in short, long, and flush profiles. A dependable choice with excellent color options and insulation upgrades available.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-6.5 to R-17.5" },
        { label: "Gauge", value: "25-gauge or 24-gauge" },
        { label: "Colors", value: "14+ standard finishes" },
        { label: "Windows", value: "Optional" },
      ],
      price: "From ~$1,100 installed",
    },
    {
      tier: "Better",
      name: "Stamped Carriage House",
      description:
        "Steel doors with stamped carriage house panel designs that deliver authentic style without composite overlays. A cost-effective way to get the carriage house look.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-6.5 to R-17.5" },
        { label: "Gauge", value: "24-gauge" },
        { label: "Colors", value: "12+ standard finishes" },
        { label: "Windows", value: "6 insert styles" },
      ],
      price: "From ~$1,600 installed",
    },
    {
      tier: "Best",
      name: "Overlay Carriage House",
      description:
        "Wood-grain composite overlays on a steel base create the most authentic carriage house appearance in the C.H.I. lineup. Multiple overlay patterns, hardware options, and premium finishes.",
      specs: [
        { label: "Material", value: "Composite / Steel" },
        { label: "Insulation", value: "R-12.76 to R-17.5" },
        { label: "Gauge", value: "24-gauge steel base" },
        { label: "Colors", value: "10+ woodgrain finishes" },
        { label: "Windows", value: "10 insert styles" },
      ],
      price: "From ~$2,600 installed",
    },
    {
      tier: "Modern",
      name: "Full View",
      description:
        "Aluminum-framed full-view doors with glass panels for maximum light and modern aesthetics. Multiple glass types and frame colors for a fully custom look.",
      specs: [
        { label: "Material", value: "Aluminum / Glass" },
        { label: "Insulation", value: "Up to R-7.7" },
        { label: "Frame", value: "Extruded aluminum" },
        { label: "Glass options", value: "Clear, frosted, tinted, obscure, mirrored" },
        { label: "Colors", value: "12+ powder-coat finishes" },
      ],
      price: "From ~$3,400 installed",
    },
  ],
  pricing: [
    {
      tier: "Good",
      name: "Raised Panel Steel",
      range: "$1,100 - $1,700",
      includes: [
        "Steel raised-panel door",
        "R-6.5 polystyrene insulation",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Better",
      name: "Stamped Carriage House",
      range: "$1,600 - $2,600",
      featured: true,
      includes: [
        "Steel carriage house door",
        "Up to R-17.5 insulation",
        "Decorative hardware kit",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Best",
      name: "Overlay Carriage House",
      range: "$2,600 - $4,200",
      includes: [
        "Composite overlay carriage house door",
        "Up to R-17.5 insulation",
        "Premium woodgrain finish",
        "Decorative hardware kit",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
  ],
  serviceAreaHeading: "C.H.I. installation across Greater Cincinnati",
  serviceAreaDescription:
    "Artisan Door Co. installs C.H.I. Overhead Doors throughout Mason, Montgomery, Indian Hill, West Chester, Liberty Township, Loveland, and the wider Cincinnati metro. C.H.I. factory lead times are among the shortest in the industry.",
  faqs: chiFaqs,
  faqSchemaJson: buildFaqSchema(chiFaqs),
  localBusinessSchemaJson: buildLocalBusinessSchema("C.H.I. Overhead Doors"),
  relatedPages: [
    { label: "Clopay", title: "Clopay Garage Doors", href: "/brands/clopay" },
    { label: "Amarr", title: "Amarr Garage Doors", href: "/brands/amarr" },
    { label: "Wayne Dalton", title: "Wayne Dalton Garage Doors", href: "/brands/wayne-dalton" },
    { label: "CGI", title: "CGI Garage Doors", href: "/brands/cgi" },
    { label: "All Doors", title: "Door Styles & Types", href: "/doors" },
  ],
  ctaHeading: "Ready to see C.H.I. on your home?",
  ctaSubtitle:
    "Get a free on-site estimate with no pressure and no hidden fees. More colors and configurations than any other brand we carry.",
};

/* ========================================================================== */
/*  WAYNE DALTON                                                              */
/* ========================================================================== */

const wayneDaltonFaqs: { question: string; answer: string }[] = [
  {
    question: "Is Artisan Door Co. an authorized Wayne Dalton dealer?",
    answer:
      "Yes. Artisan Door Co. is a <strong>factory-authorized Wayne Dalton dealer</strong> serving Mason, Montgomery, Indian Hill, West Chester, and the greater Cincinnati area. Wayne Dalton doors are available through both dealer and retail channels, but professional installation through an authorized dealer ensures proper warranty coverage.",
  },
  {
    question: "What is Wayne Dalton known for?",
    answer:
      "Wayne Dalton has been building garage doors since <strong>1954</strong> and is known for innovation in insulation technology, pinch-resistant panel design, and wind-load engineering. Their TorqueMaster spring system is enclosed inside the torsion tube for added safety. They offer one of the broadest product lines in the industry.",
  },
  {
    question: "Which Wayne Dalton door is best for Cincinnati winters?",
    answer:
      "The <strong>Wayne Dalton Classic Steel Model 9100 and 9600 offer up to R-17.5 insulation</strong>, which is among the highest available in their lineup. For homes in Mason, Montgomery, and Indian Hill where garages are often attached to living spaces, this level of insulation makes a measurable difference in energy efficiency.",
  },
  {
    question: "Does Wayne Dalton make a fiberglass garage door?",
    answer:
      "Yes. The <strong>Wayne Dalton Designer Fiberglass series</strong> is one of the few fiberglass options on the market. Fiberglass resists denting, does not rust, and handles Ohio humidity without warping. It is a premium choice that works particularly well on homes in flood-prone areas near the Little Miami River corridor.",
  },
  {
    question: "How much does a Wayne Dalton door cost installed in Cincinnati?",
    answer:
      "Installed pricing in the Mason/Cincinnati market typically ranges from <strong>$1,000 for a basic Classic Steel to $3,800+ for a Designer Fiberglass or fully loaded Carriage House</strong>. We provide free on-site measurements and itemized estimates so you know exactly what to expect.",
  },
  {
    question: "Does Wayne Dalton offer commercial garage doors?",
    answer:
      "Yes. The <strong>Wayne Dalton ThermoMark series</strong> is designed for commercial and light industrial applications. We install ThermoMark doors for businesses throughout the Greater Cincinnati area, including warehouses, fire stations, and retail storefronts. Commercial installations come with separate warranty terms.",
  },
];

const wayneDalton: BrandData = {
  slug: "wayne-dalton",
  name: "Wayne Dalton",
  title: "Wayne Dalton Garage Doors Cincinnati | Authorized Dealer | Artisan Door Co.",
  metaDescription:
    "Authorized Wayne Dalton dealer in Mason & Cincinnati OH. Classic Steel, Carriage House, Designer Fiberglass & ThermoMark commercial doors. Lifetime warranty. Free quotes.",
  eyebrow: "Authorized Wayne Dalton Dealer",
  heroSubtitle:
    "Seven decades of engineering innovation, installed by a local team that treats your home like their own. Full residential and commercial lineup with lifetime warranty.",
  stats: [
    { value: "1954", label: "Founded" },
    { value: "R-17.5", label: "Max Insulation" },
    { value: "Lifetime", label: "Warranty" },
    { value: "Dealer + Retail", label: "Availability" },
  ],
  overview: {
    heading: "Why Cincinnati homeowners choose Wayne Dalton",
    paragraphs: [
      "Wayne Dalton has been a pioneer in the garage door industry since 1954. They introduced the pinch-resistant panel design that is now an industry standard and developed the TorqueMaster spring system that encloses the torsion spring inside the tube for safer operation. When it comes to engineering, Wayne Dalton leads the way.",
      "Their product lineup covers every segment from budget-friendly Classic Steel to the premium Designer Fiberglass series. They are also one of the few residential brands with a dedicated commercial line (ThermoMark), making them a natural choice for property owners who need both residential and commercial doors from a single trusted manufacturer.",
      "Artisan Door Co. installs the full Wayne Dalton catalog across the Cincinnati metro. Whether you need a straightforward steel replacement for a rental property in West Chester or a custom fiberglass door for a waterfront home in Loveland, we will match the right Wayne Dalton product to your needs.",
    ],
  },
  collections: [
    {
      tier: "Good",
      name: "Classic Steel",
      description:
        "Versatile steel raised-panel doors available in multiple profiles and insulation levels. The workhorse of the Wayne Dalton lineup, popular for both new construction and replacement projects.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-6.5 to R-17.5" },
        { label: "Gauge", value: "25-gauge or 24-gauge" },
        { label: "Colors", value: "11+ factory finishes" },
        { label: "Windows", value: "Optional" },
      ],
      price: "From ~$1,000 installed",
    },
    {
      tier: "Better",
      name: "Carriage House",
      description:
        "Steel carriage house doors with decorative overlays and hardware. Authentic styling with the durability and low maintenance of steel construction.",
      specs: [
        { label: "Material", value: "Steel / Composite overlay" },
        { label: "Insulation", value: "R-7.4 to R-16.22" },
        { label: "Gauge", value: "24-gauge" },
        { label: "Colors", value: "10+ factory finishes" },
        { label: "Windows", value: "6 insert styles" },
      ],
      price: "From ~$1,700 installed",
    },
    {
      tier: "Premium",
      name: "Designer Fiberglass",
      description:
        "Fiberglass doors that resist denting, rusting, and warping. A premium material choice for homeowners who want durability beyond what steel can offer, especially in humid climates.",
      specs: [
        { label: "Material", value: "Fiberglass" },
        { label: "Insulation", value: "R-7.4 to R-10.25" },
        { label: "Construction", value: "Fiberglass skin, steel frame" },
        { label: "Colors", value: "6+ woodgrain finishes" },
        { label: "Windows", value: "Optional decorative" },
      ],
      price: "From ~$2,800 installed",
    },
    {
      tier: "Commercial",
      name: "ThermoMark",
      description:
        "Insulated steel doors engineered for commercial and light industrial use. Wind-load rated, available in large sizes, and built for high-cycle operation.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-9 to R-17.5" },
        { label: "Gauge", value: "24-gauge" },
        { label: "Wind load", value: "Available" },
        { label: "Sizes", value: "Up to 24ft wide" },
      ],
      price: "From ~$2,200 installed",
    },
  ],
  pricing: [
    {
      tier: "Good",
      name: "Classic Steel",
      range: "$1,000 - $1,600",
      includes: [
        "Steel raised-panel door",
        "R-6.5 polystyrene insulation",
        "TorqueMaster spring system",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Better",
      name: "Carriage House",
      range: "$1,700 - $2,800",
      featured: true,
      includes: [
        "Steel carriage house door",
        "Up to R-16.22 insulation",
        "Decorative hardware kit",
        "TorqueMaster spring system",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Premium",
      name: "Designer Fiberglass",
      range: "$2,800 - $4,000",
      includes: [
        "Fiberglass carriage house door",
        "Up to R-10.25 insulation",
        "Premium woodgrain finish",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
  ],
  serviceAreaHeading: "Wayne Dalton installation across Greater Cincinnati",
  serviceAreaDescription:
    "Artisan Door Co. installs Wayne Dalton residential and commercial garage doors throughout Mason, Montgomery, Indian Hill, West Chester, Liberty Township, Loveland, and the wider Cincinnati metro. We also handle Wayne Dalton commercial projects for local businesses.",
  faqs: wayneDaltonFaqs,
  faqSchemaJson: buildFaqSchema(wayneDaltonFaqs),
  localBusinessSchemaJson: buildLocalBusinessSchema("Wayne Dalton"),
  relatedPages: [
    { label: "Clopay", title: "Clopay Garage Doors", href: "/brands/clopay" },
    { label: "Amarr", title: "Amarr Garage Doors", href: "/brands/amarr" },
    { label: "C.H.I.", title: "C.H.I. Overhead Doors", href: "/brands/chi" },
    { label: "CGI", title: "CGI Garage Doors", href: "/brands/cgi" },
    { label: "All Doors", title: "Door Styles & Types", href: "/doors" },
  ],
  ctaHeading: "Ready to see Wayne Dalton on your home?",
  ctaSubtitle:
    "Get a free on-site estimate with no pressure and no hidden fees. Residential and commercial doors from a single trusted source.",
};

/* ========================================================================== */
/*  CGI (FORMERLY INVICTA)                                                    */
/* ========================================================================== */

const cgiFaqs: { question: string; answer: string }[] = [
  {
    question: "What is CGI and how is it related to Invicta?",
    answer:
      "CGI is the <strong>current brand name for doors formerly sold under the Invicta label</strong>. The product line, manufacturing quality, and warranty terms remain the same. If you have heard us reference Invicta in the past, we are now carrying the same products under the CGI name. Artisan Door Co. is one of a select number of authorized CGI dealers in the Cincinnati area.",
  },
  {
    question: "Why would I choose CGI over a bigger brand like Clopay or Amarr?",
    answer:
      "CGI is a <strong>dealer-exclusive brand</strong>, which means you will not see the same door on every house in your neighborhood. The product quality is on par with the major manufacturers, but the exclusivity and competitive pricing give you a distinct advantage. Many of our Mason and Montgomery customers choose CGI specifically because they want something different.",
  },
  {
    question: "What collections does CGI offer?",
    answer:
      "CGI offers three main product lines: the <strong>Series 100 (value steel), Series 200 (insulated mid-range), and Series 300 (premium insulated)</strong>. Each series is available in raised panel, carriage house, and contemporary styles. The Series 300 is our best-seller for homeowners who want strong insulation at a competitive price.",
  },
  {
    question: "How does CGI pricing compare to other brands?",
    answer:
      "CGI doors are typically <strong>10 to 20 percent less expensive</strong> than comparable models from Clopay or C.H.I. at equivalent insulation and gauge levels. Because CGI is a newer brand with lower marketing overhead, the savings get passed through to the homeowner. Installed pricing in the Cincinnati area starts around $950.",
  },
  {
    question: "Does CGI offer a lifetime warranty?",
    answer:
      "Yes. Every CGI residential door comes with a <strong>lifetime limited warranty</strong> on the door sections, which is consistent with what Clopay, Amarr, and C.H.I. offer. The warranty covers manufacturing defects in materials and workmanship for as long as the original purchaser owns the home.",
  },
  {
    question: "Can I get a CGI door in a carriage house style?",
    answer:
      "Absolutely. CGI offers <strong>carriage house designs across all three series</strong>. The Series 200 and Series 300 carriage house models include decorative hardware and window inserts as standard. They are a popular choice in Montgomery, Indian Hill, and the historic neighborhoods of Cincinnati where carriage house doors complement the existing architecture.",
  },
];

const cgi: BrandData = {
  slug: "cgi",
  name: "CGI",
  title: "CGI Garage Doors Cincinnati | Authorized Dealer | Artisan Door Co.",
  metaDescription:
    "Authorized CGI (formerly Invicta) dealer in Mason & Cincinnati OH. Series 100, 200 & 300 steel doors. Dealer-exclusive, lifetime warranty. Free estimates.",
  eyebrow: "Authorized CGI Dealer",
  heroSubtitle:
    "Dealer-exclusive quality at a price that makes sense. CGI (formerly Invicta) delivers premium steel construction and lifetime warranty coverage without the big-brand markup.",
  stats: [
    { value: "Newer", label: "Brand Era" },
    { value: "R-16", label: "Max Insulation" },
    { value: "Lifetime", label: "Warranty" },
    { value: "Dealer-Only", label: "Availability" },
  ],
  overview: {
    heading: "Why Cincinnati homeowners choose CGI",
    paragraphs: [
      "CGI, formerly known as Invicta, is a dealer-exclusive garage door brand that delivers strong value without cutting corners. If you have looked at Clopay or C.H.I. and liked what you saw but felt the pricing was a stretch, CGI deserves your attention. The construction quality is comparable, the warranty is identical, and the price is lower.",
      "Because CGI sells exclusively through authorized installers like Artisan Door Co., you get a door that your neighbors cannot pick up at a retail store. The three-series lineup (100, 200, 300) covers everything from a basic steel replacement to a fully insulated premium door with carriage house detailing.",
      "We have been installing CGI doors across the Mason, Montgomery, and Greater Cincinnati area since the brand launched. The feedback from homeowners has been overwhelmingly positive, particularly on the Series 300 line, which offers R-16 insulation and woodgrain finishes at a price that undercuts the competition by a meaningful margin.",
    ],
  },
  collections: [
    {
      tier: "Good",
      name: "Series 100",
      description:
        "Entry-level steel doors available in raised panel and contemporary profiles. Non-insulated or lightly insulated options make this the most affordable path to a new garage door.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "Non-insulated to R-6.5" },
        { label: "Gauge", value: "25-gauge" },
        { label: "Colors", value: "8+ factory finishes" },
        { label: "Windows", value: "Optional" },
      ],
      price: "From ~$950 installed",
    },
    {
      tier: "Better",
      name: "Series 200",
      description:
        "Mid-range insulated steel doors with polystyrene or polyurethane core. Available in raised panel, carriage house, and flush profiles with standard decorative hardware on carriage house models.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-6.5 to R-12" },
        { label: "Gauge", value: "25-gauge" },
        { label: "Colors", value: "10+ factory finishes" },
        { label: "Windows", value: "4 insert styles" },
      ],
      price: "From ~$1,400 installed",
    },
    {
      tier: "Best",
      name: "Series 300",
      description:
        "Premium insulated steel doors with polyurethane core and woodgrain finishes. The flagship CGI product offering the highest insulation and most design options in the lineup.",
      specs: [
        { label: "Material", value: "Steel" },
        { label: "Insulation", value: "R-12 to R-16" },
        { label: "Gauge", value: "24-gauge" },
        { label: "Colors", value: "12+ factory & woodgrain finishes" },
        { label: "Windows", value: "6 insert styles" },
      ],
      price: "From ~$1,900 installed",
    },
  ],
  pricing: [
    {
      tier: "Good",
      name: "Series 100",
      range: "$950 - $1,300",
      includes: [
        "Steel raised-panel door",
        "Non-insulated or R-6.5 polystyrene",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Better",
      name: "Series 200",
      range: "$1,400 - $2,100",
      featured: true,
      includes: [
        "Insulated steel door",
        "Up to R-12 insulation",
        "Decorative hardware (carriage house)",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
    {
      tier: "Best",
      name: "Series 300",
      range: "$1,900 - $3,000",
      includes: [
        "Premium insulated steel door",
        "Up to R-16 insulation",
        "Woodgrain finish",
        "Decorative hardware kit",
        "Professional installation",
        "Haul-away of old door",
        "Lifetime limited warranty",
      ],
    },
  ],
  serviceAreaHeading: "CGI installation across Greater Cincinnati",
  serviceAreaDescription:
    "Artisan Door Co. is one of a select number of authorized CGI dealers in Ohio. We install CGI doors throughout Mason, Montgomery, Indian Hill, West Chester, Liberty Township, Loveland, and the wider Cincinnati metro.",
  faqs: cgiFaqs,
  faqSchemaJson: buildFaqSchema(cgiFaqs),
  localBusinessSchemaJson: buildLocalBusinessSchema("CGI"),
  relatedPages: [
    { label: "Clopay", title: "Clopay Garage Doors", href: "/brands/clopay" },
    { label: "Amarr", title: "Amarr Garage Doors", href: "/brands/amarr" },
    { label: "C.H.I.", title: "C.H.I. Overhead Doors", href: "/brands/chi" },
    { label: "Wayne Dalton", title: "Wayne Dalton Garage Doors", href: "/brands/wayne-dalton" },
    { label: "All Doors", title: "Door Styles & Types", href: "/doors" },
  ],
  ctaHeading: "Ready to see CGI on your home?",
  ctaSubtitle:
    "Get a free on-site estimate with no pressure and no hidden fees. Dealer-exclusive quality at a price that makes sense.",
};

/* ========================================================================== */
/*  EXPORTS                                                                   */
/* ========================================================================== */

export const brands: Record<string, BrandData> = {
  clopay,
  amarr,
  chi,
  "wayne-dalton": wayneDalton,
  cgi,
};

export const brandSlugs = Object.keys(brands);
