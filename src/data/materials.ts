export interface MaterialData {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  heroSubtitle: string;
  stats: { value: string; label: string }[];
  overview: { heading: string; paragraphs: string[] };
  faqs: { question: string; answer: string }[];
  relatedPages: { label: string; title: string; href: string }[];
  ctaHeading: string;
  ctaSubtitle: string;
}

export const materials: Record<string, MaterialData> = {
  steel: {
    slug: "steel",
    name: "Steel",
    title: "Steel Garage Doors in Mason & Cincinnati, OH | Artisan Door Co.",
    metaDescription:
      "Steel garage doors are the most popular choice for Mason and Cincinnati homeowners. Durable, low-maintenance, and available from every major brand. Free estimates from Artisan Door Co.",
    eyebrow: "Material",
    heroSubtitle:
      "The most popular garage door material in Ohio for good reason. Steel doors deliver unbeatable durability, low maintenance, and a price point that fits every budget.",
    stats: [
      { value: "$900+", label: "Price From" },
      { value: "R-6 to R-18", label: "R-Value Range" },
      { value: "Low", label: "Maintenance" },
      { value: "Up to Lifetime", label: "Warranty" },
    ],
    overview: {
      heading: "Why Steel Garage Doors Dominate in Cincinnati & Mason",
      paragraphs: [
        "Steel garage doors account for over 70% of new installations across Mason, West Chester, and greater Cincinnati. The reason is simple: steel offers the best combination of strength, insulation options, and affordability. Whether you need a basic builder-grade door or a premium carriage-house design, there is a steel option to match.",
        "Modern steel doors come in a huge range of styles, from flush contemporary panels to stamped designs that mimic real wood grain. They resist denting better than aluminum, they never warp like wood, and they require little more than an occasional wash to look their best for decades.",
        "At Artisan Door Co. we install steel doors from Clopay, Amarr, CHI, Wayne Dalton, and Raynor. Installed prices typically range from $900 to $2,500 depending on insulation, gauge, and design. Every installation includes professional balancing, weather-seal upgrades, and a workmanship guarantee.",
      ],
    },
    faqs: [
      {
        question: "How long do steel garage doors last in Ohio weather?",
        answer:
          "A quality steel garage door will last <strong>20 to 30 years</strong> in the Cincinnati and Mason climate. Ohio's freeze-thaw cycles, humidity, and occasional hail are no match for modern galvanized and powder-coated steel. Proper maintenance like annual lubrication and touch-up paint can extend the life even further.",
      },
      {
        question: "What R-value should I choose for a steel door in Mason, OH?",
        answer:
          "For attached garages in Mason and surrounding areas, we recommend <strong>R-12 or higher</strong> for meaningful energy savings. Detached garages that are not climate-controlled can get by with R-6 to R-8. If you use your garage as a workshop or living space, an R-16 or R-18 door is the best investment.",
      },
      {
        question: "Do steel garage doors rust in Cincinnati winters?",
        answer:
          "Modern steel doors feature <strong>hot-dipped galvanized steel with baked-on primer and topcoat</strong>, so rust is extremely rare. Road salt splash near the bottom panel is the biggest risk. We recommend rinsing the lower panels a few times each winter and touching up any chips promptly.",
      },
      {
        question: "What steel door brands do you install near Cincinnati?",
        answer:
          "Artisan Door Co. installs steel doors from <strong>Clopay, Amarr, CHI, Wayne Dalton, and Raynor</strong>. All major brands offer steel in multiple gauges and insulation levels. We help Mason and Cincinnati homeowners choose the brand and model that best fits their budget and style.",
      },
      {
        question: "How much does a steel garage door cost installed in Mason?",
        answer:
          "Installed prices for a single steel garage door in the Mason area typically range from <strong>$900 to $2,500</strong>. Price depends on the gauge of steel, insulation R-value, panel design, and window options. We provide free on-site estimates so you know the exact cost before any work begins.",
      },
      {
        question: "Can a steel door be painted to match my home?",
        answer:
          "Yes. Steel doors accept <strong>exterior-grade latex paint</strong> very well. Many homeowners in Cincinnati and Mason repaint their steel doors to match a new exterior color. Factory finishes last 5 to 10 years before a refresh is needed, and you can choose from hundreds of custom colors.",
      },
    ],
    relatedPages: [
      { label: "Brand", title: "Clopay Garage Doors", href: "/brands/clopay" },
      { label: "Brand", title: "Amarr Garage Doors", href: "/brands/amarr" },
      {
        label: "Material",
        title: "Insulated Steel Doors",
        href: "/materials/insulated-steel",
      },
      {
        label: "Material",
        title: "Aluminum & Glass Doors",
        href: "/materials/aluminum-glass",
      },
      {
        label: "Style",
        title: "Traditional Raised Panel",
        href: "/styles/traditional",
      },
    ],
    ctaHeading: "Ready for a New Steel Garage Door?",
    ctaSubtitle:
      "Get a free estimate from Artisan Door Co. We serve Mason, Cincinnati, and all of southwest Ohio.",
  },

  "insulated-steel": {
    slug: "insulated-steel",
    name: "Insulated Steel",
    title:
      "Insulated Steel Garage Doors in Mason & Cincinnati, OH | Artisan Door Co.",
    metaDescription:
      "Insulated steel garage doors with R-12 to R-18 ratings keep your Mason or Cincinnati garage comfortable year-round. Double and triple-layer construction. Free estimates.",
    eyebrow: "Material",
    heroSubtitle:
      "Double and triple-layer insulated steel doors deliver the energy efficiency Ohio homeowners need, especially if your garage is attached to your home.",
    stats: [
      { value: "$1,200+", label: "Price From" },
      { value: "R-12 to R-18", label: "R-Value Range" },
      { value: "Low", label: "Maintenance" },
      { value: "Up to Lifetime", label: "Warranty" },
    ],
    overview: {
      heading: "Insulated Steel Doors: The Smart Choice for Attached Garages",
      paragraphs: [
        "If your garage shares a wall with your living space, an insulated steel door is one of the highest-impact upgrades you can make. Double-layer doors sandwich polystyrene between two steel skins, while triple-layer doors add a polyurethane core for even greater thermal performance. The result is a garage that stays warmer in a Cincinnati winter and cooler in a Mason summer.",
        "Beyond energy savings, insulated doors are noticeably quieter. The foam core dampens vibration and road noise, making a real difference if bedrooms sit above or beside the garage. They also feel more rigid and solid, which translates to better long-term panel alignment and fewer service calls.",
        "Artisan Door Co. installs insulated steel doors from every major manufacturer. Installed prices generally fall between $1,200 and $3,000 for a standard two-car opening. We carry models with R-values from R-12 all the way to R-18, and we can help you choose the right level for your home and budget.",
      ],
    },
    faqs: [
      {
        question:
          "Is an insulated garage door worth it in Cincinnati?",
        answer:
          "Absolutely. Cincinnati experiences temperature swings from <strong>below 0 F in winter to over 95 F in summer</strong>. An insulated door keeps the garage 10 to 20 degrees closer to indoor temperature, reduces energy bills, and protects anything stored in the garage from extreme heat or cold.",
      },
      {
        question:
          "What is the difference between double-layer and triple-layer insulated doors?",
        answer:
          "<strong>Double-layer</strong> doors have a steel exterior and a polystyrene insulation backing. <strong>Triple-layer</strong> doors add a second steel skin on the interior, sandwiching a polyurethane foam core. Triple-layer doors offer higher R-values, better rigidity, and a more finished interior appearance.",
      },
      {
        question:
          "What R-value do you recommend for homes in Mason, OH?",
        answer:
          "For attached garages in Mason, we recommend <strong>R-16 or R-18</strong> triple-layer doors. This is especially important if your garage connects to living areas or if you spend time working in the garage. For detached garages, <strong>R-12</strong> provides a good balance of performance and cost.",
      },
      {
        question:
          "How much can I save on energy bills with an insulated door?",
        answer:
          "Ohio homeowners with attached garages typically see <strong>10 to 15% savings on heating and cooling costs</strong> after upgrading to an R-16 or higher insulated door. The exact savings depend on your home layout, existing insulation, and HVAC system, but most Mason-area homeowners recoup the upgrade cost within a few years.",
      },
      {
        question:
          "Do insulated steel doors cost a lot more than standard steel?",
        answer:
          "Insulated steel doors start around <strong>$1,200 installed</strong> compared to about $900 for a basic non-insulated door. The $300 to $500 difference pays for itself quickly through energy savings and improved comfort. In the greater Cincinnati market, insulated doors also add more resale value.",
      },
      {
        question:
          "Which brands make the best insulated steel garage doors?",
        answer:
          "All the brands we carry offer excellent insulated steel lines. <strong>Clopay Intellicore</strong> uses injected polyurethane for uniform R-values up to R-18. <strong>Amarr Stratton and CHI</strong> also offer triple-layer doors with R-16 to R-17.5 ratings. We help Cincinnati and Mason homeowners pick the best fit.",
      },
    ],
    relatedPages: [
      { label: "Material", title: "Steel Doors", href: "/materials/steel" },
      {
        label: "Material",
        title: "Composite Doors",
        href: "/materials/composite",
      },
      { label: "Brand", title: "Clopay Garage Doors", href: "/brands/clopay" },
      { label: "Brand", title: "CHI Garage Doors", href: "/brands/chi" },
      {
        label: "Style",
        title: "Carriage House Style",
        href: "/styles/carriage-house",
      },
    ],
    ctaHeading: "Upgrade to an Insulated Steel Door",
    ctaSubtitle:
      "Keep your garage comfortable year-round. Free estimates for Mason, Cincinnati, and all of southwest Ohio.",
  },

  wood: {
    slug: "wood",
    name: "Wood",
    title: "Wood Garage Doors in Mason & Cincinnati, OH | Artisan Door Co.",
    metaDescription:
      "Real wood garage doors offer unmatched curb appeal for Mason and Cincinnati homes. Cedar, mahogany, and redwood options. Expert installation by Artisan Door Co.",
    eyebrow: "Material",
    heroSubtitle:
      "Nothing matches the warmth and character of a real wood garage door. Cedar, mahogany, and redwood options elevate any home's curb appeal to the highest level.",
    stats: [
      { value: "$2,500+", label: "Price From" },
      { value: "R-4 to R-8", label: "R-Value Range" },
      { value: "High", label: "Maintenance" },
      { value: "5 to 10 Years", label: "Warranty" },
    ],
    overview: {
      heading: "Real Wood Garage Doors: Unmatched Beauty for Ohio Homes",
      paragraphs: [
        "For homeowners who want the absolute best curb appeal, nothing competes with a real wood garage door. The natural grain patterns, rich tones, and hand-crafted details of cedar, mahogany, or redwood create a first impression that no other material can replicate. In neighborhoods across Mason, Indian Hill, and Hyde Park, wood doors are the hallmark of a premium home.",
        "Wood doors do require more care than steel or composite. Ohio's humid summers and cold winters mean you should plan on refinishing every two to four years to keep the wood protected and looking its best. The investment in maintenance is worth it for homeowners who value authentic materials and timeless design.",
        "Artisan Door Co. sources wood garage doors from specialty manufacturers as well as custom shops. Installed prices range from $2,500 for a simple cedar overlay to $8,000 or more for a fully custom mahogany carriage-house door. We handle staining, finishing, and hardware selection so you get a turnkey result.",
      ],
    },
    faqs: [
      {
        question:
          "What wood species are best for garage doors in the Cincinnati climate?",
        answer:
          "<strong>Western red cedar</strong> is the most popular choice because it is naturally rot-resistant, lightweight, and dimensionally stable in Ohio's humidity swings. <strong>Mahogany</strong> offers richer color and density for a premium look. <strong>Redwood</strong> is another naturally durable option but is less commonly available in the Cincinnati market.",
      },
      {
        question: "How often do wood garage doors need refinishing in Ohio?",
        answer:
          "In the Mason and Cincinnati area, wood garage doors typically need <strong>refinishing every 2 to 4 years</strong>. South-facing doors exposed to direct sun may need attention sooner. A quality marine-grade spar urethane or penetrating oil finish provides the best protection against Ohio's freeze-thaw cycles and summer humidity.",
      },
      {
        question: "Are wood garage doors energy efficient?",
        answer:
          "Wood itself provides moderate insulation, with most wood doors rating <strong>R-4 to R-8</strong>. This is lower than insulated steel, but wood's natural insulating properties still outperform uninsulated metal doors. For attached garages in Cincinnati, you can add rigid foam insulation panels behind wood overlays to boost the R-value.",
      },
      {
        question: "How much do custom wood garage doors cost in Mason, OH?",
        answer:
          "Custom wood garage doors in the Mason area typically cost <strong>$2,500 to $8,000 or more installed</strong>, depending on the wood species, design complexity, hardware, and finish. A simple cedar raised-panel door is on the lower end, while a fully custom mahogany carriage-house door with hand-forged hardware is at the top.",
      },
      {
        question:
          "Can I get a wood look without the maintenance?",
        answer:
          "Yes. <strong>Composite garage doors</strong> like the Clopay Canyon Ridge or CHI Overlay series use a faux wood finish over an insulated steel core. They look remarkably similar to real wood but require almost no maintenance. We install both real wood and composite doors across Cincinnati and Mason so you can compare in person.",
      },
      {
        question:
          "Do wood garage doors add value to a Cincinnati-area home?",
        answer:
          "A well-maintained wood garage door can add <strong>significant curb appeal and resale value</strong>, especially in upscale neighborhoods like Indian Hill, Montgomery, and Mason. According to industry data, garage door replacement consistently ranks among the top home improvement projects for return on investment in Ohio.",
      },
    ],
    relatedPages: [
      {
        label: "Material",
        title: "Composite Doors",
        href: "/materials/composite",
      },
      { label: "Material", title: "Steel Doors", href: "/materials/steel" },
      {
        label: "Style",
        title: "Carriage House Style",
        href: "/styles/carriage-house",
      },
      {
        label: "Style",
        title: "Traditional Raised Panel",
        href: "/styles/traditional",
      },
      { label: "Brand", title: "Clopay Garage Doors", href: "/brands/clopay" },
    ],
    ctaHeading: "Interested in a Real Wood Garage Door?",
    ctaSubtitle:
      "Schedule a free consultation. We bring wood samples and finish options right to your Mason or Cincinnati home.",
  },

  composite: {
    slug: "composite",
    name: "Composite",
    title:
      "Composite Garage Doors in Mason & Cincinnati, OH | Artisan Door Co.",
    metaDescription:
      "Composite garage doors give you the look of real wood with almost zero maintenance. Clopay Canyon Ridge and CHI Overlay options. Serving Mason and Cincinnati, OH.",
    eyebrow: "Material",
    heroSubtitle:
      "Get the rich appearance of wood without the upkeep. Composite doors pair faux-wood overlays with insulated steel cores for beauty, durability, and energy efficiency.",
    stats: [
      { value: "$2,000+", label: "Price From" },
      { value: "R-12 to R-18", label: "R-Value Range" },
      { value: "Very Low", label: "Maintenance" },
      { value: "Up to Lifetime", label: "Warranty" },
    ],
    overview: {
      heading: "Composite Garage Doors: Wood Beauty, Steel Performance",
      paragraphs: [
        "Composite garage doors have become one of the fastest-growing segments in the Mason and Cincinnati market. These doors use compression-molded composite overlays or faux-wood-grain skins bonded to an insulated steel frame. The result looks and feels remarkably like real wood but resists rotting, warping, and cracking that plagues natural wood in Ohio weather.",
        "The Clopay Canyon Ridge collection and CHI Overlay series lead this category. Both feature deeply textured wood-grain finishes in a range of stain-tone colors, from light cedar to dark walnut. Because the core is insulated steel, you get R-values from R-12 to R-18, rivaling the best energy-efficient doors on the market.",
        "Installed prices for composite doors typically range from $2,000 to $5,000 in the Cincinnati area. That puts them between standard steel and real wood, offering a compelling middle ground. Artisan Door Co. installs composite doors throughout Mason, West Chester, Liberty Township, and greater Cincinnati with full warranty coverage.",
      ],
    },
    faqs: [
      {
        question:
          "How realistic do composite garage doors look compared to real wood?",
        answer:
          "Modern composite doors are <strong>extremely realistic</strong>. Products like the Clopay Canyon Ridge use actual wood-grain textures molded from real wood planks. From the street, most Mason-area homeowners and visitors cannot tell the difference between composite and genuine cedar or mahogany.",
      },
      {
        question:
          "What maintenance do composite garage doors need in Cincinnati?",
        answer:
          "Composite doors require <strong>almost no maintenance</strong>. An occasional wash with mild soap and water keeps them looking great. Unlike real wood, you never need to sand, stain, or refinish. The factory-applied finish is designed to resist UV fading and Ohio's humidity for many years.",
      },
      {
        question:
          "How do composite doors handle Ohio winters?",
        answer:
          "Composite doors handle Ohio winters <strong>better than real wood</strong>. The composite overlays do not absorb moisture, so they resist the swelling and cracking that freeze-thaw cycles cause in natural wood. The insulated steel core provides excellent thermal performance, keeping your Mason or Cincinnati garage warmer.",
      },
      {
        question:
          "What is the price range for composite doors in the Mason area?",
        answer:
          "Installed prices for composite garage doors in Mason and Cincinnati generally range from <strong>$2,000 to $5,000</strong>. A standard single-car door starts around $2,000, while a large two-car door with premium finishes and decorative hardware can reach $5,000. We provide free on-site estimates.",
      },
      {
        question:
          "Which brands make composite garage doors?",
        answer:
          "The two leading composite lines we install are the <strong>Clopay Canyon Ridge</strong> collection and the <strong>CHI Overlay</strong> series. Both offer multiple wood-grain finishes, window options, and decorative hardware. We carry both brands at our Mason-area showroom so you can see and touch the finishes in person.",
      },
      {
        question:
          "Are composite doors as energy efficient as insulated steel?",
        answer:
          "Yes. Because composite doors are built on an <strong>insulated steel core</strong>, they deliver R-values from R-12 to R-18, the same as top insulated steel models. This makes them an excellent choice for attached garages in the Cincinnati area where energy efficiency matters.",
      },
    ],
    relatedPages: [
      { label: "Material", title: "Wood Doors", href: "/materials/wood" },
      {
        label: "Material",
        title: "Insulated Steel Doors",
        href: "/materials/insulated-steel",
      },
      { label: "Brand", title: "Clopay Garage Doors", href: "/brands/clopay" },
      { label: "Brand", title: "CHI Garage Doors", href: "/brands/chi" },
      {
        label: "Style",
        title: "Carriage House Style",
        href: "/styles/carriage-house",
      },
    ],
    ctaHeading: "Want the Look of Wood Without the Work?",
    ctaSubtitle:
      "Explore composite garage doors with a free estimate. Serving Mason, Cincinnati, and all of southwest Ohio.",
  },

  "aluminum-glass": {
    slug: "aluminum-glass",
    name: "Aluminum & Glass",
    title:
      "Aluminum & Glass Garage Doors in Mason & Cincinnati, OH | Artisan Door Co.",
    metaDescription:
      "Full-view aluminum and glass garage doors bring modern style to Mason and Cincinnati homes. Clopay Avante and Amarr Vista options. Free estimates from Artisan Door Co.",
    eyebrow: "Material",
    heroSubtitle:
      "Full-view aluminum and glass doors make a bold modern statement. Flood your garage with natural light while turning heads in the neighborhood.",
    stats: [
      { value: "$3,000+", label: "Price From" },
      { value: "R-6 to R-10", label: "R-Value Range" },
      { value: "Low", label: "Maintenance" },
      { value: "Up to 10 Years", label: "Warranty" },
    ],
    overview: {
      heading:
        "Aluminum & Glass Garage Doors: Modern Design Meets Natural Light",
      paragraphs: [
        "Aluminum and glass garage doors are the go-to choice for contemporary architecture, converted garage spaces, and homeowners who want their property to stand out. These full-view doors feature an aluminum frame with glass panels that can be clear, frosted, tinted, or mirrored. The result is a sleek, modern look that floods the interior with natural light.",
        "In the Mason and Cincinnati market, aluminum-glass doors are increasingly popular for new construction, modern renovations, and commercial storefronts. They are also a top pick for garages that double as entertaining spaces, art studios, or home gyms where natural light and visual openness matter.",
        "Artisan Door Co. installs aluminum and glass doors from Clopay (Avante collection), Amarr (Vista series), and other specialty manufacturers. Installed prices range from $3,000 to $7,000 depending on size, glass type, and frame finish. We offer powder-coated aluminum frames in dozens of colors to match any home exterior.",
      ],
    },
    faqs: [
      {
        question:
          "Are aluminum and glass garage doors energy efficient enough for Ohio?",
        answer:
          "Modern aluminum-glass doors use <strong>insulated glass panels (dual-pane or triple-pane)</strong> that provide R-values from R-6 to R-10. While that is lower than fully insulated steel, it is adequate for many Mason and Cincinnati homes, especially detached garages or spaces that do not need to maintain indoor temperatures.",
      },
      {
        question:
          "Can I get frosted or tinted glass for privacy?",
        answer:
          "Yes. <strong>Frosted, obscured, tinted, and mirrored glass options</strong> are all available. Frosted glass is the most popular choice for Cincinnati homeowners who want natural light without full visibility into the garage. You can also mix glass types, using clear panels on top and frosted on the bottom.",
      },
      {
        question:
          "How durable are aluminum-glass doors in Cincinnati weather?",
        answer:
          "Aluminum frames are <strong>naturally rust-proof and corrosion-resistant</strong>, making them an excellent choice for the Ohio climate. Tempered safety glass withstands hail and impact better than standard glass. The powder-coated frame finish resists fading and peeling through Cincinnati's hot summers and cold winters.",
      },
      {
        question:
          "How much do aluminum and glass garage doors cost in Mason?",
        answer:
          "Installed prices for aluminum and glass garage doors in the Mason area range from <strong>$3,000 to $7,000</strong>. A standard single-car full-view door with clear glass starts near $3,000. Larger openings, specialty glass, and custom frame colors push toward the higher end. We provide free estimates for every project.",
      },
      {
        question:
          "Which brands make the best aluminum-glass garage doors?",
        answer:
          "The two most popular lines we install are the <strong>Clopay Avante</strong> and the <strong>Amarr Vista</strong>. Both feature heavy-duty aluminum frames, multiple glass options, and a wide range of powder-coat colors. We also source from specialty manufacturers for custom sizing and commercial projects in the greater Cincinnati area.",
      },
      {
        question:
          "Are full-view glass doors safe?",
        answer:
          "Yes. All aluminum-glass doors we install use <strong>tempered safety glass</strong> that is four to five times stronger than standard glass. If broken, tempered glass shatters into small, blunt pieces rather than dangerous shards. Impact-rated options are also available for Mason and Cincinnati homeowners who want additional peace of mind.",
      },
    ],
    relatedPages: [
      { label: "Material", title: "Steel Doors", href: "/materials/steel" },
      {
        label: "Material",
        title: "Composite Doors",
        href: "/materials/composite",
      },
      { label: "Brand", title: "Clopay Garage Doors", href: "/brands/clopay" },
      { label: "Brand", title: "Amarr Garage Doors", href: "/brands/amarr" },
      {
        label: "Style",
        title: "Modern / Contemporary",
        href: "/styles/modern",
      },
    ],
    ctaHeading: "Make a Statement with Aluminum & Glass",
    ctaSubtitle:
      "Book a free consultation to explore full-view door options. Serving Mason, Cincinnati, and all of southwest Ohio.",
  },
};

export const materialSlugs = Object.keys(materials);
