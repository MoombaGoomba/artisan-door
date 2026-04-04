"use client";

import Link from "next/link";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-obsidian/95 backdrop-blur-sm border-t border-gold/20">
      <div className="flex items-center justify-between px-4 py-3">
        <a
          href="tel:5132024719"
          className="flex items-center gap-2 text-warm-white font-heading text-sm"
        >
          <svg
            className="w-4 h-4 text-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          (513) 202-4719
        </a>
        <Link
          href="/contact"
          className="font-heading text-xs uppercase tracking-wider bg-gold text-obsidian px-5 py-2.5 hover:bg-gold/90 transition-colors"
        >
          Free Quote
        </Link>
      </div>
    </div>
  );
}
