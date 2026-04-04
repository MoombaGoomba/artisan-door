"use client";

import {
  Breadcrumb,
  PageHero,
  BrandStats,
  CollectionGrid,
  PricingGrid,
  ServiceAreaBlock,
  FAQSection,
  BottomCTA,
  RelatedPages,
} from "@/components/seo";

interface BrandDataProps {
  brandData: {
    slug: string;
    name: string;
    title: string;
    metaDescription: string;
    eyebrow: string;
    heroSubtitle: string;
    stats: { value: string; label: string }[];
    overview: { heading: string; paragraphs: string[] };
    collections: {
      tier: string;
      name: string;
      description: string;
      specs: { label: string; value: string }[];
      price: string;
    }[];
    pricing: {
      tier: string;
      name: string;
      range: string;
      featured?: boolean;
      includes: string[];
    }[];
    serviceAreaHeading: string;
    serviceAreaDescription: string;
    faqs: { question: string; answer: string }[];
    faqSchemaJson: object;
    localBusinessSchemaJson: object;
    relatedPages: { label: string; title: string; href: string }[];
    ctaHeading: string;
    ctaSubtitle: string;
  };
}

export default function BrandPageContent({ brandData }: BrandDataProps) {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Garage Doors", href: "/doors" },
          { label: "Brands", href: "/doors/brands" },
          { label: brandData.name },
        ]}
      />

      <PageHero
        eyebrow={brandData.eyebrow}
        title={`${brandData.name} Garage Doors`}
        subtitle={brandData.heroSubtitle}
      />

      <BrandStats stats={brandData.stats} />

      {/* About the Brand */}
      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          About the Brand
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-2">
          {brandData.overview.heading}
        </h2>
        {brandData.overview.paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-[15px] text-gray-500 leading-relaxed max-w-[640px] mb-4"
          >
            {p}
          </p>
        ))}
      </section>

      <CollectionGrid
        collections={brandData.collections}
        brandName={brandData.name}
      />

      <PricingGrid tiers={brandData.pricing} brandName={brandData.name} />

      <ServiceAreaBlock
        heading={brandData.serviceAreaHeading}
        description={brandData.serviceAreaDescription}
      />

      <FAQSection
        faqs={brandData.faqs}
        heading={`Common questions about ${brandData.name} garage doors`}
      />

      <BottomCTA
        heading={brandData.ctaHeading}
        subtitle={brandData.ctaSubtitle}
      />

      <RelatedPages pages={brandData.relatedPages} />

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(brandData.faqSchemaJson),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(brandData.localBusinessSchemaJson),
        }}
      />
    </>
  );
}
