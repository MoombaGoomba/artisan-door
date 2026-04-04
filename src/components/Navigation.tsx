"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/doors/brands", label: "Brands" },
  { href: "/doors/styles", label: "Door Styles" },
  { href: "/openers", label: "Openers" },
  { href: "/care-plan", label: "Care Plan" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-border h-[60px] px-6 sm:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-display text-xl font-medium text-obsidian tracking-wide">
          Artisan<span className="text-gold">Door</span> Co.
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.09em] text-gray-500 hover:text-obsidian transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:5132024719"
            className="text-sm font-medium text-obsidian ml-2"
          >
            (513) 202-4719
          </a>
          <Link
            href="/contact"
            className="bg-gold text-white text-[11px] uppercase tracking-[0.08em] px-5 py-2.5 hover:bg-[#9e7d47] transition-colors"
          >
            Free Quote
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-6 h-0.5 bg-obsidian transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-1" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-obsidian transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-1" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-3xl font-light text-obsidian hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center gap-4 mt-4"
            >
              <a
                href="tel:5132024719"
                className="text-lg font-medium text-obsidian"
              >
                (513) 202-4719
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="bg-gold text-white text-sm uppercase tracking-wider px-8 py-3 hover:bg-[#9e7d47] transition-colors"
              >
                Free Quote
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
