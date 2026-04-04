"use client";

import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { PageHero } from "@/components/seo/PageHero";
import { BrandStats } from "@/components/seo/BrandStats";
import { ServiceAreaBlock } from "@/components/seo/ServiceAreaBlock";
import { FAQSection } from "@/components/seo/FAQSection";
import { BottomCTA } from "@/components/seo/BottomCTA";
import { RelatedPages } from "@/components/seo/RelatedPages";
import type { MaterialData } from "@/data/materials";

export function MaterialPageContent({ material }: { material: MaterialData }) {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Garage Doors", href: "/doors" },
          { label: "Materials", href: "/doors/materials" },
          { label: material.name },
        ]}
      />

      <PageHero
        eyebrow={material.eyebrow}
        title={`${material.name} Garage Doors`}
        subtitle={material.heroSubtitle}
      />

      <BrandStats stats={material.stats} />

      {/* Overview */}
      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          About This Material
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-2">
          {material.overview.heading}
        </h2>
        {material.overview.paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-[15px] text-gray-500 leading-relaxed max-w-[640px] mb-4"
          >
            {p}
          </p>
        ))}
      </section>

      <ServiceAreaBlock
        heading={`${material.name} Garage Doors in Cincinnati`}
        description={`Artisan Door Co. installs ${material.name.toLowerCase()} garage doors across the greater Cincinnati and Mason area. We serve all of the communities listed below.`}
      />

      <FAQSection
        heading={`${material.name} Garage Door FAQs`}
        faqs={material.faqs}
      />

      <BottomCTA
        heading={material.ctaHeading}
        subtitle={material.ctaSubtitle}
      />

      <RelatedPages pages={material.relatedPages} />
    </>
  );
}
