import { Metadata } from "next";
import Link from "next/link";
import { serviceAreas } from "@/data/service-areas";
import { PageHero } from "@/components/seo/PageHero";
import { BottomCTA } from "@/components/seo/BottomCTA";

export const metadata: Metadata = {
  title: "Service Areas | Garage Door Installation & Repair | Artisan Door Co.",
  description:
    "Artisan Door Co. provides professional garage door installation and repair throughout Greater Cincinnati. See all the communities we serve from our Morrow, OH base.",
};

const areas = Object.values(serviceAreas);

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Where We Work"
        title="Garage Door Service Throughout Greater Cincinnati"
        subtitle="From our Morrow, OH base, Artisan Door Co. serves communities across Warren, Hamilton, Butler, and Clermont counties. Find your city below."
      />

      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          Our Service Areas
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-6">
          Communities we proudly serve.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {areas.map((area) => (
            <Link
              key={area.slug}
              href={`/service-area/${area.slug}`}
              className="block border border-border hover:border-gold transition-colors p-6"
            >
              <p className="font-heading text-[10px] uppercase tracking-[0.1em] text-gold mb-1">
                {area.state}
              </p>
              <h3 className="font-display text-[20px] text-obsidian mb-1.5">
                {area.name} &rarr;
              </h3>
              <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2">
                {area.metaDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <BottomCTA
        heading="Don&apos;t see your city?<br>We probably still serve you."
        subtitle="Call us or request a quote — if you are in the Greater Cincinnati area, we can likely help."
      />
    </>
  );
}
