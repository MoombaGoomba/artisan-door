import { Metadata } from "next";
import Link from "next/link";
import { brands } from "@/data/brands";
import { PageHero, Breadcrumb, BottomCTA } from "@/components/seo";
import { BrandPartners } from "@/components/BrandPartners";

export const metadata: Metadata = {
  title: "Garage Door Brands | Artisan Door Co. \u2014 Cincinnati OH",
  description:
    "Compare top garage door brands we install in Cincinnati: Clopay, Amarr, C.H.I., and Invicta. Authorized dealer with expert installation.",
};

const brandList = Object.values(brands);

export default function BrandsPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Brands" },
        ]}
      />

      <PageHero
        eyebrow="Authorized Dealer"
        title="Garage Door Brands We Install"
        subtitle="We carry the top residential and commercial garage door brands in the industry. Every brand is backed by our expert installation and local warranty support in the Cincinnati area."
      />

      <section className="bg-warm-off-white px-8 sm:px-14 py-16">
        <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
          Our Partners
        </p>
        <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-8">
          Brands we trust and recommend.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brandList.map((brand) => (
            <Link
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="block bg-white border border-border p-7 hover:border-gold transition-colors group"
            >
              <div className="font-heading text-[10px] uppercase tracking-[0.14em] text-gold mb-2">
                {brand.eyebrow}
              </div>
              <h3 className="font-display text-[22px] text-obsidian leading-tight mb-2 group-hover:text-gold transition-colors">
                {brand.name} Garage Doors
              </h3>
              <p className="text-[13px] text-gray-500 leading-relaxed mb-4">
                {brand.metaDescription}
              </p>
              <span className="text-xs text-gold uppercase tracking-[0.08em]">
                View {brand.name} Doors &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      <BrandPartners />

      <BottomCTA
        heading="Not sure which brand is right for&nbsp;you?"
        subtitle="Our team will help you compare options, pricing, and warranty coverage -- all at no cost."
      />
    </>
  );
}
