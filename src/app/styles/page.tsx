import { Metadata } from "next";
import Link from "next/link";
import { styles } from "@/data/styles";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { PageHero } from "@/components/seo/PageHero";
import { BottomCTA } from "@/components/seo/BottomCTA";
import { StyleShowcase } from "@/components/StyleShowcase";

export const metadata: Metadata = {
  title: "Garage Door Styles | Artisan Door Co. — Cincinnati OH",
  description:
    "Explore garage door styles installed by Artisan Door Co. in Cincinnati, Mason, and surrounding Ohio communities. Carriage house, traditional, contemporary, modern aluminum, and flush panel options.",
};

const styleEntries = Object.values(styles);

export default function StylesHubPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Door Styles" },
        ]}
      />

      <PageHero
        eyebrow="Find Your Look"
        title="Garage Door Styles"
        subtitle="From timeless carriage house charm to sleek modern aluminum, we install every major garage door style across Greater Cincinnati. Browse the options below to find the right fit for your home."
      />

      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          All Styles
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-6">
          Choose a style to learn more.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {styleEntries.map((style) => (
            <Link
              key={style.slug}
              href={`/styles/${style.slug}`}
              className="block border border-border hover:border-gold transition-colors p-6"
            >
              <p className="font-heading text-[10px] uppercase tracking-[0.1em] text-gold mb-1.5">
                {style.eyebrow}
              </p>
              <h3 className="font-display text-[22px] font-normal text-obsidian leading-snug mb-2">
                {style.name} Garage Doors
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed line-clamp-3">
                {style.heroSubtitle}
              </p>
              <span className="inline-block mt-3 text-xs uppercase tracking-[0.08em] text-gold">
                Learn More &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      <StyleShowcase />

      <BottomCTA
        heading="Not Sure Which Style Is Right?"
        subtitle="Schedule a free consultation and we will help you choose the perfect garage door style for your home."
      />
    </>
  );
}
