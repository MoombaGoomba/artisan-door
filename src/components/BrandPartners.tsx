"use client";

import Image from "next/image";
import { FadeUp, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";

const partners = [
  {
    name: "Invicta",
    img: "/doors/invicta/short-raised-panel.png",
    alt: "Invicta garage door on craftsman home",
    tagline: "Exclusive to select installers",
    desc: "Invicta produces a refined line of steel and faux-wood doors that aren\u2019t available at big-box stores. If you want something your neighbors don\u2019t have, start here.",
  },
  {
    name: "CHI Overhead",
    img: "/doors/chi/chi-brand.webp",
    alt: "CHI Overhead woodgrain carriage house garage door",
    tagline: "Built in Arthur, Illinois",
    desc: "CHI is one of the most respected names in the residential door market. Their woodgrain steel doors are virtually indistinguishable from real wood — without the maintenance.",
  },
  {
    name: "Clopay",
    img: "https://www.clopaydoor.com/images/default-source/product-images/showcase-images/cr4l-d21-rec13-afp143r.webp?sfvrsn=8ae1d536_3",
    alt: "Clopay Canyon Ridge carriage house door",
    tagline: "America's #1 garage door brand",
    desc: "Clopay sets the standard for consistency and warranty support. Their Canyon Ridge and Gallery collections offer some of the widest customization options in the industry.",
  },
  {
    name: "Amarr",
    img: "/doors/amarr/lincoln-long-panel.jpg",
    alt: "Amarr Lincoln garage door on brick home",
    tagline: "Built for the long haul",
    desc: "Amarr manufactures a full line of residential and commercial doors backed by one of the strongest warranties in the business. Solid steel construction, great color selection.",
  },
];

export function BrandPartners() {
  return (
    <section className="bg-charcoal py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="text-center mb-16">
          <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Trusted Partners
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-warm-white mb-4">
            Four great brands.<br />One installer you can trust.
          </h2>
          <p className="font-body text-warm-white/50 max-w-2xl mx-auto leading-relaxed">
            Every brand we carry makes a quality product with a real warranty behind it. We work with all four because each brings something different &mdash; style strengths, price points, and lead times. We&apos;ll match you to the right one for your project.
          </p>
        </FadeUp>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((p) => (
            <StaggerItem key={p.name}>
              <div className="border border-gold/10 overflow-hidden hover:border-gold/30 transition-colors duration-300 group">
                <div className="aspect-[3/2] relative overflow-hidden bg-slate-800">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized={p.img.startsWith("http")}
                  />
                </div>
                <div className="p-6 bg-obsidian">
                  <p className="font-display text-xl text-warm-white mb-1">{p.name}</p>
                  <p className="font-heading text-xs uppercase tracking-widest text-gold mb-3">{p.tagline}</p>
                  <p className="font-body text-warm-white/50 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
