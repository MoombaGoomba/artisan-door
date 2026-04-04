export interface BrandStat {
  value: string;
  label: string;
}

export function BrandStats({ stats }: { stats: BrandStat[] }) {
  return (
    <div className="bg-white grid grid-cols-2 sm:grid-cols-4 border-b border-border">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="py-4 px-5 text-center border-r border-border last:border-r-0"
        >
          <div className="font-heading text-xl font-semibold text-obsidian tracking-wide">
            {stat.value}
          </div>
          <div className="text-[10px] uppercase tracking-[0.07em] text-gray-400 mt-1">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
