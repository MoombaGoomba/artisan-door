"use client";

import Link from "next/link";
import { FadeUp, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";

const pillars = [
  {
    label: "CRAFT",
    desc: "Every door is installed to manufacturer spec. We don\u2019t cut corners, skip steps, or rush jobs. The door should work perfectly on day one and day one thousand.",
  },
  {
    label: "SPEED",
    desc: "We respond within the hour. We quote the same day. We install on your schedule, not ours. Speed isn\u2019t a bonus \u2014 it\u2019s the standard.",
  },
  {
    label: "FOLLOW-UP",
    desc: "We call back. We show up. We close the loop. Every customer gets a 5-touch follow-up sequence because a quote without follow-through is just a piece of paper.",
  },
];

export function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-light-gold">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-obsidian leading-tight">
              Built on a simple idea: answer the phone.
            </h1>
            <p className="mt-6 font-display italic text-obsidian/50 text-xl sm:text-2xl">
              And then actually show up.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-obsidian">
        <div className="max-w-3xl mx-auto px-4">
          <FadeUp>
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-6">
              Our Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-warm-white mb-10">
              The Artisan Standard
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="font-body text-warm-white/70 leading-relaxed mb-6">
              Artisan Door Co. exists because the garage door industry in
              Cincinnati had a problem. Not a product problem &mdash; the doors
              are fine. A service problem. Slow quotes. Missed follow-ups.
              Franchise markups passed to customers who deserved better.
              Companies that answered the phone during the sales call and
              disappeared after.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="font-body text-warm-white/70 leading-relaxed mb-6">
              We built Artisan to be the company that does the opposite. We
              respond the same hour you reach out. We quote the same day. We
              follow up until the job is done &mdash; and after it&apos;s done.
              We don&apos;t charge trip fees. We don&apos;t use call centers. We
              don&apos;t have a franchise taking a cut of every job we complete.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <p className="font-body text-warm-white/70 leading-relaxed">
              The result is a garage door company that operates more like a
              trusted contractor than a service chain. We work in your
              neighborhood. We know the streets. And we treat every installation
              like it&apos;s going on the front of our own house.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Our Standard */}
      <section className="py-24 bg-obsidian">
        <div className="max-w-4xl mx-auto px-4">
          <FadeUp className="text-center mb-16">
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
              Our Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-warm-white">
              Three pillars. Zero shortcuts.
            </h2>
          </FadeUp>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <StaggerItem key={pillar.label}>
                <div className="text-center">
                  <p className="font-heading text-sm uppercase tracking-[0.3em] text-gold font-bold mb-4">
                    {pillar.label}
                  </p>
                  <p className="font-body text-warm-white/60 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-light-gold">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeUp delay={0.2}>
            <Link
              href="/contact"
              className="inline-block font-heading text-sm uppercase tracking-wider bg-obsidian text-warm-white px-10 py-4 hover:bg-obsidian/90 transition-colors"
            >
              Get in Touch <span aria-hidden="true">&rarr;</span>
            </Link>
          </FadeUp>
        </div>
      </section>

      <div className="h-16 md:h-0" />
    </>
  );
}
