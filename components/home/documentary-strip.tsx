"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const signals = [
  {
    label: "Currently building",
    value: "This site. A living documentary.",
    sub: "April 2026",
    href: "/now",
    accent: "var(--color-moss)",
  },
  {
    label: "Recent writing",
    value: "What makes a checkout feel trustworthy before it feels fast",
    sub: "Essay",
    href: "/writing",
    accent: "var(--color-brass)",
  },
  {
    label: "Case study",
    value: "Chargebee Checkout — positioning a checkout as a growth engine",
    sub: "Product Marketing",
    href: "/work/chargebee-checkout",
    accent: "var(--color-rust)",
  },
  {
    label: "Field log",
    value: "Tokyo in side streets and convenience store light",
    sub: "February 2026",
    href: "/trips",
    accent: "var(--color-brass)",
  },
  {
    label: "Latest frames",
    value: "Waiting becomes its own mood — station platform, blue hour",
    sub: "Photography",
    href: "/photos",
    accent: "var(--color-graphite)",
  },
];

export function DocumentaryStrip() {
  return (
    <section className="py-0 border-b border-[var(--color-chalk)] overflow-hidden">
      {/* Section label */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="doc-line">
          <span>Documentary feed</span>
        </div>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
        <div className="flex md:grid md:grid-cols-5 gap-0 overflow-x-auto md:overflow-visible -mx-6 px-6 md:mx-0 md:px-0 pb-4 md:pb-0">
          {signals.map((signal, i) => (
            <motion.div
              key={signal.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex-shrink-0 w-64 md:w-auto"
            >
              <Link
                href={signal.href}
                className={`group flex flex-col gap-3 p-5 h-full border-r border-[var(--color-chalk)] last:border-r-0 hover:bg-[var(--color-chalk)]/40 transition-colors`}
              >
                {/* Status dot + label */}
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full"
                    style={{ background: signal.accent }}
                  />
                  <span className="text-[10px] font-medium tracking-[0.15em] uppercase text-[var(--color-muted-foreground)]">
                    {signal.label}
                  </span>
                </div>

                {/* Value */}
                <p className="text-sm leading-snug text-[var(--color-ink)] font-medium flex-1">
                  {signal.value}
                </p>

                {/* Sub + arrow */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--color-muted-foreground)]">
                    {signal.sub}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-[var(--color-muted-foreground)] opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
