import Link from "next/link";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  ctaText = "Get a Free Quote \u2192",
  ctaHref = "/contact",
}: PageHeroProps) {
  return (
    <section className="bg-obsidian px-8 sm:px-14 pt-16 pb-12">
      <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-gold mb-3">
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl sm:text-[52px] font-normal text-white leading-[1.05] mb-3.5">
        {title}
      </h1>
      <p className="text-[15px] text-white/50 leading-relaxed max-w-[560px] mb-7">
        {subtitle}
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href={ctaHref}
          className="bg-gold text-white text-xs uppercase tracking-[0.09em] px-7 py-3.5 hover:bg-[#9e7d47] transition-colors"
        >
          {ctaText}
        </Link>
        <a
          href="tel:5132024719"
          className="border border-white/25 text-white/75 text-xs px-6 py-3.5 hover:border-white/50 hover:text-white transition-colors"
        >
          (513) 202-4719
        </a>
      </div>
    </section>
  );
}
