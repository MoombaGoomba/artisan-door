import Link from "next/link";

export interface RelatedPage {
  label: string;
  title: string;
  href: string;
}

export function RelatedPages({ pages }: { pages: RelatedPage[] }) {
  return (
    <section className="px-8 sm:px-14 py-16">
      <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
        Explore More
      </p>
      <h2 className="font-display text-[34px] font-normal text-obsidian leading-[1.1] mb-6">
        Related pages you might find helpful.
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="block p-5 border border-border hover:border-gold transition-colors"
          >
            <div className="font-heading text-[10px] uppercase tracking-[0.1em] text-gold mb-1">
              {page.label}
            </div>
            <div className="font-display text-[17px] text-obsidian">
              {page.title} &rarr;
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
