"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/AnimatedSection";

const filters = ["All", "Residential", "Commercial", "Before & After"] as const;

const placeholderProjects = [
  { id: 1, type: "Residential", location: "Mason" },
  { id: 2, type: "Residential", location: "Montgomery" },
  { id: 3, type: "Commercial", location: "Lebanon" },
  { id: 4, type: "Before & After", location: "Indian Hill" },
  { id: 5, type: "Residential", location: "Loveland" },
  { id: 6, type: "Commercial", location: "West Chester" },
  { id: 7, type: "Residential", location: "Hyde Park" },
  { id: 8, type: "Before & After", location: "Morrow" },
  { id: 9, type: "Residential", location: "Mason" },
];

export function GalleryContent() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered =
    active === "All"
      ? placeholderProjects
      : placeholderProjects.filter((p) => p.type === active);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 bg-obsidian">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
              Our Work
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-light text-warm-white">
              Gallery
            </h1>
            <p className="mt-6 text-warm-white/50 font-body text-lg max-w-2xl mx-auto">
              Every door we install gets photographed. These are our
              customers&apos; homes.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pb-8 bg-obsidian">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className={`font-heading text-xs uppercase tracking-wider px-5 py-2.5 transition-colors duration-200 ${
                  active === filter
                    ? "bg-gold text-obsidian"
                    : "bg-charcoal text-warm-white/60 hover:text-gold"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-obsidian">
        <div className="max-w-6xl mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="group relative aspect-[4/3] bg-charcoal overflow-hidden cursor-pointer"
                >
                  {/* Placeholder tile */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-light text-warm-white/10">
                      Artisan
                    </span>
                    <span className="font-display text-lg font-light text-warm-white/5">
                      Door Co.
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-obsidian/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                    <p className="font-heading text-sm uppercase tracking-wider text-gold">
                      {project.type}
                    </p>
                    <p className="font-body text-warm-white/50 text-sm mt-1">
                      {project.location}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <div className="h-16 md:h-0" />
    </>
  );
}
