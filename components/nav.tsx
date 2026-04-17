"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Command } from "lucide-react";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  {
    label: "Life",
    href: "#",
    children: [
      { label: "Now", href: "/now" },
      { label: "Trips", href: "/trips" },
      { label: "Photos", href: "/photos" },
      { label: "Garden", href: "/garden" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lifeOpen, setLifeOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--color-paper)]/90 backdrop-blur-md border-b border-[var(--color-chalk)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-lg font-medium text-[var(--color-ink)] tracking-wide hover:text-[var(--color-brass)] transition-colors"
          >
            VA
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setLifeOpen(true)}
                  onMouseLeave={() => setLifeOpen(false)}
                >
                  <button className="text-sm font-medium text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors flex items-center gap-1">
                    {item.label}
                    <span className="text-[10px] opacity-50">▾</span>
                  </button>
                  <AnimatePresence>
                    {lifeOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-[var(--color-paper)] border border-[var(--color-chalk)] rounded-lg shadow-lg overflow-hidden min-w-[140px]"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm text-[var(--color-graphite)] hover:bg-[var(--color-chalk)] hover:text-[var(--color-ink)] transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors link-underline ${
                    pathname === item.href
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const event = new KeyboardEvent("keydown", {
                  key: "k",
                  metaKey: true,
                  bubbles: true,
                });
                document.dispatchEvent(event);
              }}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[var(--color-muted-foreground)] border border-[var(--color-chalk)] rounded-md hover:bg-[var(--color-chalk)] transition-colors"
              aria-label="Open command menu"
            >
              <Command size={12} />
              <span className="font-mono">K</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-1.5 text-[var(--color-graphite)]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-[var(--color-paper)] flex flex-col pt-20 px-6"
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <div className="px-2 py-3 text-xs font-medium tracking-widest uppercase text-[var(--color-muted-foreground)]">
                      {item.label}
                    </div>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block pl-4 pr-2 py-2.5 text-lg font-display text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-2 py-3 text-2xl font-display text-[var(--color-ink)]"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <div className="mt-auto pb-8 flex flex-col gap-2">
              <div className="text-xs text-[var(--color-muted-foreground)] tracking-widest uppercase mb-2">
                Reach out
              </div>
              <a
                href="mailto:hello@vimanyuaggarwal.com"
                className="text-sm text-[var(--color-graphite)]"
              >
                hello@vimanyuaggarwal.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
