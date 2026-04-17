"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl"
      >
        <div className="doc-line mb-10">
          <span>Say hello</span>
        </div>

        <h2
          className="mb-6 leading-tight"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            fontWeight: 400,
            color: "var(--color-ink)",
            letterSpacing: "-0.02em",
          }}
        >
          If something here resonates, say hello.
        </h2>

        <p className="text-base md:text-lg text-[var(--color-graphite)] leading-relaxed mb-12 max-w-xl">
          I am always interested in good products, thoughtful teams, strange internet ideas, and
          conversations that sharpen how people build.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[var(--color-ink)] text-[var(--color-paper)] text-sm font-medium rounded-sm hover:bg-[var(--color-graphite)] transition-colors"
          >
            <Mail size={15} />
            Write to me
          </Link>
          <Link
            href="/garden"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[var(--color-graphite)]/30 text-[var(--color-graphite)] text-sm font-medium rounded-sm hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] transition-colors"
          >
            Browse the notes
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
