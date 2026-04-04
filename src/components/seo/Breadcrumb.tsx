import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      className="bg-warm-off-white px-8 sm:px-14 py-2.5 border-b border-border"
      aria-label="Breadcrumb"
    >
      <ol className="flex flex-wrap gap-1.5 list-none">
        {items.map((item, i) => (
          <li key={i} className="text-xs text-gray-400 flex items-center gap-1.5">
            {i > 0 && <span className="text-gray-300">&rsaquo;</span>}
            {item.href ? (
              <Link href={item.href} className="text-gray-400 hover:text-gold transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-obsidian font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
