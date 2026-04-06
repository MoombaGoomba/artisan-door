"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FadeUp, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";

const trustItems = [
  { stars: true, value: "5.0 Google Rating", label: "Verified Reviews" },
  { stars: false, value: "Same-Day", label: "Quotes & Response" },
  { stars: false, value: "Licensed & Insured", label: "GL + Commercial Auto" },
  { stars: false, value: "No Franchise", label: "Locally Owned \u00B7 Morrow, OH" },
];

const serviceCards = [
  {
    num: "01",
    title: "New Door Installation",
    desc: "Carriage house, insulated steel, modern aluminum. Good / Better / Best presented on every quote. We carry it all.",
    link: "/styles",
    linkText: "See Doors \u2192",
  },
  {
    num: "02",
    title: "Spring, Cable & Opener Repair",
    desc: "Broken spring? Won\u2019t open? We respond in under an hour, arrive stocked, and fix it same visit. No second trips.",
    link: "/services",
    linkText: "Emergency Service \u2192",
  },
  {
    num: "03",
    title: "Artisan Care Plan",
    desc: "Annual tune-up, priority dispatch, lifetime labor warranty on covered repairs, and a door replacement credit up to $500.",
    link: "/care-plan",
    linkText: "Learn More \u2192",
  },
];

const whyList = [
  "Same-hour response \u2014 not a 3-day wait",
  "Quote delivered same day, presented in person",
  "5-touch follow-up sequence \u2014 we close the loop",
  "No franchise royalties passed to the customer",
  "Installed to manufacturer spec. Every time.",
];

const carePills = [
  "Annual Tune-Up",
  "Priority Dispatch",
  "Lifetime Labor Warranty",
  "$500 Door Credit",
];

const galleryImages = [
  { src: "/doors/amarr/classica-full-view.jpg", alt: "Carriage house door \u00B7 Mason" },
  { src: "/doors/amarr/vista-full-view.jpg", alt: "Modern steel \u00B7 Montgomery" },
  { src: "/doors/amarr/hillcrest-black.jpg", alt: "Custom windows \u00B7 Indian Hill" },
  { src: "/doors/amarr/lincoln-long-panel.jpg", alt: "Insulated steel \u00B7 Cincinnati" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-[#1C1A17] min-h-[500px] flex flex-col justify-end px-8 sm:px-14 py-12 overflow-hidden">
        {/* Hero background image placeholder — replace with real install photo */}
        <div className="absolute inset-0 bg-[#1C1A17]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-[560px]"
        >
          <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-gold mb-3">
            Mason &middot; Montgomery &middot; Indian Hill &middot; Cincinnati
          </p>
          <h1 className="font-display text-5xl sm:text-[56px] font-normal text-white leading-[1.03] mb-4">
            Where craftsmanship<br />meets curb appeal.
          </h1>
          <p className="text-[15px] text-white/55 leading-relaxed mb-8 max-w-[420px]">
            Same-day quotes. No franchise markup. Installed on your schedule.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="bg-gold text-white text-xs uppercase tracking-[0.09em] px-8 py-3.5 hover:bg-[#9e7d47] transition-colors"
            >
              Get a Free Quote &rarr;
            </Link>
            <a
              href="tel:5132024719"
              className="border border-white/[0.28] text-white/80 text-xs tracking-[0.06em] px-6 py-3.5 hover:border-white/55 hover:text-white transition-colors"
            >
              (513) 202-4719
            </a>
          </div>
        </motion.div>
      </section>

      {/* TRUST STRIP */}
      <div className="bg-white grid grid-cols-2 sm:grid-cols-4 border-b border-border">
        {trustItems.map((item) => (
          <div
            key={item.value}
            className="py-4 px-5 text-center border-r border-border last:border-r-0"
          >
            {item.stars && (
              <div className="text-gold text-[13px] tracking-[2px] mb-1">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
            )}
            <div className="text-[13px] font-semibold text-obsidian leading-tight">
              {item.value}
            </div>
            <div className="text-[10px] uppercase tracking-[0.06em] text-gray-400 mt-0.5">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section className="bg-obsidian px-8 sm:px-14 py-16">
        <FadeUp>
          <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
            What We Do
          </p>
          <h2 className="font-display text-[34px] font-normal text-white leading-[1.12] mb-2">
            Every garage door.<br />Every repair. Done right.
          </h2>
          <p className="text-sm text-white/40 leading-relaxed mb-9 max-w-[500px]">
            From a broken spring at 7AM to a new carriage house door for your Indian Hill remodel — we respond fast and install right.
          </p>
        </FadeUp>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {serviceCards.map((card) => (
            <StaggerItem key={card.num}>
              <div className="bg-[#1A1814] border-l-2 border-gold px-6 py-7">
                <div className="font-heading text-[11px] font-semibold tracking-[0.15em] text-gold/55 mb-3">
                  {card.num}
                </div>
                <h3 className="font-display text-xl font-normal text-white leading-tight mb-2.5">
                  {card.title}
                </h3>
                <p className="text-[13px] text-white/[0.46] leading-relaxed mb-4">
                  {card.desc}
                </p>
                <Link
                  href={card.link}
                  className="text-[10px] uppercase tracking-[0.1em] text-gold hover:text-gold/80 transition-colors"
                >
                  {card.linkText}
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      {/* WHY ARTISAN */}
      <section className="bg-warm-off-white px-8 sm:px-14 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left: Checklist */}
          <FadeUp>
            <div>
              <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
                Why Artisan
              </p>
              <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.12] mb-2">
                Not a franchise.<br />Not a call center.
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-9 max-w-[500px]">
                The Cincinnati market deserved better. Better than waiting three days for a quote. Better than silence after the salesperson walks out.
              </p>
              <ul>
                {whyList.map((item, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-3 py-3 border-b border-[#e8e5df] text-sm text-gray-700 leading-snug ${
                      i === 0 ? "border-t" : ""
                    }`}
                  >
                    <span className="text-gold font-bold text-[13px] shrink-0 mt-px">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          {/* Right: Stats + Care Plan Card */}
          <FadeUp delay={0.15}>
            <div>
              {/* Stats */}
              <div className="flex gap-3.5 mb-4">
                <div className="bg-warm-off-white border border-border flex-1 px-5 py-4">
                  <div className="font-heading text-[30px] font-medium text-obsidian leading-none tracking-wide">
                    &lt;1hr
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.07em] text-gray-400 mt-1">
                    Lead Response
                  </div>
                </div>
                <div className="bg-warm-off-white border border-border flex-1 px-5 py-4">
                  <div className="font-heading text-[30px] font-medium text-obsidian leading-none tracking-wide">
                    Same Day
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.07em] text-gray-400 mt-1">
                    Quote Delivered
                  </div>
                </div>
              </div>

              {/* Care Plan Card */}
              <div className="border border-gold/40 bg-white p-8 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-7 items-center">
                <div>
                  <span className="inline-block text-[9px] uppercase tracking-[0.16em] text-gold border border-gold/45 px-2.5 py-1 mb-2.5">
                    Membership Program
                  </span>
                  <h3 className="font-display text-[22px] font-normal text-obsidian mb-2">
                    Artisan Care Plan
                  </h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed mb-3.5">
                    Annual tune-up, priority dispatch, lifetime labor warranty on covered repairs, and a door replacement credit up to $500. One flat rate. No surprises.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {carePills.map((pill) => (
                      <span
                        key={pill}
                        className="text-[11px] bg-warm-off-white text-gray-500 px-2.5 py-1"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-center min-w-[110px]">
                  <div className="font-heading text-[52px] font-semibold text-obsidian leading-none tracking-tight">
                    $169
                  </div>
                  <span className="text-[11px] text-gray-400 block mb-1.5">per year</span>
                  <div className="text-[10px] text-gray-300 my-1.5">&mdash; or &mdash;</div>
                  <div className="text-[15px] font-medium text-gray-600">$14.99/mo</div>
                  <Link
                    href="/care-plan"
                    className="block mt-3.5 bg-gold text-white text-[10px] uppercase tracking-[0.08em] px-4 py-2.5 w-full text-center hover:bg-[#9e7d47] transition-colors"
                  >
                    Enroll Now &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-obsidian px-8 sm:px-14 py-16">
        <FadeUp>
          <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
            Our Work
          </p>
          <h2 className="font-display text-[34px] font-normal text-white leading-[1.12] mb-2">
            Doors we&apos;re proud of.
          </h2>
          <p className="text-sm text-white/40 leading-relaxed mb-6 max-w-[500px]">
            Mason, Indian Hill &amp; Montgomery installations.
          </p>
        </FadeUp>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {galleryImages.map((img) => (
            <div key={img.alt} className="relative aspect-[3/4] bg-[#242018] overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        <div className="mt-5">
          <Link
            href="/styles"
            className="inline-block border border-white/[0.22] text-white/65 text-[11px] uppercase tracking-[0.08em] px-6 py-3 hover:border-white/40 hover:text-white transition-colors"
          >
            View Full Gallery &rarr;
          </Link>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-warm-off-white px-8 sm:px-14 py-16 text-center">
        <FadeUp>
          <div className="text-gold text-[15px] tracking-[3px] mb-5">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </div>
          <p className="font-display text-2xl italic text-obsidian max-w-[640px] mx-auto leading-relaxed mb-5">
            &ldquo;Jake was out within the hour. Quoted three options on the spot, never felt pressured, and the new carriage house door looks incredible. Best home investment we&apos;ve made this year.&rdquo;
          </p>
          <div className="text-xs text-gray-400 tracking-[0.07em]">
            &mdash; Sarah M., Mason OH &nbsp;&middot;&nbsp; Google Review
          </div>
        </FadeUp>
      </section>

      {/* FINAL CTA */}
      <section className="bg-obsidian px-8 sm:px-14 py-16">
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
              <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
                Ready to Start?
              </p>
              <h2 className="font-display text-[42px] font-normal text-white leading-[1.1]">
                Free quote.<br />Same day.<br />No pressure.
              </h2>
              <p className="text-sm text-white/40 mt-2">
                Call or submit online. We respond within the hour.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 md:items-end">
              <Link
                href="/contact"
                className="bg-gold text-white text-[13px] uppercase tracking-[0.08em] px-9 py-4 hover:bg-[#9e7d47] transition-colors whitespace-nowrap text-center"
              >
                Get My Free Quote &rarr;
              </Link>
              <div className="text-sm text-white/45 text-center md:text-right">
                (513) 202-4719
              </div>
              <div className="text-[11px] text-white/[0.28] text-center md:text-right">
                Mon&ndash;Sat 7AM&ndash;7PM &nbsp;&middot;&nbsp; Emergency 24/7
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Bottom padding for mobile floating CTA */}
      <div className="h-16 md:h-0" />
    </>
  );
}
