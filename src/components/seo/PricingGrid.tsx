import Link from "next/link";

export interface PricingTier {
  tier: string;
  name: string;
  range: string;
  featured?: boolean;
  includes: string[];
}

export function PricingGrid({
  tiers,
  brandName,
}: {
  tiers: PricingTier[];
  brandName: string;
}) {
  return (
    <section className="px-8 sm:px-14 py-16">
      <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
        Pricing
      </p>
      <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-2">
        How much does a {brandName} garage door cost installed in Cincinnati?
      </h2>
      <p className="text-[15px] text-gray-500 leading-relaxed max-w-[640px] mb-9">
        We present three tiers on every quote — Good, Better, Best — so you have real options, not a single take-it-or-leave-it price. All prices below include door, hardware, and professional installation. No mobilization fees.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {tiers.map((tier) => (
          <div
            key={tier.tier}
            className={`p-6 ${
              tier.featured
                ? "border-2 border-gold"
                : "border border-border"
            } bg-white`}
          >
            {tier.featured && (
              <span className="bg-gold text-white text-[9px] uppercase tracking-[0.12em] px-2 py-1 inline-block mb-1.5">
                Most Popular
              </span>
            )}
            <div className="font-heading text-[11px] uppercase tracking-[0.14em] text-gray-400 mb-1.5">
              {tier.tier}
            </div>
            <div className="font-display text-xl text-obsidian mb-2.5">
              {tier.name}
            </div>
            <div className="font-heading text-[26px] font-semibold text-obsidian tracking-tight mb-2.5">
              {tier.range}
            </div>
            <ul>
              {tier.includes.map((item) => (
                <li
                  key={item}
                  className="text-xs text-gray-500 py-1.5 border-b border-border last:border-b-0"
                >
                  <span className="text-gold font-bold mr-1">&#10003;</span> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4">
        Prices are estimates for a standard 16&times;7 single-car door in the Mason/Cincinnati area. Double-car, non-standard sizes, custom finishes, and opener addition will affect final pricing.{" "}
        <Link href="/contact" className="text-gold hover:text-gold/80 transition-colors">
          Request a free same-day quote
        </Link>{" "}
        for your specific opening.
      </p>
    </section>
  );
}
