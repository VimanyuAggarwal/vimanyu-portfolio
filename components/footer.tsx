import Link from "next/link";

const links = {
  site: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "Garden", href: "/garden" },
    { label: "Now", href: "/now" },
    { label: "Trips", href: "/trips" },
    { label: "Photos", href: "/photos" },
    { label: "Contact", href: "/contact" },
  ],
  connect: [
    { label: "LinkedIn", href: "https://linkedin.com/in/vimanyu-aggarwal", external: true },
    { label: "GitHub", href: "https://github.com/vimanyu", external: true },
    { label: "Email", href: "mailto:hello@vimanyuaggarwal.com", external: true },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-chalk)] bg-[var(--color-paper)] mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Identity */}
          <div className="col-span-2">
            <div className="font-display text-3xl font-medium text-[var(--color-ink)] mb-3">
              Vimanyu Aggarwal
            </div>
            <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed max-w-xs">
              Product storytelling, systems, writing, and the life in between.
            </p>
          </div>

          {/* Site links */}
          <div>
            <div className="text-xs font-medium tracking-widest uppercase text-[var(--color-muted-foreground)] mb-4">
              Site
            </div>
            <ul className="flex flex-col gap-2">
              {links.site.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors link-underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <div className="text-xs font-medium tracking-widest uppercase text-[var(--color-muted-foreground)] mb-4">
              Connect
            </div>
            <ul className="flex flex-col gap-2">
              {links.connect.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors link-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--color-chalk)] pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-muted-foreground)]">
            © {year} Vimanyu Aggarwal. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-xs text-[var(--color-muted-foreground)]">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-moss)]" />
            <span>Press <kbd className="font-mono">⌘K</kbd> to navigate</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
