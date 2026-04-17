"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const tags = [
  "Product marketing",
  "Product thinking",
  "Subscription systems",
  "Writing",
  "Travel",
  "Photography",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: "easeOut" as const },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[var(--color-paper)]">
      {/* Atmospheric background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Warm gradient mass */}
        <div
          className="absolute right-0 top-0 w-[55%] h-[70%] opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at 70% 30%, #c8a96e 0%, #9a6a2f 30%, transparent 70%)",
          }}
        />
        {/* Large serif letter — documentary ghost */}
        <div
          className="absolute right-8 top-1/2 -translate-y-1/2 select-none pointer-events-none"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(200px, 35vw, 480px)",
            fontWeight: 300,
            color: "transparent",
            WebkitTextStroke: "1px rgba(154,106,47,0.12)",
            lineHeight: 1,
            letterSpacing: "-0.05em",
          }}
          aria-hidden="true"
        >
          V
        </div>
        {/* Documentary grid lines */}
        <div
          className="absolute bottom-0 left-0 w-px h-[40%] opacity-20"
          style={{ background: "linear-gradient(to top, var(--color-brass), transparent)" }}
        />
        <div
          className="absolute top-0 right-[40%] w-px h-[35%] opacity-10"
          style={{ background: "linear-gradient(to bottom, var(--color-brass), transparent)" }}
        />
      </div>

      {/* Main content — positioned in lower half */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-40">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-3 mb-10"
          >
            <span className="inline-block w-8 h-px bg-[var(--color-brass)]" />
            <span
              className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-brass)]"
            >
              Vimanyu Aggarwal
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8 leading-[1.05]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.02em",
            }}
          >
            I turn complex products into stories people{" "}
            <em
              style={{
                fontStyle: "italic",
                color: "var(--color-brass)",
              }}
            >
              understand,
            </em>{" "}
            trust, and buy.
          </motion.h1>

          {/* Supporting paragraph */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-base md:text-lg leading-relaxed text-[var(--color-graphite)] max-w-xl mb-10"
          >
            This is my digital home: part portfolio, part notebook, part travel documentary.
            It holds the work I am proud of, the ideas I am still shaping, and the life around
            both.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-4 mb-16"
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-ink)] text-[var(--color-paper)] text-sm font-medium rounded-sm hover:bg-[var(--color-graphite)] transition-colors"
            >
              See selected work
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--color-graphite)]/30 text-[var(--color-graphite)] text-sm font-medium rounded-sm hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] transition-colors"
            >
              Enter the documentary
            </Link>
          </motion.div>

          {/* Tags / metadata */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-3"
          >
            {tags.map((tag, i) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 text-xs tracking-wide text-[var(--color-muted-foreground)]"
              >
                {i > 0 && (
                  <span className="inline-block w-1 h-1 rounded-full bg-current opacity-30" />
                )}
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom edge — thin documentary line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--color-chalk)]" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[var(--color-brass)] to-transparent"
        />
        <span className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-muted-foreground)] rotate-90 origin-center mt-2">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
