import Link from "next/link";

interface BottomCTAProps {
  eyebrow?: string;
  heading: string;
  subtitle: string;
}

export function BottomCTA({
  eyebrow = "Ready to Move Forward?",
  heading,
  subtitle,
}: BottomCTAProps) {
  return (
    <section className="bg-obsidian px-8 sm:px-14 py-14">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
        <div>
          <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
            {eyebrow}
          </p>
          <h2
            className="font-display text-[40px] font-normal text-white leading-[1.1]"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="text-sm text-white/40 mt-2">{subtitle}</p>
        </div>
        <div className="flex flex-col gap-2.5 md:items-end">
          <Link
            href="/contact"
            className="bg-gold text-white text-[13px] uppercase tracking-[0.08em] px-9 py-4 hover:bg-[#9e7d47] transition-colors whitespace-nowrap text-center"
          >
            Get My Free Quote &rarr;
          </Link>
          <div className="text-sm text-white/40 text-center md:text-right">
            (513) 202-4719
          </div>
          <div className="text-[11px] text-white/25 text-center md:text-right">
            Mon&ndash;Sat 7AM&ndash;7PM &middot; Emergency 24/7
          </div>
        </div>
      </div>
    </section>
  );
}
