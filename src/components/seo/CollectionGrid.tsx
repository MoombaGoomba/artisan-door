export interface Collection {
  tier: string;
  name: string;
  description: string;
  specs: { label: string; value: string }[];
  price: string;
}

export function CollectionGrid({
  collections,
  brandName,
}: {
  collections: Collection[];
  brandName: string;
}) {
  return (
    <section className="bg-warm-off-white px-8 sm:px-14 py-16">
      <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
        Collections We Carry
      </p>
      <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-2">
        {brandName} door collections available from Artisan Door Co.
      </h2>
      <p className="text-[15px] text-gray-500 leading-relaxed max-w-[640px] mb-9">
        We stock and special-order across the full {brandName} residential lineup. Every collection is available in multiple sizes, colors, and window insert configurations.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {collections.map((coll) => (
          <div
            key={coll.name}
            className="bg-warm-off-white border-t-2 border-gold p-7"
          >
            <div className="font-heading text-[10px] uppercase tracking-[0.14em] text-gold mb-2">
              {coll.tier}
            </div>
            <h3 className="font-display text-[21px] text-obsidian leading-tight mb-2">
              {coll.name}
            </h3>
            <p className="text-[13px] text-gray-500 leading-relaxed mb-3.5">
              {coll.description}
            </p>
            <ul>
              {coll.specs.map((spec) => (
                <li
                  key={spec.label}
                  className="text-xs text-gray-400 py-1.5 border-b border-border last:border-b-0 flex justify-between"
                >
                  {spec.label}
                  <span className="text-obsidian font-medium">{spec.value}</span>
                </li>
              ))}
            </ul>
            <span className="block text-xs text-gold tracking-wide mt-3.5">
              {coll.price}
            </span>
          </div>
        ))}

        {/* Special order card */}
        <div className="bg-white border-t-2 border-border p-7 flex flex-col justify-center items-center text-center min-h-[200px]">
          <div className="font-display text-lg text-obsidian mb-2">
            Don&apos;t see what you need?
          </div>
          <p className="text-[13px] text-gray-400 leading-relaxed mb-4">
            We can special-order any {brandName} configuration. Call us and we&apos;ll find the right door for your home and budget.
          </p>
          <a
            href="tel:5132024719"
            className="bg-gold text-white text-[11px] uppercase tracking-[0.08em] px-5 py-2.5 hover:bg-[#9e7d47] transition-colors"
          >
            Talk to Us &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
