"use client";

import { ServiceAreaData } from "@/data/service-areas";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { PageHero } from "@/components/seo/PageHero";
import { ServiceAreaBlock } from "@/components/seo/ServiceAreaBlock";
import { FAQSection } from "@/components/seo/FAQSection";
import { BottomCTA } from "@/components/seo/BottomCTA";
import { RelatedPages } from "@/components/seo/RelatedPages";

interface ServiceAreaContentProps {
  area: ServiceAreaData;
}

export default function ServiceAreaContent({ area }: ServiceAreaContentProps) {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-area" },
          { label: `${area.name}, ${area.state}` },
        ]}
      />

      <PageHero
        eyebrow="Service Area"
        title={`Garage Doors in ${area.name}, ${area.state}`}
        subtitle={area.heroSubtitle}
      />

      {/* Overview */}
      <section className="px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          About {area.name}
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-2">
          {area.overview.heading}
        </h2>
        {area.overview.paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-[15px] text-gray-500 leading-relaxed max-w-[640px] mb-4"
            dangerouslySetInnerHTML={{ __html: p }}
          />
        ))}
      </section>

      <ServiceAreaBlock
        heading={`Artisan Door Co. serves ${area.name} and surrounding communities`}
        description={`We provide garage door repair, installation, and opener service throughout ${area.name}, ${area.state} and the Greater Cincinnati area. Our Morrow, OH base puts us within easy reach of your neighborhood.`}
      />

      <FAQSection
        heading={`${area.name} Garage Door FAQs`}
        faqs={area.faqs}
      />

      <BottomCTA
        heading={`Free quote in ${area.name}.<br>Same day. No pressure.`}
        subtitle={`Professional garage door service in ${area.name}, ${area.state} — from our family to yours.`}
      />

      <RelatedPages pages={area.relatedPages} />
    </>
  );
}
