"use client";

import Link from "next/link";
import Image from "next/image";
import { FadeUp, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";

/* ─── Data ─────────────────────────────────────────────────── */

const styles = [
  {
    id: "carriage",
    eyebrow: "Most Requested in Cincinnati",
    name: "Carriage House",
    tagline: "Old-world charm. Modern construction.",
    desc: "Carriage house doors are the most popular style in Greater Cincinnati — and it's easy to see why. The overlay designs, arched window inserts, and woodgrain finishes add genuine architectural character to your home's exterior. No two carriage house doors look exactly alike, which is exactly the point.",
    brands: ["Invicta", "CHI Overhead", "Clopay", "Amarr"],
    options: [
      "Overlay pattern — X-brace, Z-brace, flat plank, arched",
      "Window inserts — clear, frosted, decorative, or none",
      "Finish — smooth, woodgrain, or 20+ paint colors",
      "Hardware accents — hinges, handles, and straps",
      "Insulation — standard to triple-layer foam",
    ],
    gallery: [
      { src: "/doors/chi/chi-carriage.webp", alt: "CHI carriage house doors on dark modern farmhouse", caption: "CHI — Carriage House" },
      { src: "/doors/invicta/short-carriage-grey.png", alt: "Invicta short carriage house door in gray with prairie windows", caption: "Invicta — Carriage House" },
      { src: "/doors/amarr/lincoln-long-panel.jpg", alt: "Amarr Lincoln carriage house door on brick home", caption: "Amarr Lincoln®" },
    ],
    flip: false,
  },
  {
    id: "raised-panel",
    eyebrow: "America's Most Common Style",
    name: "Classic Raised Panel",
    tagline: "Timeless, clean, and built to perform.",
    desc: "Don\u2019t let the word \u201cclassic\u201d fool you \u2014 today\u2019s raised panel doors are refined and versatile. Short and long panel profiles, optional window rows, and a full range of painted finishes mean there\u2019s a version that works on virtually any home. Consistent curb appeal, backed by a real warranty.",
    brands: ["Invicta", "CHI Overhead", "Clopay", "Amarr"],
    options: [
      "Panel profile — short, long, or flush",
      "Window row — none, single, or double",
      "Color — white, almond, brown, black, and more",
      "Steel gauge — from standard to heavy commercial",
      "Insulation — none to triple-layer foam",
    ],
    gallery: [
      { src: "/doors/invicta/series-100.png", alt: "Invicta Series 100 short raised panel garage door", caption: "Invicta Series 100" },
      { src: "/doors/chi/chi-raised-panel.webp", alt: "CHI raised panel garage door on blue craftsman home", caption: "CHI — Raised Panel" },
      { src: "/doors/amarr/lincoln-long-panel.jpg", alt: "Amarr Lincoln long panel raised panel garage door", caption: "Amarr Lincoln®" },
    ],
    flip: true,
  },
  {
    id: "contemporary",
    eyebrow: "Clean Lines, High Impact",
    name: "Contemporary & Long Panel",
    tagline: "Horizontal lines. Minimal design.",
    desc: "Contemporary doors strip away the ornamentation and let the geometry do the work. Long horizontal panels, flush surfaces, and woodgrain plank finishes make these a natural fit for newer builds, craftsman homes, and anyone who wants a door that feels intentional — not just functional.",
    brands: ["Invicta", "CHI Overhead", "Clopay", "Amarr"],
    options: [
      "Surface — flush, ribbed, or plank-style horizontal",
      "Finish — painted steel, woodgrain, or natural aluminum",
      "Color — deep tones like charcoal, black, and espresso",
      "Window accents — narrow light strips or none",
      "Insulation — high R-value options available",
    ],
    gallery: [
      { src: "/doors/invicta/series-300.png", alt: "Invicta Series 300 contemporary steel garage door", caption: "Invicta Series 300" },
      { src: "/doors/amarr/hillcrest-black.jpg", alt: "Amarr Hillcrest black raised panel garage door on stone home", caption: "Amarr Hillcrest® Black" },
      { src: "https://www.clopaydoor.com/images/default-source/product-images/showcase-images/gallery-steel-ug-long-rec14-595.webp?sfvrsn=a7ceae04_9", alt: "Clopay Gallery Steel long panel contemporary door", caption: "Clopay Gallery® Steel" },
    ],
    flip: false,
  },
  {
    id: "full-view",
    eyebrow: "Statement-Making Design",
    name: "Full-View Glass & Aluminum",
    tagline: "Let in the light. Make a statement.",
    desc: "Full-view aluminum doors are one of the fastest-growing styles on the market. They bring natural light into the garage, create a seamless indoor-outdoor feel, and look stunning on everything from modern farmhouses to custom builds. Once you see one installed on a home, it's hard to unsee.",
    brands: ["CHI", "Clopay", "Amarr"],
    options: [
      "Glass type — clear, frosted, tinted, or obscure",
      "Frame color — white, black, bronze, or mill aluminum",
      "Section layout — full glass or mixed glass + steel panels",
      "Thermal performance — standard or thermally broken frame",
      "Privacy level — completely clear to fully opaque",
    ],
    gallery: [
      { src: "/doors/amarr/classica-full-view.jpg", alt: "Amarr Classica full-view aluminum garage door on white brick home", caption: "Amarr Classica® Full-View" },
      { src: "/doors/amarr/vista-full-view.jpg", alt: "Amarr Vista full-view frosted glass garage door", caption: "Amarr Vista® Full-View" },
      { src: "/doors/chi/chi-full-view.webp", alt: "CHI full-view aluminum garage door", caption: "CHI — Full-View Aluminum" },
    ],
    flip: true,
  },
];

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

/* ─── Component ─────────────────────────────────────────────── */

export function DoorsContent() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-obsidian text-center px-4">
        <FadeUp>
          <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Our Door Collection
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-light text-warm-white">
            Find the style that fits<br />
            <em>your</em> home.
          </h1>
          <p className="mt-6 text-warm-white/50 font-body text-lg max-w-2xl mx-auto leading-relaxed">
            From classic carriage house charm to floor-to-ceiling glass &mdash; we carry hundreds of combinations across four trusted brands. Browse by style, tell us what catches your eye, and we&apos;ll handle the rest.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {["Carriage House", "Raised Panel", "Contemporary", "Full-View Glass"].map((label, i) => {
              const ids = ["carriage", "raised-panel", "contemporary", "full-view"];
              return (
                <a
                  key={label}
                  href={`#${ids[i]}`}
                  className="font-heading text-xs uppercase tracking-widest border border-gold/40 text-gold px-5 py-2.5 hover:bg-gold hover:text-obsidian transition-all duration-200"
                >
                  {label}
                </a>
              );
            })}
          </div>
        </FadeUp>
      </section>

      {/* Style Sections */}
      {styles.map((style, idx) => (
        <div key={style.id}>
          <section id={style.id} className="bg-obsidian py-24 px-4">
            <div className="max-w-7xl mx-auto">
              <FadeUp>
                <div className={`flex flex-col ${style.flip ? "lg:flex-row-reverse" : "lg:flex-row"} gap-10 items-start mb-10`}>
                  {/* Hero Image */}
                  <div className="w-full lg:w-3/5 aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={style.gallery[0].src}
                      alt={style.gallery[0].alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      priority={idx === 0}
                      unoptimized={style.gallery[0].src.startsWith("http")}
                    />
                    <span className="absolute bottom-0 left-0 bg-obsidian/70 text-warm-white/70 font-heading text-xs uppercase tracking-widest px-4 py-2">
                      {style.gallery[0].caption}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="w-full lg:w-2/5 pt-2">
                    <p className="font-heading text-xs uppercase tracking-[0.25em] text-gold mb-3">
                      {style.eyebrow}
                    </p>
                    <h2 className="font-display text-4xl sm:text-5xl font-light text-warm-white mb-3">
                      {style.name}
                    </h2>
                    <p className="font-body text-warm-white/40 italic mb-5">
                      &ldquo;{style.tagline}&rdquo;
                    </p>
                    <p className="font-body text-warm-white/60 leading-relaxed mb-7 text-sm">
                      {style.desc}
                    </p>

                    <p className="font-heading text-xs uppercase tracking-widest text-warm-white/40 mb-3">
                      Available From
                    </p>
                    <div className="flex flex-wrap gap-2 mb-7">
                      {style.brands.map((b) => (
                        <span key={b} className="font-heading text-xs uppercase tracking-widest border border-gold/30 text-gold/80 px-3 py-1">
                          {b}
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-warm-white/10 pt-5">
                      <p className="font-heading text-xs uppercase tracking-widest text-warm-white/40 mb-3">
                        What You Can Customize
                      </p>
                      <ul className="space-y-1.5">
                        {style.options.map((opt) => (
                          <li key={opt} className="font-body text-warm-white/50 text-sm flex gap-2">
                            <span className="text-gold mt-0.5">—</span>
                            <span>{opt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeUp>

              {/* Gallery row */}
              <StaggerChildren className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {style.gallery.map((img) => (
                  <StaggerItem key={img.src}>
                    <div className="aspect-[4/3] relative overflow-hidden group">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 33vw"
                        unoptimized={img.src.startsWith("http")}
                      />
                      <span className="absolute bottom-0 left-0 right-0 bg-obsidian/60 text-warm-white/70 font-heading text-xs uppercase tracking-widest px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {img.caption}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </div>
          </section>

          {idx < styles.length - 1 && (
            <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
          )}
        </div>
      ))}

      {/* Brand Partners */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <section id="partners" className="bg-charcoal py-24 px-4">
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

      {/* CTA */}
      <section className="bg-obsidian py-24 px-4 text-center border-t border-warm-white/10">
        <FadeUp>
          <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Ready to Move Forward?
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-warm-white mb-4">
            Tell us what caught your eye.
          </h2>
          <p className="font-body text-warm-white/50 max-w-xl mx-auto leading-relaxed mb-10">
            We&apos;ll put together a quote with two or three options at different price points &mdash; so you can choose what&apos;s right for your home and budget.
          </p>
          <Link
            href="/contact"
            className="inline-block font-heading text-sm uppercase tracking-wider bg-gold text-obsidian px-10 py-4 hover:bg-gold/90 transition-colors duration-200"
          >
            Get My Free Quote →
          </Link>
        </FadeUp>
      </section>

      <div className="h-16 md:h-0" />
    </>
  );
}
