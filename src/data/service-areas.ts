// ---------------------------------------------------------------------------
// Service-area data for /service-areas/* pages
// ---------------------------------------------------------------------------

export interface ServiceAreaData {
  slug: string;
  name: string;
  state: string;
  title: string;
  metaDescription: string;
  heroSubtitle: string;
  overview: { heading: string; paragraphs: string[] };
  faqs: { question: string; answer: string }[];
  relatedPages: { label: string; title: string; href: string }[];
}

export const serviceAreas: Record<string, ServiceAreaData> = {
  "mason-oh": {
    slug: "mason-oh",
    name: "Mason",
    state: "OH",
    title: "Garage Door Repair & Installation in Mason, OH | Artisan Door Co.",
    metaDescription:
      "Professional garage door repair, installation, and opener service in Mason, OH. Located just 15 minutes from our Morrow base. Same-day service available. Call Artisan Door Co.",
    heroSubtitle:
      "Mason is one of the fastest-growing cities in Greater Cincinnati — and one of our closest service areas. Just 15 minutes from our Morrow, OH base, we provide same-day garage door repair, new installations, and opener service throughout Mason.",
    overview: {
      heading: "Garage Door Services in Mason, OH",
      paragraphs: [
        "Mason, OH is a thriving community of over 33,000 residents located in <strong>Warren County, roughly 15 minutes from our Morrow headquarters</strong>. With a mix of established neighborhoods and rapidly growing subdivisions, Mason homeowners rely on Artisan Door Co. for everything from <strong>broken spring repair to full garage door replacements</strong>.",
        "We service all major brands — including <strong>Clopay, Amarr, Wayne Dalton, LiftMaster, Chamberlain, and Genie</strong> — across Mason zip codes 45040 and 45050. Whether you live near the Heritage Oak subdivision, Kings Island, or downtown Mason, our trucks are typically on-site within the hour.",
        "Mason's diverse housing stock means we see everything from <strong>standard 8×7 single-car doors to oversized 18×8 carriage-house doors</strong>. Our team carries a full inventory of springs, cables, rollers, and panels so most repairs are completed in a single visit.",
      ],
    },
    faqs: [
      {
        question: "How fast can you get to Mason, OH for a garage door repair?",
        answer:
          "Mason is only <strong>15 minutes from our Morrow base</strong>, making it one of our fastest response areas. For urgent repairs like broken springs or a door stuck open, we often provide same-day service.",
      },
      {
        question: "How much does a garage door replacement cost in Mason?",
        answer:
          "A new garage door installed in Mason typically ranges from <strong>$900–$2,500</strong> for a standard single-car door, depending on material, insulation, and style. Two-car doors and custom carriage-house designs run higher. We provide free on-site estimates.",
      },
      {
        question: "Do you install garage door openers in Mason, OH?",
        answer:
          "Yes. We install openers from <strong>LiftMaster, Chamberlain, and Genie</strong> in Mason, with installed prices from $250–$800 depending on the model and drive type. Every installation includes safety sensor setup and remote programming.",
      },
      {
        question: "Can you repair a broken garage door spring in Mason?",
        answer:
          "Absolutely. Broken torsion and extension spring replacement is one of our most common calls in Mason. We carry a full range of springs on our trucks and <strong>typically complete the repair in under an hour</strong>.",
      },
      {
        question: "What garage door brands do you service in Mason, OH?",
        answer:
          "We service <strong>all major brands</strong> including Clopay, Amarr, Wayne Dalton, CHI, LiftMaster, Chamberlain, and Genie. If your door or opener has a name on it, chances are we have worked on it.",
      },
    ],
    relatedPages: [
      { label: "Montgomery, OH", title: "Garage Door Services in Montgomery, OH", href: "/service-areas/montgomery-oh" },
      { label: "West Chester, OH", title: "Garage Door Services in West Chester, OH", href: "/service-areas/west-chester-oh" },
      { label: "Loveland, OH", title: "Garage Door Services in Loveland, OH", href: "/service-areas/loveland-oh" },
      { label: "LiftMaster Openers", title: "LiftMaster Garage Door Openers", href: "/openers/liftmaster" },
      { label: "Clopay Doors", title: "Clopay Garage Doors", href: "/doors/clopay" },
    ],
  },

  "montgomery-oh": {
    slug: "montgomery-oh",
    name: "Montgomery",
    state: "OH",
    title: "Garage Door Repair & Installation in Montgomery, OH | Artisan Door Co.",
    metaDescription:
      "Garage door repair, installation, and opener service in Montgomery, OH. About 25 minutes from our Morrow base. Premium service for a premier community. Artisan Door Co.",
    heroSubtitle:
      "Montgomery is one of Cincinnati's most prestigious communities — and Artisan Door Co. is proud to serve it. Located about 25 minutes from our Morrow base, we deliver premium garage door repair, installation, and opener service throughout Montgomery.",
    overview: {
      heading: "Garage Door Services in Montgomery, OH",
      paragraphs: [
        "Montgomery, OH is an affluent community of roughly 10,000 residents nestled in <strong>Hamilton County, about 25 minutes northwest of our Morrow headquarters</strong>. Known for its tree-lined streets, top-rated schools, and meticulously maintained homes, Montgomery demands a level of craftsmanship that Artisan Door Co. is built to deliver.",
        "Many Montgomery homes feature <strong>custom carriage-house garage doors, wood overlays, and designer hardware</strong> that require specialized knowledge to install and repair. Our team works with premium lines from Clopay, Amarr, and Wayne Dalton to match the architectural character of each property.",
        "From routine <strong>spring and cable repairs to full door replacements and smart opener upgrades</strong>, we provide end-to-end garage door service in Montgomery. Our trucks carry extensive parts inventory, so most repairs are completed in a single trip.",
      ],
    },
    faqs: [
      {
        question: "How long does it take to reach Montgomery, OH from your shop?",
        answer:
          "Montgomery is approximately <strong>25 minutes from our Morrow, OH base</strong>. We schedule dedicated service runs to the Montgomery area multiple times per week and offer same-day appointments for urgent repairs.",
      },
      {
        question: "Do you install custom carriage-house doors in Montgomery?",
        answer:
          "Yes. Montgomery's architectural standards often call for <strong>carriage-house style doors with custom finishes</strong>. We install premium lines from Clopay (Canyon Ridge, Coachman) and Amarr (Classica) that complement the neighborhood's character.",
      },
      {
        question: "How much does garage door repair cost in Montgomery, OH?",
        answer:
          "Common repairs in Montgomery range from <strong>$150–$400</strong> for spring replacements and cable repairs. Panel replacements and more involved work may cost more depending on the door style. We always provide an upfront quote before starting work.",
      },
      {
        question: "Can you match my existing garage door style in Montgomery?",
        answer:
          "In most cases, yes. We work with <strong>every major manufacturer's color and panel library</strong> to match existing doors. For older or discontinued styles, we can source custom panels or recommend a full replacement that preserves your home's aesthetic.",
      },
      {
        question: "Do you offer garage door maintenance plans in Montgomery?",
        answer:
          "We do. Our annual maintenance program includes <strong>spring tension check, lubrication, safety sensor testing, and hardware inspection</strong>. It is especially popular among Montgomery homeowners who want to keep premium doors operating flawlessly.",
      },
    ],
    relatedPages: [
      { label: "Indian Hill, OH", title: "Garage Door Services in Indian Hill, OH", href: "/service-areas/indian-hill-oh" },
      { label: "Blue Ash, OH", title: "Garage Door Services in Blue Ash, OH", href: "/service-areas/blue-ash-oh" },
      { label: "Mason, OH", title: "Garage Door Services in Mason, OH", href: "/service-areas/mason-oh" },
      { label: "Chamberlain Openers", title: "Chamberlain Garage Door Openers", href: "/openers/chamberlain" },
      { label: "Belt-Drive Openers", title: "Belt-Drive Garage Door Openers", href: "/openers/belt-drive" },
    ],
  },

  "indian-hill-oh": {
    slug: "indian-hill-oh",
    name: "Indian Hill",
    state: "OH",
    title: "Garage Door Repair & Installation in Indian Hill, OH | Artisan Door Co.",
    metaDescription:
      "Premium garage door service in Indian Hill, OH. Custom installations, estate-grade doors, and expert repair — about 30 minutes from our Morrow base. Artisan Door Co.",
    heroSubtitle:
      "Indian Hill is Cincinnati's most exclusive residential community — and our team treats every project there with the care it deserves. About 30 minutes from our Morrow base, we provide estate-quality garage door installation and repair throughout Indian Hill.",
    overview: {
      heading: "Garage Door Services in Indian Hill, OH",
      paragraphs: [
        "Indian Hill is an <strong>exclusive village of approximately 5,800 residents in Hamilton County</strong>, roughly 30 minutes from our Morrow headquarters. Renowned for its sprawling estates, equestrian properties, and strict architectural guidelines, Indian Hill is the kind of community where craftsmanship matters above all else.",
        "Garage doors on Indian Hill estates often feature <strong>custom wood, faux-wood composites, or architecturally significant carriage-house designs</strong>. We work closely with homeowners and architects to spec doors from Clopay's Reserve and Canyon Ridge collections, Amarr's Classica series, and custom fabricators when off-the-shelf options are not sufficient.",
        "Beyond new installations, we handle <strong>spring replacement, panel repair, weatherseal upgrades, and smart opener installations</strong> across Indian Hill. Our technicians understand the unique needs of estate properties — including multi-bay garages, extended-height doors, and gates — and arrive equipped to complete work cleanly and efficiently.",
      ],
    },
    faqs: [
      {
        question: "Do you service estate properties in Indian Hill, OH?",
        answer:
          "Yes. We regularly work on <strong>multi-bay garages, extended-height doors, and gated entries</strong> throughout Indian Hill. Our team is experienced with the architectural standards and premium materials common in the community.",
      },
      {
        question: "How far is Indian Hill from your Morrow location?",
        answer:
          "Indian Hill is approximately <strong>30 minutes from our Morrow, OH base</strong>. We schedule dedicated service days for the Indian Hill and east-side Cincinnati corridor to ensure prompt response times.",
      },
      {
        question: "Can you install custom wood garage doors in Indian Hill?",
        answer:
          "Absolutely. We install <strong>real wood, faux-wood composite, and custom carriage-house doors</strong> that meet Indian Hill's architectural standards. Options include Clopay Reserve (real wood), Canyon Ridge (faux wood), and fully custom builds from specialty fabricators.",
      },
      {
        question: "How much does a premium garage door cost in Indian Hill?",
        answer:
          "Premium and custom doors in Indian Hill typically range from <strong>$2,500–$8,000+ per opening</strong>, depending on material, size, and customization. We provide detailed proposals with material samples and finish options before any work begins.",
      },
      {
        question: "Do you provide emergency garage door repair in Indian Hill?",
        answer:
          "We do. If your garage door is stuck open, off-track, or poses a security concern, <strong>call us for same-day emergency service</strong> in Indian Hill. Our trucks carry springs, cables, rollers, and common replacement parts for fast on-site repairs.",
      },
    ],
    relatedPages: [
      { label: "Montgomery, OH", title: "Garage Door Services in Montgomery, OH", href: "/service-areas/montgomery-oh" },
      { label: "Cincinnati, OH", title: "Garage Door Services in Cincinnati, OH", href: "/service-areas/cincinnati-oh" },
      { label: "Loveland, OH", title: "Garage Door Services in Loveland, OH", href: "/service-areas/loveland-oh" },
      { label: "LiftMaster Openers", title: "LiftMaster Garage Door Openers", href: "/openers/liftmaster" },
      { label: "Smart Openers", title: "Smart Garage Door Openers", href: "/openers/smart-openers" },
    ],
  },

  "cincinnati-oh": {
    slug: "cincinnati-oh",
    name: "Cincinnati",
    state: "OH",
    title: "Garage Door Repair & Installation in Cincinnati, OH | Artisan Door Co.",
    metaDescription:
      "Full-service garage door repair and installation in Cincinnati, OH. Serving all neighborhoods — about 35 minutes from our Morrow base. Artisan Door Co.",
    heroSubtitle:
      "From Hyde Park to Westwood, Over-the-Rhine to Anderson Township — Artisan Door Co. provides full-service garage door repair, installation, and opener service across the entire Cincinnati metro. About 35 minutes from our Morrow base, the Queen City is at the heart of our service territory.",
    overview: {
      heading: "Garage Door Services Across Cincinnati, OH",
      paragraphs: [
        "Cincinnati is the <strong>urban core of our service area</strong>, home to over 300,000 residents and countless neighborhoods — each with distinct architectural character. Located about 35 minutes from our Morrow, OH headquarters, we serve Cincinnati's east side, west side, and every community in between.",
        "Cincinnati's housing diversity means we work on everything from <strong>historic Victorian carriage houses in Mount Adams to modern insulated steel doors in newer Anderson Township developments</strong>. Whether you need a period-appropriate wood door for a renovation or a durable, low-maintenance steel door for a new build, Artisan Door Co. has you covered.",
        "We install and service doors from <strong>Clopay, Amarr, Wayne Dalton, and CHI</strong>, paired with openers from <strong>LiftMaster, Chamberlain, and Genie</strong>. Our Cincinnati customers count on us for fast spring repairs, panel replacements, weathersealing, and complete garage door upgrades.",
      ],
    },
    faqs: [
      {
        question: "Do you serve all Cincinnati neighborhoods?",
        answer:
          "Yes. We service <strong>all Cincinnati neighborhoods</strong> including Hyde Park, Mount Lookout, Oakley, Anderson Township, Westwood, Clifton, Northside, Over-the-Rhine, and more. Our Morrow base is about 35 minutes from downtown Cincinnati.",
      },
      {
        question: "How much does a garage door cost in Cincinnati, OH?",
        answer:
          "A new garage door installed in Cincinnati typically costs <strong>$900–$3,000</strong> for a standard opening, depending on material, insulation, and design. Custom and carriage-house doors can run higher. We offer free estimates at your home.",
      },
      {
        question: "Can you work on historic garage doors in Cincinnati?",
        answer:
          "We can. Cincinnati's older neighborhoods often have <strong>non-standard openings and period-style doors</strong>. We source custom panels and work with specialty manufacturers to maintain historical accuracy while improving function and insulation.",
      },
      {
        question: "How fast can you respond to a garage door emergency in Cincinnati?",
        answer:
          "For urgent situations — a door off-track, a snapped spring, or a security concern — we offer <strong>same-day emergency service</strong> throughout Cincinnati. Most calls are answered within a few hours during business days.",
      },
      {
        question: "Do you install smart garage door openers in Cincinnati?",
        answer:
          "Yes. We install <strong>WiFi-connected openers from LiftMaster (myQ), Chamberlain (myQ), and Genie (Aladdin Connect)</strong> across Cincinnati. Smart openers let you monitor and control your garage from your phone — popular with Cincinnati commuters.",
      },
    ],
    relatedPages: [
      { label: "Mason, OH", title: "Garage Door Services in Mason, OH", href: "/service-areas/mason-oh" },
      { label: "Montgomery, OH", title: "Garage Door Services in Montgomery, OH", href: "/service-areas/montgomery-oh" },
      { label: "Indian Hill, OH", title: "Garage Door Services in Indian Hill, OH", href: "/service-areas/indian-hill-oh" },
      { label: "Blue Ash, OH", title: "Garage Door Services in Blue Ash, OH", href: "/service-areas/blue-ash-oh" },
      { label: "LiftMaster Openers", title: "LiftMaster Garage Door Openers", href: "/openers/liftmaster" },
    ],
  },

  "west-chester-oh": {
    slug: "west-chester-oh",
    name: "West Chester",
    state: "OH",
    title: "Garage Door Repair & Installation in West Chester, OH | Artisan Door Co.",
    metaDescription:
      "Garage door repair and installation in West Chester Township, OH. About 25 minutes from our Morrow base. Residential and commercial service. Artisan Door Co.",
    heroSubtitle:
      "West Chester Township is one of the largest and fastest-growing communities in Butler County — and Artisan Door Co. is here to keep its garage doors running smoothly. About 25 minutes from our Morrow base, we provide full-service garage door repair, installation, and opener service throughout West Chester.",
    overview: {
      heading: "Garage Door Services in West Chester, OH",
      paragraphs: [
        "West Chester Township is a <strong>booming suburban community of over 60,000 residents in Butler County</strong>, approximately 25 minutes from our Morrow headquarters. With a mix of new-construction subdivisions, established neighborhoods, and commercial properties, West Chester keeps our team busy year-round.",
        "New developments in West Chester often spec <strong>insulated steel doors with contemporary flush-panel or carriage-house designs</strong>. We install these from Clopay, Amarr, and Wayne Dalton, ensuring each door meets the subdivision's architectural guidelines and the homeowner's style preferences.",
        "For existing homes, we handle <strong>spring repairs, cable replacements, panel swaps, weathersealing, and opener upgrades</strong>. West Chester homeowners appreciate our transparent pricing, same-day availability for urgent repairs, and the fact that we carry parts on every truck.",
      ],
    },
    faqs: [
      {
        question: "How quickly can you get to West Chester, OH?",
        answer:
          "West Chester is approximately <strong>25 minutes from our Morrow, OH base</strong>. We run dedicated service routes through West Chester and northern Butler County multiple times per week, with same-day appointments available for urgent repairs.",
      },
      {
        question: "Do you work with West Chester HOAs and builders?",
        answer:
          "Yes. We work with <strong>HOAs and home builders throughout West Chester</strong> to ensure garage door selections meet community architectural guidelines. We can provide spec sheets, color samples, and bulk pricing for new-construction projects.",
      },
      {
        question: "How much does a new garage door cost in West Chester?",
        answer:
          "New garage door installations in West Chester typically range from <strong>$900–$2,500</strong> per opening for standard residential doors. Pricing depends on material, insulation R-value, window options, and hardware. We provide free on-site quotes.",
      },
      {
        question: "Can you fix a garage door off its track in West Chester?",
        answer:
          "Absolutely. An off-track door is one of our most common emergency calls. <strong>Do not attempt to force the door</strong> — call us for same-day service in West Chester. We will re-align the door, inspect the tracks and rollers, and replace any damaged components.",
      },
      {
        question: "What opener brands do you install in West Chester, OH?",
        answer:
          "We install openers from <strong>LiftMaster, Chamberlain, and Genie</strong> in West Chester, with options ranging from budget-friendly chain drives ($250) to premium smart belt drives ($800). Every install includes safety sensors, remotes, and WiFi setup.",
      },
    ],
    relatedPages: [
      { label: "Mason, OH", title: "Garage Door Services in Mason, OH", href: "/service-areas/mason-oh" },
      { label: "Blue Ash, OH", title: "Garage Door Services in Blue Ash, OH", href: "/service-areas/blue-ash-oh" },
      { label: "Cincinnati, OH", title: "Garage Door Services in Cincinnati, OH", href: "/service-areas/cincinnati-oh" },
      { label: "Genie Openers", title: "Genie Garage Door Openers", href: "/openers/genie" },
      { label: "Chain-Drive Openers", title: "Chain-Drive Garage Door Openers", href: "/openers/chain-drive" },
    ],
  },

  "blue-ash-oh": {
    slug: "blue-ash-oh",
    name: "Blue Ash",
    state: "OH",
    title: "Garage Door Repair & Installation in Blue Ash, OH | Artisan Door Co.",
    metaDescription:
      "Garage door repair and installation in Blue Ash, OH. About 25 minutes from our Morrow base. Residential service for a vibrant suburban community. Artisan Door Co.",
    heroSubtitle:
      "Blue Ash combines suburban comfort with urban amenities — and Artisan Door Co. keeps its garage doors in top shape. About 25 minutes from our Morrow base, we provide expert garage door repair, installation, and opener service throughout Blue Ash.",
    overview: {
      heading: "Garage Door Services in Blue Ash, OH",
      paragraphs: [
        "Blue Ash is a <strong>vibrant city of roughly 12,000 residents in Hamilton County</strong>, about 25 minutes from our Morrow headquarters. Known for Summit Park, a strong business community, and well-maintained residential neighborhoods, Blue Ash homeowners take pride in their properties — including their garage doors.",
        "The housing stock in Blue Ash ranges from <strong>mid-century ranch homes to newer townhome developments</strong>. We install and repair doors across that full spectrum, from basic raised-panel steel doors to insulated carriage-house designs with decorative hardware.",
        "Our Blue Ash customers rely on us for <strong>fast spring repairs, opener troubleshooting, panel replacements, and full garage door upgrades</strong>. We stock common parts on every truck, so most service calls are completed in a single visit without a return trip.",
      ],
    },
    faqs: [
      {
        question: "How far is Blue Ash from your Morrow shop?",
        answer:
          "Blue Ash is approximately <strong>25 minutes from our Morrow, OH base</strong>. We service Blue Ash regularly and can typically schedule same-day or next-day appointments.",
      },
      {
        question: "Do you repair garage doors near Summit Park in Blue Ash?",
        answer:
          "Yes — we service <strong>all Blue Ash neighborhoods</strong>, including the areas around Summit Park, Hunt Road, Kenwood Road, and Cooper Road. No matter where you are in Blue Ash, we can get to you quickly.",
      },
      {
        question: "How much does a garage door spring repair cost in Blue Ash?",
        answer:
          "Spring replacement in Blue Ash typically costs <strong>$150–$350</strong>, depending on the spring type (torsion vs. extension) and door size. We provide an exact quote before starting and carry springs on our trucks for immediate repair.",
      },
      {
        question: "Can you install an insulated garage door in Blue Ash, OH?",
        answer:
          "Absolutely. Insulated doors are popular in Blue Ash, especially for <strong>attached garages that affect home energy efficiency</strong>. We install insulated steel and composite doors with R-values up to R-18 from Clopay, Amarr, and Wayne Dalton.",
      },
      {
        question: "What smart openers do you recommend for Blue Ash homes?",
        answer:
          "For Blue Ash homeowners, we most often recommend <strong>LiftMaster belt-drive openers with myQ</strong> for attached garages (quiet + smart) and Chamberlain or Genie chain-drive models for detached garages (affordable + smart). All include WiFi and phone control.",
      },
    ],
    relatedPages: [
      { label: "Montgomery, OH", title: "Garage Door Services in Montgomery, OH", href: "/service-areas/montgomery-oh" },
      { label: "West Chester, OH", title: "Garage Door Services in West Chester, OH", href: "/service-areas/west-chester-oh" },
      { label: "Cincinnati, OH", title: "Garage Door Services in Cincinnati, OH", href: "/service-areas/cincinnati-oh" },
      { label: "Chamberlain Openers", title: "Chamberlain Garage Door Openers", href: "/openers/chamberlain" },
      { label: "Belt-Drive Openers", title: "Belt-Drive Garage Door Openers", href: "/openers/belt-drive" },
    ],
  },

  "loveland-oh": {
    slug: "loveland-oh",
    name: "Loveland",
    state: "OH",
    title: "Garage Door Repair & Installation in Loveland, OH | Artisan Door Co.",
    metaDescription:
      "Garage door repair and installation in Loveland, OH. Just 20 minutes from our Morrow base. Small-town service, professional results. Artisan Door Co.",
    heroSubtitle:
      "Loveland sits along the Little Miami River just 20 minutes from our Morrow base — making it one of our closest and most-served communities. Artisan Door Co. provides full-service garage door repair, installation, and opener service throughout Loveland and its surrounding neighborhoods.",
    overview: {
      heading: "Garage Door Services in Loveland, OH",
      paragraphs: [
        "Loveland is a <strong>charming river community of about 13,000 residents</strong> that spans parts of Hamilton, Clermont, and Warren counties — just 20 minutes from our Morrow headquarters. Known for the Loveland Bike Trail, historic downtown, and family-friendly neighborhoods, Loveland is one of our most frequently served areas.",
        "Loveland's residential mix includes <strong>historic homes near downtown, established subdivisions along the river corridor, and newer developments on the outskirts</strong>. We handle every type of garage door work here — from repairing original wooden doors on older homes to installing modern insulated steel doors on new construction.",
        "Proximity to our Morrow base means <strong>fast response times and low travel overhead</strong> for Loveland customers. Emergency spring repairs, off-track doors, and opener failures are often addressed the same day you call.",
      ],
    },
    faqs: [
      {
        question: "How close is Loveland to your Morrow, OH base?",
        answer:
          "Loveland is just <strong>20 minutes from our Morrow headquarters</strong>, making it one of our closest service areas. This means faster response times and same-day availability for most repair calls.",
      },
      {
        question: "Do you service homes near the Loveland Bike Trail area?",
        answer:
          "Yes. We service <strong>all Loveland neighborhoods</strong> including homes near the Bike Trail, downtown Loveland, the Landen area, and newer developments along US-48 and OH-28.",
      },
      {
        question: "How much does a new garage door cost in Loveland, OH?",
        answer:
          "A standard residential garage door installed in Loveland typically costs <strong>$900–$2,200</strong>, depending on size, material, and insulation. We offer free in-home estimates and can show you samples from Clopay, Amarr, and Wayne Dalton.",
      },
      {
        question: "Can you fix a garage door that won't close in Loveland?",
        answer:
          "A door that will not close is usually caused by <strong>misaligned safety sensors, a broken spring, or an opener issue</strong>. It is one of our most common service calls in Loveland. We diagnose and resolve the problem on-site, typically in under an hour.",
      },
      {
        question: "Do you offer same-day garage door repair in Loveland?",
        answer:
          "In most cases, yes. Because Loveland is so close to our Morrow base, <strong>same-day service is available for most repair calls</strong> — especially broken springs, off-track doors, and opener malfunctions.",
      },
    ],
    relatedPages: [
      { label: "Mason, OH", title: "Garage Door Services in Mason, OH", href: "/service-areas/mason-oh" },
      { label: "Maineville, OH", title: "Garage Door Services in Maineville, OH", href: "/service-areas/maineville-oh" },
      { label: "Indian Hill, OH", title: "Garage Door Services in Indian Hill, OH", href: "/service-areas/indian-hill-oh" },
      { label: "Genie Openers", title: "Genie Garage Door Openers", href: "/openers/genie" },
      { label: "Smart Openers", title: "Smart Garage Door Openers", href: "/openers/smart-openers" },
    ],
  },

  "maineville-oh": {
    slug: "maineville-oh",
    name: "Maineville",
    state: "OH",
    title: "Garage Door Repair & Installation in Maineville, OH | Artisan Door Co.",
    metaDescription:
      "Garage door repair and installation in Maineville, OH. Just 10 minutes from our Morrow base — our closest service area. Artisan Door Co.",
    heroSubtitle:
      "Maineville is our closest neighbor — just 10 minutes from our Morrow, OH headquarters. Artisan Door Co. provides fast, reliable garage door repair, installation, and opener service throughout Maineville and the surrounding Warren County area.",
    overview: {
      heading: "Garage Door Services in Maineville, OH",
      paragraphs: [
        "Maineville is a <strong>small Warren County community located just 10 minutes from our Morrow base</strong> — making it the closest of all our service areas. Despite its small-town feel, Maineville and the surrounding area have seen significant residential growth, with new subdivisions driving demand for quality garage door installations.",
        "We serve Maineville homeowners with everything from <strong>routine spring and cable repairs to complete garage door and opener replacements</strong>. The proximity to our shop means we can often be on-site within 30 minutes of your call, and we always carry a full complement of parts for same-visit repairs.",
        "Whether you live in one of Maineville's <strong>newer developments or an established home along OH-22</strong>, Artisan Door Co. delivers the same professional service and transparent pricing that has earned us a reputation across Greater Cincinnati.",
      ],
    },
    faqs: [
      {
        question: "How close is Maineville to your shop?",
        answer:
          "Maineville is just <strong>10 minutes from our Morrow, OH headquarters</strong> — our closest service area. This means the fastest possible response times, often within 30 minutes for urgent calls.",
      },
      {
        question: "Do you install garage doors in new Maineville subdivisions?",
        answer:
          "Yes. We work with <strong>homeowners and builders in Maineville's growing subdivisions</strong>, installing new doors from Clopay, Amarr, and Wayne Dalton that meet community standards and HOA guidelines.",
      },
      {
        question: "How much does a garage door opener cost in Maineville, OH?",
        answer:
          "A new garage door opener installed in Maineville ranges from <strong>$250–$800</strong>, depending on the brand (LiftMaster, Chamberlain, or Genie) and drive type (chain, belt, or direct). We include safety sensors, remotes, and WiFi setup with every install.",
      },
      {
        question: "Can you repair a noisy garage door in Maineville?",
        answer:
          "Absolutely. A noisy garage door is usually caused by <strong>worn rollers, dry hinges, or a loose chain</strong>. We diagnose and resolve the issue on-site — often with a roller replacement and full lubrication service that takes less than an hour.",
      },
      {
        question: "What areas near Maineville do you also serve?",
        answer:
          "In addition to Maineville, we serve <strong>Morrow, Loveland, Mason, South Lebanon, and all of Warren County</strong>. Our central Morrow location puts us within easy reach of every community in the area.",
      },
    ],
    relatedPages: [
      { label: "Loveland, OH", title: "Garage Door Services in Loveland, OH", href: "/service-areas/loveland-oh" },
      { label: "Mason, OH", title: "Garage Door Services in Mason, OH", href: "/service-areas/mason-oh" },
      { label: "Cincinnati, OH", title: "Garage Door Services in Cincinnati, OH", href: "/service-areas/cincinnati-oh" },
      { label: "LiftMaster Openers", title: "LiftMaster Garage Door Openers", href: "/openers/liftmaster" },
      { label: "Chain-Drive Openers", title: "Chain-Drive Garage Door Openers", href: "/openers/chain-drive" },
    ],
  },
};

export const serviceAreaSlugs = Object.keys(serviceAreas);
