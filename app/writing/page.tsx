import type { Metadata } from "next";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays, breakdowns, and finished thinking from Vimanyu Aggarwal on product, systems, and the work of making things clear.",
};




export default async function WritingPage() {
  const { data: cmsPage } = await fetchPage('writing')
  const f = useFields(cmsPage)
  const essays = [
  {
    title: (f.data_essays_1 ?? "What makes a checkout feel trustworthy before it feels fast"),
    summary:
      (f.data_essays_2 ?? "Trust is a conversion variable, not a design afterthought. The micro-decisions in a checkout experience — copy, sequence, visual weight — shape whether someone hesitates or commits."),
    date: (f.data_essays_3 ?? "April 2026"),
    tags: [(f.data_essays_26 ?? "Product"), (f.data_essays_27 ?? "Checkout"), (f.data_essays_28 ?? "Customer experience")],
    status: (f.data_essays_4 ?? "published") as const,
    readTime: (f.data_essays_5 ?? "8 min"),
    external: true,
    href: "https://www.chargebee.com/blog/ultimate-guide-seamless-checkout-experience/",
  },
  {
    title: (f.data_essays_6 ?? "Good support is product design in slow motion"),
    summary:
      (f.data_essays_7 ?? "Every support interaction is a delayed product review. The quality of your support is really a measure of how well your product understood its users — and what it left unresolved."),
    date: (f.data_essays_8 ?? "March 2026"),
    tags: [(f.data_essays_29 ?? "Support"), "Product", "Customer experience"],
    status: "published" as const,
    readTime: (f.data_essays_10 ?? "6 min"),
    external: false,
    href: "#",
  },
  {
    title: (f.data_essays_11 ?? "Why clarity compounds across product, sales, and support"),
    summary:
      (f.data_essays_12 ?? "Clarity is not just a communication principle. It is a compounding growth variable. When a product is easy to explain, it is easier to sell, easier to support, and easier to love."),
    date: (f.data_essays_13 ?? "February 2026"),
    tags: ["Product", (f.data_essays_33 ?? "Marketing"), (f.data_essays_34 ?? "Systems")],
    status: "published" as const,
    readTime: (f.data_essays_15 ?? "7 min"),
    external: false,
    href: "#",
  },
  {
    title: (f.data_essays_16 ?? "The hidden work of making a product easier to explain"),
    summary:
      (f.data_essays_17 ?? "The most undervalued skill in product marketing is translating technical precision into human clarity — without losing what makes the product actually good."),
    date: (f.data_essays_18 ?? "January 2026"),
    tags: [(f.data_essays_35 ?? "Product Marketing"), (f.data_essays_36 ?? "Messaging"), (f.header_nav_title_1 ?? "Writing")],
    status: (f.data_essays_19 ?? "draft") as const,
    readTime: (f.data_essays_20 ?? "5 min"),
    external: false,
    href: "#",
  },
  {
    title: (f.data_essays_21 ?? "Taste is a conversion variable"),
    summary:
      (f.data_essays_22 ?? "Taste is not aesthetic preference. It is signal processing — the ability to feel when something is working before you can prove it. Taste compounds in products, just like clarity does."),
    date: (f.data_essays_23 ?? "December 2025"),
    tags: ["Product", (f.data_essays_39 ?? "Design"), (f.data_essays_40 ?? "Conversion")],
    status: "published" as const,
    readTime: "6 min",
    external: false,
    href: "#",
  },
];
  const categories = [(f.data_categories_41 ?? "All"), "Product", "Marketing", "Checkout", "Customer experience", "Systems", "Writing"];
  const accentByTag: Record<string, string> = {
  Product: "var(--color-rust)",
  Marketing: "var(--color-brass)",
  Checkout: "var(--color-rust)",
  "Customer experience": "var(--color-moss)",
  Systems: "var(--color-brass)",
  Writing: "var(--color-graphite)",
  Support: "var(--color-moss)",
  Design: "var(--color-brass)",
  Conversion: "var(--color-rust)",
  "Product Marketing": "var(--color-brass)",
  Messaging: "var(--color-rust)",
};
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="doc-line mb-10">
          <span>Writing</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            {f.page_hero_title_1 ?? "Finished thoughts."}
          </h1>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed">
            {f.page_hero_description_1 ?? "Essays, breakdowns, and pieces I have pushed far enough to stand on their own. Writing is how I think — these are the thoughts I have finished thinking."}
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-16">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border cursor-pointer transition-colors ${
                cat === "All"
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]"
                  : "border-[var(--color-chalk)] text-[var(--color-graphite)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Essays */}
        <div className="flex flex-col gap-0 border-t border-[var(--color-chalk)]">
          {essays.map((essay, i) => (
            <a
              key={i}
              href={essay.external ? essay.href : "#"}
              target={essay.external ? "_blank" : undefined}
              rel={essay.external ? "noopener noreferrer" : undefined}
              className={`group flex flex-col md:flex-row md:items-start gap-6 py-10 border-b border-[var(--color-chalk)] transition-colors hover:bg-[var(--color-chalk)]/20 ${essay.status === "draft" ? "opacity-60" : ""}`}
            >
              {/* Date + read time */}
              <div className="flex md:flex-col gap-4 md:gap-1 flex-shrink-0 md:w-28">
                <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                  {essay.date}
                </span>
                <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                  {essay.readTime}
                </span>
                {essay.status === "draft" && (
                  <span className="text-[9px] font-medium tracking-wider uppercase text-[var(--color-muted-foreground)] border border-current px-1 py-0.5 w-fit">
                    {f.essay_draft_label_1 ?? "Draft"}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {essay.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-medium tracking-wider uppercase px-1.5 py-0.5 rounded-sm"
                      style={{
                        background: `${accentByTag[tag] || "var(--color-graphite)"}12`,
                        color: accentByTag[tag] || "var(--color-graphite)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h2
                  className="mb-3 group-hover:text-[var(--color-brass)] transition-colors"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.2rem, 2.5vw, 1.7rem)",
                    fontWeight: 400,
                    color: "var(--color-ink)",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.2,
                  }}
                >
                  {essay.title}
                </h2>
                <p className="text-sm text-[var(--color-graphite)] leading-relaxed max-w-xl">
                  {essay.summary}
                </p>
              </div>

              {/* External indicator */}
              {essay.external && (
                <div className="flex-shrink-0 self-start md:self-center">
                  <span className="text-[10px] font-medium tracking-wider uppercase text-[var(--color-muted-foreground)] border border-[var(--color-chalk)] px-2 py-1 rounded-sm">
                    ↗ Chargebee
                  </span>
                </div>
              )}
            </a>
          ))}
        </div>

        {/* Note on external work */}
        <div className="pt-16 max-w-lg">
          <p className="text-xs text-[var(--color-muted-foreground)] leading-relaxed">
            {f.footer_disclaimer_p1_1 ?? "Some of my published writing lives on the"}{" "}
            <a
              href={f.cta_1_href ?? "https://www.chargebee.com/blog/author/vimanyu-aggarwal/"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors link-underline"
            >
              {f.footer_disclaimer_link_1 ?? "Chargebee blog"}
            </a>
            {f.footer_disclaimer_p2_1 ?? ". Essays marked with ↗ will open there. The rest live here."}
          </p>
        </div>
      </div>
    </div>
  );
}
