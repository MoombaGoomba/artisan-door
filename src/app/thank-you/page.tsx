import type { Metadata } from "next";
import Link from "next/link";
import { GoldCheckmark } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Thank You | Artisan Door Co.",
  description: "Your quote request has been received. We'll call you within the hour.",
};

export default function ThankYouPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-obsidian">
      <div className="max-w-lg mx-auto px-4 text-center">
        <GoldCheckmark className="w-20 h-20 mx-auto mb-8" />

        <h1 className="font-display text-4xl sm:text-5xl font-light text-warm-white">
          You&apos;re on the list.
        </h1>

        <p className="mt-4 text-warm-white/60 font-body text-lg">
          Jake will call you within the hour. If it&apos;s after hours, first
          thing tomorrow morning.
        </p>

        <div className="mt-12 space-y-4">
          <p className="font-heading text-xs uppercase tracking-wider text-warm-white/40">
            In the meantime:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="font-heading text-sm uppercase tracking-wider text-gold hover:text-gold/80 transition-colors"
            >
              Leave a Google Review &rarr;
            </a>
            <Link
              href="/services"
              className="font-heading text-sm uppercase tracking-wider text-warm-white/60 hover:text-warm-white transition-colors"
            >
              Browse Our Services &rarr;
            </Link>
          </div>
        </div>

        <p className="mt-12 text-warm-white/30 font-body text-xs">
          Average response time: under 30 minutes during business hours.
        </p>
      </div>
    </section>
  );
}
