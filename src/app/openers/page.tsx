import type { Metadata } from "next";
import Link from "next/link";
import { openerBrands, openerTypes } from "@/data/openers";
import { PageHero } from "@/components/seo/PageHero";
import { BottomCTA } from "@/components/seo/BottomCTA";

export const metadata: Metadata = {
  title: "Garage Door Openers | Artisan Door Co. — Cincinnati OH",
  description:
    "Browse garage door opener brands and types. LiftMaster, Chamberlain, Genie — belt-drive, chain-drive, and smart openers installed by Artisan Door Co. in Cincinnati & Mason, OH.",
};

const brands = Object.values(openerBrands);
const types = Object.values(openerTypes);

export default function OpenersPage() {
  return (
    <>
      <PageHero
        eyebrow="Openers"
        title="Garage Door Openers"
        subtitle="From whisper-quiet belt drives to budget-friendly chain drives and WiFi-connected smart openers — we install and service all major brands across Greater Cincinnati."
      />

      {/* Opener Brands */}
      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          Opener Brands
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-6">
          Brands we install and service.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={`/openers/brands/${brand.slug}`}
              className="block border border-border hover:border-gold transition-colors p-6"
            >
              <p className="font-heading text-[10px] uppercase tracking-[0.12em] text-gold mb-1">
                {brand.eyebrow}
              </p>
              <h3 className="font-display text-[22px] text-obsidian mb-2">
                {brand.name}
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed line-clamp-2">
                {brand.heroSubtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Opener Types */}
      <section className="bg-warm-off-white px-8 sm:px-14 py-16 border-t border-border">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          Opener Types
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-6">
          Choose by drive type.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {types.map((type) => (
            <Link
              key={type.slug}
              href={`/openers/${type.slug}`}
              className="block border border-border bg-white hover:border-gold transition-colors p-6"
            >
              <p className="font-heading text-[10px] uppercase tracking-[0.12em] text-gold mb-1">
                {type.eyebrow}
              </p>
              <h3 className="font-display text-[22px] text-obsidian mb-2">
                {type.name}
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed line-clamp-2">
                {type.heroSubtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <BottomCTA
        heading="Need Help Choosing an Opener?"
        subtitle="We will recommend the right brand and drive type for your garage, budget, and noise tolerance."
      />
    </>
  );
}
