"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";

const blocks = [
  {
    label: "Focused on",
    value: "Clarity, systems, and personal documentation. Making the work sharper, the writing more honest, the digital life less fragmented.",
    color: "var(--color-rust)",
  },
  {
    label: "Learning",
    value: "The structural mechanics of how products earn trust before they ask for conversion.",
    color: "var(--color-brass)",
  },
  {
    label: "Reading",
    value: "Thinking in Systems — Donella Meadows",
    color: "var(--color-moss)",
  },
  {
    label: "Location",
    value: "Based in India. Thinking about the next trip.",
    color: "var(--color-graphite)",
  },
];

export function NowPreview() {
  return (
    <section className="py-24 bg-[var(--color-ink)] text-[var(--color-paper)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Clock size={12} className="text-[var(--color-chalk)]/50" />
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[var(--color-chalk)]/50">
                Right now
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                fontWeight: 400,
                color: "var(--color-paper)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              The honest current state —<br />
              <em className="opacity-60" style={{ fontStyle: "italic" }}>
                not a feed. Not a highlight reel.
              </em>
            </h2>
          </div>
          <Link
            href="/now"
            className="hidden md:inline-flex items-center gap-2 text-sm text-[var(--color-chalk)]/60 hover:text-[var(--color-paper)] transition-colors"
          >
            Full now page <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Preview blocks */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-[var(--color-graphite)] rounded-sm overflow-hidden">
          {blocks.map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col gap-3 p-6 border-r border-b border-[var(--color-graphite)] last:border-r-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{ background: block.color }}
                />
                <span className="text-[10px] font-medium tracking-[0.15em] uppercase text-[var(--color-chalk)]/40">
                  {block.label}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-chalk)]/80">
                {block.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Timestamp */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-xs text-[var(--color-chalk)]/30 font-mono">
            Last updated: April 2026
          </p>
          <Link
            href="/now"
            className="text-sm text-[var(--color-chalk)]/50 hover:text-[var(--color-paper)] transition-colors inline-flex items-center gap-1.5 md:hidden"
          >
            Full now page <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
