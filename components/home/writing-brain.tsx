"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sprout, TreePine, Leaf } from "lucide-react";

const essays = [
  {
    title: "What makes a checkout feel trustworthy before it feels fast",
    summary: "Trust is a conversion variable, not a design afterthought.",
    date: "Apr 2026",
    href: "/writing",
  },
  {
    title: "Good support is product design in slow motion",
    summary: "The service layer that reveals exactly what your product promised.",
    date: "Mar 2026",
    href: "/writing",
  },
  {
    title: "Why clarity compounds across product, sales, and support",
    summary: "The hidden leverage of making complex things legible.",
    date: "Feb 2026",
    href: "/writing",
  },
];

const notes = [
  {
    title: "People remember clarity more than cleverness",
    state: "evergreen",
    href: "/garden",
  },
  {
    title: "The best product pages reduce cognitive load, not just friction",
    state: "growing",
    href: "/garden",
  },
  {
    title: "Trips change taste before they change opinions",
    state: "seedling",
    href: "/garden",
  },
  {
    title: "Why some interfaces feel expensive when they are simple",
    state: "growing",
    href: "/garden",
  },
];

const stateIcon = {
  seedling: { icon: Sprout, color: "var(--color-moss)" },
  growing: { icon: Leaf, color: "var(--color-brass)" },
  evergreen: { icon: TreePine, color: "var(--color-rust)" },
};

export function WritingBrain() {
  return (
    <section className="py-24 bg-[var(--color-chalk)]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <div className="doc-line mb-6">
            <span>The writing brain</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                fontWeight: 400,
                color: "var(--color-ink)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              Some thoughts deserve a finished essay.<br />
              <em style={{ color: "var(--color-brass)" }}>Others deserve to stay alive</em> while I
              am still figuring them out.
            </h2>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Essays */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[var(--color-paper)] border border-[var(--color-chalk)] rounded-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-chalk)]">
              <span className="text-xs font-medium tracking-widest uppercase text-[var(--color-muted-foreground)]">
                Essays
              </span>
              <Link
                href="/writing"
                className="text-xs text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors inline-flex items-center gap-1"
              >
                All writing <ArrowUpRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-[var(--color-chalk)]">
              {essays.map((essay, i) => (
                <Link
                  key={i}
                  href={essay.href}
                  className="group flex flex-col gap-1.5 px-6 py-5 hover:bg-[var(--color-chalk)]/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className="text-sm font-medium text-[var(--color-ink)] leading-snug group-hover:text-[var(--color-brass)] transition-colors"
                    >
                      {essay.title}
                    </h3>
                    <ArrowUpRight
                      size={14}
                      className="flex-shrink-0 text-[var(--color-muted-foreground)] opacity-0 group-hover:opacity-100 mt-0.5 transition-opacity"
                    />
                  </div>
                  <p className="text-xs text-[var(--color-muted-foreground)] leading-relaxed">
                    {essay.summary}
                  </p>
                  <span className="text-[10px] text-[var(--color-muted-foreground)] mt-1">
                    {essay.date}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Garden notes */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[var(--color-paper)] border border-[var(--color-chalk)] rounded-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-chalk)]">
              <span className="text-xs font-medium tracking-widest uppercase text-[var(--color-muted-foreground)]">
                Garden notes
              </span>
              <Link
                href="/garden"
                className="text-xs text-[var(--color-moss)] hover:text-[var(--color-ink)] transition-colors inline-flex items-center gap-1"
              >
                Open garden <ArrowUpRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-[var(--color-chalk)]">
              {notes.map((note, i) => {
                const { icon: Icon, color } = stateIcon[note.state as keyof typeof stateIcon];
                return (
                  <Link
                    key={i}
                    href={note.href}
                    className="group flex items-center gap-4 px-6 py-4 hover:bg-[var(--color-chalk)]/30 transition-colors"
                  >
                    <Icon size={14} className="flex-shrink-0" style={{ color }} />
                    <p className="text-sm text-[var(--color-graphite)] leading-snug group-hover:text-[var(--color-ink)] transition-colors flex-1">
                      {note.title}
                    </p>
                    <ArrowUpRight
                      size={13}
                      className="flex-shrink-0 text-[var(--color-muted-foreground)] opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                );
              })}
            </div>

            {/* Garden legend */}
            <div className="px-6 py-4 bg-[var(--color-chalk)]/40 border-t border-[var(--color-chalk)]">
              <div className="flex gap-4">
                {Object.entries(stateIcon).map(([state, { icon: Icon, color }]) => (
                  <div key={state} className="flex items-center gap-1.5">
                    <Icon size={11} style={{ color }} />
                    <span className="text-[10px] text-[var(--color-muted-foreground)] capitalize">
                      {state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
