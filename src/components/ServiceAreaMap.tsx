"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import "leaflet/dist/leaflet.css";

const cities = [
  "Mason",
  "Montgomery",
  "Lebanon",
  "Loveland",
  "West Chester",
  "Morrow",
  "Indian Hill",
  "Hyde Park",
  "Milford",
  "Anderson Twp",
  "Blue Ash",
  "Fairfield",
  "Monroe",
  "Waynesville",
  "Springboro",
];

export function ServiceAreaMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const mapInitialized = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || mapInitialized.current) return;
    if (!mapContainerRef.current) return;

    mapInitialized.current = true;

    import("leaflet").then((L) => {
      if (!mapContainerRef.current) return;

      const map = L.map(mapContainerRef.current, {
        center: [39.1031, -84.512],
        zoom: window.innerWidth < 768 ? 8 : 9,
        scrollWheelZoom: false,
        dragging: false,
        zoomControl: false,
        attributionControl: false,
        doubleClickZoom: false,
        touchZoom: false,
        boxZoom: false,
        keyboard: false,
      });

      L.tileLayer(
        "https://cartodb-basemaps-{s}.global.ssl.fastly.net/dark_all/{z}/{x}/{y}.png",
        {
          subdomains: "abcd",
          maxZoom: 19,
        }
      ).addTo(map);

      // Ensure all interaction is disabled
      map.touchZoom.disable();
      map.doubleClickZoom.disable();
      map.scrollWheelZoom.disable();
      map.boxZoom.disable();
      map.keyboard.disable();
      // Leaflet mobile tap handler — not in type defs
      const mapWithTap = map as unknown as { tap?: { disable: () => void } };
      if (mapWithTap.tap) mapWithTap.tap.disable();
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ minHeight: "600px" }}
    >
      {/* Map background — absolute positioned with explicit height */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0 z-0"
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, width: "100%", height: "100%" }}
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ backgroundColor: "rgba(0,0,0,0.65)" }}
      />
      {/* Extra mobile overlay */}
      <div
        className="absolute inset-0 z-[1] md:hidden"
        style={{ backgroundColor: "rgba(0,0,0,0.10)" }}
      />

      {/* Gold radial glow centered on Morrow */}
      <motion.div
        className="absolute inset-0 z-[2] pointer-events-none"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <div
          className="absolute w-full h-full"
          style={{
            background:
              "radial-gradient(ellipse 300px 300px at 55% 35%, rgba(184,150,90,0.12), transparent 70%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-[3] max-w-3xl mx-auto px-4 py-24 text-center flex flex-col items-center justify-center"
        style={{ minHeight: "600px" }}
      >
        <motion.p
          className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Where We Work
        </motion.p>

        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-warm-white leading-snug"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Greater Cincinnati &amp;
          <br />
          Northern Ohio.
        </motion.h2>

        <motion.p
          className="mt-6 text-warm-white/60 font-body text-base sm:text-lg leading-relaxed max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We serve homeowners, builders, and property owners across Warren,
          Hamilton, and Clermont County — with no trip charges on standard
          residential jobs.
        </motion.p>

        {/* City badges */}
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-3"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.04,
                delayChildren: 0.4,
              },
            },
          }}
        >
          {cities.map((city) => (
            <motion.span
              key={city}
              className="font-heading text-[13px] font-bold uppercase tracking-[0.2em] px-4 py-1.5"
              style={{
                border: "1px solid rgba(184,150,90,0.4)",
                background: "rgba(184,150,90,0.06)",
                color: "rgba(250,250,246,0.7)",
                borderRadius: "2px",
              }}
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
            >
              {city}
            </motion.span>
          ))}
        </motion.div>

        {/* Italic note */}
        <motion.p
          className="mt-8 font-display italic text-warm-white/40 text-base"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1 }}
        >
          Don&apos;t see your city? Call us — we&apos;ll make it work.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="tel:5132024719"
          className="mt-10 inline-block font-heading text-sm uppercase tracking-wider bg-gold text-obsidian px-10 py-4 hover:bg-gold/90 transition-colors"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          Check Availability — (513) 202-4719
        </motion.a>
      </div>
    </section>
  );
}
