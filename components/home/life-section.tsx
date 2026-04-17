"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Camera } from "lucide-react";

export function LifeSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
      <div className="doc-line mb-16">
        <span>Life beyond work</span>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="mb-6 leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.02em",
            }}
          >
            I do not want this site to only remember deliverables.
          </h2>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed mb-8 max-w-md">
            I want it to remember places, moods, obsessions, routes, and the versions of me
            that existed in between launches.
          </p>
          <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed mb-10 max-w-sm">
            Travel sharpens how I observe systems, people, and patterns. Photography changes
            what I notice. Both change how I work.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href="/trips"
              className="group inline-flex items-center gap-3 text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
            >
              <div className="w-8 h-8 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] transition-colors">
                <MapPin size={14} />
              </div>
              Trips archive
              <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100" />
            </Link>
            <Link
              href="/photos"
              className="group inline-flex items-center gap-3 text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
            >
              <div className="w-8 h-8 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] transition-colors">
                <Camera size={14} />
              </div>
              Photo archive
              <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100" />
            </Link>
          </div>
        </motion.div>

        {/* Right — documentary image placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          {/* Featured trip card */}
          <div
            className="relative aspect-[4/5] rounded-sm overflow-hidden bg-[var(--color-graphite)]"
          >
            {/* Placeholder image — atmospheric gradient */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg,
                  #1a2a3a 0%,
                  #2f3d4e 30%,
                  #1e2d3d 60%,
                  #0f1720 100%)`,
              }}
            />
            {/* Grid overlay — contact sheet feel */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(255,255,255,0.3) 80px, rgba(255,255,255,0.3) 81px),
                  repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(255,255,255,0.3) 80px, rgba(255,255,255,0.3) 81px)`,
              }}
            />

            {/* Caption overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6" style={{
              background: "linear-gradient(to top, rgba(15,23,32,0.9) 0%, transparent 100%)"
            }}>
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={12} className="text-[var(--color-chalk)]/70" />
                <span className="text-[10px] tracking-widest uppercase text-[var(--color-chalk)]/70">
                  Tokyo, Japan · Feb 2026
                </span>
              </div>
              <p
                className="text-[var(--color-paper)] leading-snug"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.1rem",
                  fontWeight: 400,
                }}
              >
                Tokyo in side streets and convenience store light
              </p>
            </div>

            {/* Image slot label */}
            <div className="absolute top-4 right-4 text-[10px] font-mono text-[var(--color-chalk)]/30 tracking-widest">
              [PHOTO SLOT — hero_trip_01.jpg]
            </div>
          </div>

          {/* Small contact sheet thumbnails */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="aspect-square rounded-sm bg-[var(--color-graphite)]/60 relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `hsl(${200 + n * 20}, 20%, ${30 + n * 5}%)`,
                  }}
                />
                <div className="absolute bottom-1 right-1 text-[8px] font-mono text-white/20">
                  {String(n).padStart(2, "0")}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
