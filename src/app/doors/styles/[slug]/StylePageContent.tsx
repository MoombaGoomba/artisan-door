"use client";

import { StyleData } from "@/data/styles";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { PageHero } from "@/components/seo/PageHero";
import { BrandStats } from "@/components/seo/BrandStats";
import { ServiceAreaBlock } from "@/components/seo/ServiceAreaBlock";
import { FAQSection } from "@/components/seo/FAQSection";
import { BottomCTA } from "@/components/seo/BottomCTA";
import { RelatedPages } from "@/components/seo/RelatedPages";

export default function StylePageContent({ style }: { style: StyleData }) {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Garage Doors", href: "/doors" },
          { label: "Door Styles", href: "/doors/styles" },
          { label: style.name },
        ]}
      />

      <PageHero
        eyebrow={style.eyebrow}
        title={`${style.name} Garage Doors`}
        subtitle={style.heroSubtitle}
      />

      <BrandStats stats={style.stats} />

      {/* Overview */}
      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          About This Style
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-2">
          {style.overview.heading}
        </h2>
        {style.overview.paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-[15px] text-gray-500 leading-relaxed max-w-[640px] mb-4"
          >
            {p}
          </p>
        ))}
      </section>

      <ServiceAreaBlock
        heading={`${style.name} Garage Door Installation in Cincinnati`}
        description={`We install ${style.name.toLowerCase()} garage doors throughout Greater Cincinnati, including Mason, Indian Hill, West Chester, and surrounding communities. Every installation includes professional measurement, balancing, and our workmanship guarantee.`}
      />

      <FAQSection
        heading={`${style.name} Garage Door Questions`}
        faqs={style.faqs}
      />

      <BottomCTA
        heading={style.ctaHeading}
        subtitle={style.ctaSubtitle}
      />

      <RelatedPages pages={style.relatedPages} />
    </>
  );
}
