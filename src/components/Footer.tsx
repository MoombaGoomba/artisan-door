import Link from "next/link";

const footerBrands = [
  { label: "Clopay Doors", href: "/brands/clopay" },
  { label: "Amarr Doors", href: "/brands/amarr" },
  { label: "CHI Doors", href: "/brands/chi" },
  { label: "Invicta Doors", href: "/brands/invicta" },
  { label: "LiftMaster Openers", href: "/openers/brands/liftmaster" },
  { label: "Genie Openers", href: "/openers/brands/genie" },
];

export function Footer() {
  return (
    <>
      <footer className="bg-white border-t border-border px-8 sm:px-14 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="font-display text-[17px] text-obsidian mb-2">
              Artisan<span className="text-gold">Door</span> Co.
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Where craftsmanship meets curb appeal.<br /><br />
              Morrow, Ohio 45152<br />
              Serving Mason, Montgomery, Indian Hill<br />
              &amp; the greater Cincinnati area.
            </p>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.12em] text-gray-400 mb-3">
              Garage Door Brands
            </h4>
            <ul className="space-y-2">
              {footerBrands.map((brand) => (
                <li key={brand.label}>
                  <Link
                    href={brand.href}
                    className="text-[13px] text-gray-500 hover:text-gold transition-colors"
                  >
                    {brand.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.12em] text-gray-400 mb-3">
              Contact
            </h4>
            <div className="text-[13px] text-gray-500 leading-relaxed">
              <p>
                <a
                  href="tel:5132024719"
                  className="text-obsidian text-[15px] font-semibold hover:text-gold transition-colors"
                >
                  (513) 202-4719
                </a>
              </p>
              <p className="mt-1">Mon&ndash;Sat 7AM&ndash;7PM</p>
              <p>Emergency calls answered 24/7</p>
              <p className="mt-3">Morrow, Ohio 45152</p>
            </div>
            <a
              href="#"
              className="inline-block mt-3.5 text-[11px] text-gold tracking-[0.07em] hover:text-gold/80 transition-colors"
            >
              Leave us a Google Review &rarr;
            </a>
          </div>
        </div>
      </footer>

      <div className="bg-white border-t border-border px-8 sm:px-14 py-3 flex flex-col sm:flex-row justify-between items-center gap-2">
        <span className="text-[11px] text-gray-300">
          &copy; 2025 Artisan Door Co. All rights reserved.
        </span>
        <span className="text-[11px] text-gray-300">
          (513) 202-4719 &nbsp;&middot;&nbsp; Free Quote
        </span>
      </div>
    </>
  );
}
