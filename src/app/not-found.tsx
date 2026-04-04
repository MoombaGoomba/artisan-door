import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-obsidian">
      <div className="max-w-lg mx-auto px-4 text-center">
        <p className="font-heading text-7xl font-bold text-gold">404</p>
        <h1 className="mt-4 font-display text-3xl font-light text-warm-white">
          Page not found.
        </h1>
        <p className="mt-4 text-warm-white/50 font-body">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="font-heading text-sm uppercase tracking-wider bg-gold text-obsidian px-8 py-3.5 hover:bg-gold/90 transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="font-heading text-sm uppercase tracking-wider border border-warm-white/30 text-warm-white px-8 py-3.5 hover:border-gold hover:text-gold transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
