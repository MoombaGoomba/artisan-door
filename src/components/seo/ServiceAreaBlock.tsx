const defaultAreas = [
  "Mason, OH",
  "Montgomery, OH",
  "Indian Hill, OH",
  "Blue Ash, OH",
  "West Chester, OH",
  "Loveland, OH",
  "Maineville, OH",
  "Springboro, OH",
  "Lebanon, OH",
  "Milford, OH",
  "Hyde Park, OH",
  "+ Surrounding Areas",
];

interface ServiceAreaBlockProps {
  heading: string;
  description: string;
  areas?: string[];
}

export function ServiceAreaBlock({
  heading,
  description,
  areas = defaultAreas,
}: ServiceAreaBlockProps) {
  return (
    <section className="bg-obsidian px-8 sm:px-14 py-16">
      <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-gold mb-2.5">
        Where We Install
      </p>
      <h2 className="font-display text-[34px] font-normal text-white leading-[1.1] mb-2">
        {heading}
      </h2>
      <p className="text-[15px] text-white/50 leading-relaxed max-w-[620px] mb-7">
        {description}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {areas.map((area) => (
          <div
            key={area}
            className="bg-white border border-border px-4 py-2.5 text-[13px] text-gray-600 text-center"
          >
            {area}
          </div>
        ))}
      </div>
    </section>
  );
}
