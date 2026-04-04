"use client";

import Link from "next/link";
import { FadeUp, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";

const serviceCards = [
  {
    title: "New Garage Door \u2014 Premium Install",
    details: "Carriage house, custom windows, black insulated garage doors",
    ticket: "$2,500\u2013$4,500",
    copy: "We present three tiers on every quote \u2014 you choose what fits your home and budget.",
  },
  {
    title: "New Garage Door \u2014 Standard Residential",
    details: "Insulated 2-car steel garage door, clean modern finish",
    ticket: "$1,400\u2013$2,200",
    copy: "The most popular upgrade in our market. Most garage doors pay for themselves in curb appeal alone.",
  },
  {
    title: "Commercial & Builder Installs",
    details: "Multi-door, oversized, barn doors, new construction",
    ticket: "$4,000\u2013$8,000+",
    copy: "We carry and install 14\u00d714 commercial doors. Two-man crew means we can handle what one-man shops can\u2019t.",
  },
  {
    title: "Spring & Cable Repair",
    details: "Torsion and extension springs, cable replacement",
    ticket: "$250\u2013$450",
    copy: "Broken spring is the #1 emergency call in the garage door trade. We arrive stocked and fix it in one visit.",
  },
  {
    title: "Opener Installation & Upgrade",
    details: "LiftMaster, Chamberlain, smart/MyQ integration",
    ticket: "$350\u2013$600",
    copy: "Smart openers, battery backup, Amazon Key \u2014 we install and configure everything.",
  },
  {
    title: "Annual Tune-Up & Maintenance",
    details: "Full inspection, lubrication, balance check, safety test",
    ticket: "$150\u2013$200",
    copy: "The best way to avoid a $400 emergency repair is a $175 annual tune-up.",
  },
  {
    title: "Backup Battery Replacement",
    details: "LiftMaster, Chamberlain, Genie — all major opener brands",
    ticket: "$125\u2013$175",
    copy: "Most homeowners don\u2019t know their opener has a backup battery \u2014 or that it dies every 2\u20133 years. We test, replace, and remind you when the next one\u2019s due.",
  },
  {
    title: "Smart Garage Add-On",
    details: "myQ integration, Chamberlain smart hub, Amazon Key setup",
    ticket: "$105\u2013$150",
    copy: "Already have a working opener? We add a smart hub so you can open, close, and monitor your garage from your phone. No new opener required.",
  },
];


export function ServicesContent() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-obsidian">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
              Our Services
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-light text-warm-white">
              Premium garage doors. Professional service.
            </h1>
            <p className="mt-6 text-warm-white/50 font-body text-lg max-w-2xl mx-auto">
              From same-day spring repairs to full custom installations, we
              handle every job with precision.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-obsidian">
        <div className="max-w-6xl mx-auto px-4">
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCards.map((card) => (
              <StaggerItem key={card.title}>
                <div className="bg-charcoal border-t-2 border-gold p-8 h-full gold-glow transition-all duration-200 hover:-translate-y-1">
                  <h3 className="font-heading text-base uppercase tracking-wider text-warm-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-warm-white/40 font-body text-xs mb-4">
                    {card.details}
                  </p>
                  <p className="font-heading text-gold text-sm font-bold mb-4">
                    Avg: {card.ticket}
                  </p>
                  <p className="font-body text-warm-white/60 text-sm leading-relaxed">
                    {card.copy}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-20 bg-charcoal border-y border-warm-white/10">
        <div className="max-w-5xl mx-auto px-4">
          <FadeUp className="text-center mb-14">
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
              Our Guarantee
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-warm-white">
              Every job backed. No exceptions.
            </h2>
          </FadeUp>
          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
            <StaggerItem>
              <p className="font-heading text-3xl font-bold text-gold mb-2">1 Year</p>
              <p className="font-heading text-xs uppercase tracking-widest text-warm-white/50 mb-4">
                Labor Guarantee
              </p>
              <p className="font-body text-warm-white/50 text-sm leading-relaxed">
                If it fails due to our workmanship, we come back and make it right. No charge, no argument.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-heading text-3xl font-bold text-gold mb-2">Manufacturer</p>
              <p className="font-heading text-xs uppercase tracking-widest text-warm-white/50 mb-4">
                Parts Warranty
              </p>
              <p className="font-body text-warm-white/50 text-sm leading-relaxed">
                All hardware and components backed by manufacturer warranty — typically 1 to 5 years depending on the part.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-heading text-3xl font-bold text-gold mb-2">Same Visit</p>
              <p className="font-heading text-xs uppercase tracking-widest text-warm-white/50 mb-4">
                Repair Standard
              </p>
              <p className="font-body text-warm-white/50 text-sm leading-relaxed">
                We arrive stocked for the most common repairs. Most jobs are complete before we leave your driveway.
              </p>
            </StaggerItem>
          </StaggerChildren>
        </div>
      </section>

      {/* Service Area Map */}
      <ServiceAreaMap />

      {/* Pricing Philosophy */}
      <section className="py-24 bg-obsidian">
        <div className="max-w-3xl mx-auto px-4">
          <FadeUp className="text-center">
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
              Pricing Philosophy
            </p>
            <h2 className="font-display text-3xl font-light text-warm-white mb-8">
              Transparent. Tiered. Fair.
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="space-y-6 text-center">
              <p className="font-body text-warm-white/60 leading-relaxed">
                We present Good / Better / Best on every new door quote.
              </p>
              <p className="font-body text-warm-white/60 leading-relaxed">
                We never quote one option and walk away.
              </p>
              <p className="font-body text-warm-white/60 leading-relaxed">
                Service calls: $100&ndash;$150 minimum dispatch fee, applied to
                any repair work.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.2} className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-block font-heading text-sm uppercase tracking-wider bg-gold text-obsidian px-10 py-4 hover:bg-gold/90 transition-colors"
            >
              Get My Free Quote <span aria-hidden="true">&rarr;</span>
            </Link>
          </FadeUp>
        </div>
      </section>

      <div className="h-16 md:h-0" />
    </>
  );
}
