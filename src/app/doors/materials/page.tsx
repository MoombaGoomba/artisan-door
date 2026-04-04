import type { Metadata } from "next";
import Link from "next/link";
import { materials } from "@/data/materials";
import { PageHero } from "@/components/seo/PageHero";
import { BottomCTA } from "@/components/seo/BottomCTA";

export const metadata: Metadata = {
  title: "Garage Door Materials | Artisan Door Co. \u2014 Cincinnati OH",
  description:
    "Compare steel, insulated steel, wood, composite, and aluminum & glass garage door materials. Expert installation in Mason, Cincinnati, and southwest Ohio.",
};

const materialList = Object.values(materials);

export default function MaterialsHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Materials"
        title="Garage Door Materials"
        subtitle="Every material has its strengths. Compare steel, wood, composite, and aluminum & glass options to find the right fit for your home and budget."
      />

      <section className="px-8 sm:px-14 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {materialList.map((m) => (
            <Link
              key={m.slug}
              href={`/doors/materials/${m.slug}`}
              className="block border border-border hover:border-gold transition-colors p-6"
            >
              <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-1.5">
                {m.eyebrow}
              </p>
              <h2 className="font-display text-[22px] font-normal text-obsidian leading-tight mb-2">
                {m.name} Garage Doors
              </h2>
              <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-3 mb-4">
                {m.heroSubtitle}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {m.stats.slice(0, 2).map((stat) => (
                  <div key={stat.label}>
                    <div className="font-heading text-sm font-semibold text-obsidian">
                      {stat.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.07em] text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              <span className="inline-block mt-4 text-xs text-gold uppercase tracking-[0.08em]">
                Learn More &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      <BottomCTA
        heading="Not Sure Which Material Is&nbsp;Right?"
        subtitle="Get a free consultation from Artisan Door Co. We help Mason and Cincinnati homeowners choose the perfect garage door material."
      />
    </>
  );
}
