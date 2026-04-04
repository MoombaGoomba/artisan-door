"use client";

import type { OpenerBrandData } from "@/data/openers";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { PageHero } from "@/components/seo/PageHero";
import { BrandStats } from "@/components/seo/BrandStats";
import { ServiceAreaBlock } from "@/components/seo/ServiceAreaBlock";
import { FAQSection } from "@/components/seo/FAQSection";
import { BottomCTA } from "@/components/seo/BottomCTA";
import { RelatedPages } from "@/components/seo/RelatedPages";

export function OpenerBrandContent({ brand }: { brand: OpenerBrandData }) {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Openers", href: "/openers" },
          { label: "Brands", href: "/openers" },
          { label: brand.name },
        ]}
      />

      <PageHero
        eyebrow={brand.eyebrow}
        title={brand.name}
        subtitle={brand.heroSubtitle}
      />

      <BrandStats stats={brand.stats} />

      {/* Overview — About the Brand */}
      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          About the Brand
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-2">
          {brand.overview.heading}
        </h2>
        {brand.overview.paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-[15px] text-gray-500 leading-relaxed max-w-[640px] mb-4"
            dangerouslySetInnerHTML={{ __html: p }}
          />
        ))}
      </section>

      <ServiceAreaBlock
        heading={`${brand.name} Installation Areas`}
        description={`Artisan Door Co. installs and services ${brand.name} garage door openers across Greater Cincinnati and surrounding OH communities.`}
      />

      <FAQSection
        heading={`${brand.name} FAQs`}
        faqs={brand.faqs}
      />

      <BottomCTA
        heading={brand.ctaHeading}
        subtitle={brand.ctaSubtitle}
      />

      <RelatedPages pages={brand.relatedPages} />
    </>
  );
}
