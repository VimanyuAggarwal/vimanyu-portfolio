"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    index: "01",
    title: "Chargebee Checkout",
    subtitle: "Positioning a checkout experience as a growth engine, not just a payment screen.",
    tags: ["Product Marketing", "Messaging", "Launch Content"],
    href: "/work/chargebee-checkout",
    accent: "var(--color-rust)",
    description:
      "Translated a technically rich product into a compelling buyer-facing experience. Long-form content, landing page messaging, demo framing, and internal launch systems.",
  },
  {
    index: "02",
    title: "Premium Support",
    subtitle: "Positioning support as a strategic accelerator for upmarket customers.",
    tags: ["Sales Enablement", "Messaging", "ICP Framing"],
    href: "/work/chargebee-premium-support",
    accent: "var(--color-brass)",
    description:
      "Shifted the narrative from generic support to strategic value. Built the messaging architecture across the entire sales cycle.",
  },
  {
    index: "03",
    title: "Writing that shipped",
    subtitle: "Long-form content work that shaped how products were understood and adopted.",
    tags: ["Content Strategy", "Product Writing"],
    href: "/writing",
    accent: "var(--color-moss)",
    description:
      "Articles, guides, and landing page copy that treated content as product—not decoration around it.",
  },
];

export function WorkSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
      {/* Section header */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <div className="doc-line mb-6">
            <span>Selected work</span>
          </div>
          <h2
            className="leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.02em",
            }}
          >
            Work where narrative<br />
            and systems collide.
          </h2>
        </div>
        <Link
          href="/work"
          className="hidden md:inline-flex items-center gap-2 text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors link-underline"
        >
          All work <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Projects grid */}
      <div className="flex flex-col gap-0 border-t border-[var(--color-chalk)]">
        {projects.map((project, i) => (
          <motion.div
            key={project.index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Link
              href={project.href}
              className="group flex flex-col md:flex-row md:items-start gap-6 md:gap-12 py-10 border-b border-[var(--color-chalk)] hover:bg-[var(--color-chalk)]/20 transition-colors px-0 -mx-0"
            >
              {/* Index */}
              <div
                className="font-mono text-xs text-[var(--color-muted-foreground)] pt-1 flex-shrink-0 w-8"
              >
                {project.index}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium tracking-wider uppercase px-2 py-1 rounded-sm"
                      style={{
                        background: `${project.accent}15`,
                        color: project.accent,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  className="mb-2"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                    fontWeight: 400,
                    color: "var(--color-ink)",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.15,
                  }}
                >
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--color-muted-foreground)] max-w-lg leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 self-center">
                <div className="w-10 h-10 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] group-hover:bg-[var(--color-ink)] transition-all">
                  <ArrowUpRight
                    size={16}
                    className="text-[var(--color-muted-foreground)] group-hover:text-[var(--color-paper)] transition-colors"
                  />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
