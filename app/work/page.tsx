import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work across product storytelling, launch messaging, conversion thinking, and customer trust.",
};

const projects = [
  {
    index: "01",
    slug: "chargebee-checkout",
    title: "Chargebee Checkout",
    subtitle: "Positioning a checkout experience as a growth engine, not just a payment screen.",
    year: "2025",
    tags: ["Product Marketing", "Messaging", "Launch Content", "Content Strategy"],
    summary:
      "Translated a technically rich checkout product into a compelling buyer-facing experience. Long-form guides, landing page messaging, demo framing, internal hype, and a full launch documentation system.",
    accent: "var(--color-rust)",
    featured: true,
  },
  {
    index: "02",
    slug: "chargebee-premium-support",
    title: "Premium Support",
    subtitle: "Positioning support as a strategic accelerator for upmarket customers.",
    year: "2025",
    tags: ["Sales Enablement", "Messaging", "ICP Framing", "Collateral"],
    summary:
      "Shifted the narrative from generic support-as-safety-net to strategic value layer. Built messaging architecture across the full sales cycle.",
    accent: "var(--color-brass)",
    featured: true,
  },
];


const skillGroups = [
  {
    group: "Product storytelling",
    items: ["Messaging architecture", "Positioning", "Narrative systems", "Content strategy", "Launch storytelling"],
  },
  {
    group: "Product & growth understanding",
    items: ["Checkout journeys", "Conversion thinking", "Customer trust", "Retention narratives", "GTM alignment"],
  },
  {
    group: "Systems & operations",
    items: ["Documentation", "Internal repositories", "Cross-functional workflows", "Sales enablement", "Feedback loops"],
  },
  {
    group: "Creative execution",
    items: ["Long-form writing", "Page structure", "Demo storytelling", "Vision boards", "Motion / After Effects"],
  },
];

const filterTags = [
  "All",
  "Product marketing",
  "Messaging",
  "Checkout",
  "Customer experience",
  "Sales enablement",
  "Content systems",
];

export default function WorkPage() {
  const { data: cmsPage } = fetchPage('work-page')
  const f = useFields(cmsPage)
  const writingWork = [
  "Ultimate Guide to a Seamless Checkout Experience",
  "Unboxing Chargebee Checkout",
  "Declutter and Systemize Your Product Catalog",
  "Landing page messaging systems",
  "Launch documentation repositories",
];
  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div className="doc-line mb-10">
          <span>Work</span>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-end">
          <h1
            className="leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            {f.hero_heading_1 ?? "Work where narrative and system design collide."}
          </h1>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed max-w-md">
            {f.hero_paragraph_1 ?? "The projects here span product storytelling, launch messaging, conversion thinking,\n            internal alignment, and customer trust. I like work where the question is not just\n            “what does this do” but “why should anyone believe it.”"}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-12">
          {filterTags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                tag === "All"
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]"
                  : "border-[var(--color-chalk)] text-[var(--color-graphite)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Case studies */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col gap-0 border-t border-[var(--color-chalk)]">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group grid md:grid-cols-[120px_1fr_200px] gap-8 items-start py-14 border-b border-[var(--color-chalk)] hover:bg-[var(--color-chalk)]/20 transition-colors -mx-6 px-6"
            >
              {/* Index + year */}
              <div className="flex md:flex-col gap-4 md:gap-2">
                <span className="font-mono text-xs text-[var(--color-muted-foreground)]">
                  {project.index}
                </span>
                <span className="font-mono text-xs text-[var(--color-muted-foreground)]">
                  {project.year}
                </span>
              </div>

              {/* Content */}
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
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

                <h2
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.6rem, 3vw, 2.5rem)",
                    fontWeight: 400,
                    color: "var(--color-ink)",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.1,
                  }}
                >
                  {project.title}
                </h2>
                <p className="text-sm text-[var(--color-muted-foreground)] italic mb-4">
                  {project.subtitle}
                </p>
                <p className="text-sm text-[var(--color-graphite)] leading-relaxed max-w-lg">
                  {project.summary}
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex justify-end self-center">
                <div className="w-10 h-10 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] group-hover:bg-[var(--color-ink)] transition-all">
                  <ArrowUpRight
                    size={16}
                    className="text-[var(--color-muted-foreground)] group-hover:text-[var(--color-paper)] transition-colors"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* {f.writing_heading_1 ?? "Writing that shipped"} */}
      <div className="border-t border-[var(--color-chalk)] py-24 mt-16 bg-[var(--color-chalk)]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-6">
                <span>Writing that shipped</span>
              </div>
              <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                {f.writing_paragraph_1 ?? "I do not see content as decoration around product. I see it as part of how\n                product becomes legible, trusted, and adopted."}
              </p>
            </div>
            <div className="md:col-span-2">
              <ul className="flex flex-col gap-0">
                {writingWork.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-6 py-4 border-b border-[var(--color-chalk)] last:border-b-0"
                  >
                    <span className="font-mono text-xs text-[var(--color-muted-foreground)] w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-[var(--color-graphite)]">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/writing"
                className="inline-flex items-center gap-2 mt-8 text-sm text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors"
              >
                {f.writing_link_label_1 ?? "See all writing"} <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="doc-line mb-12">
          <span>{f.capabilities_heading_1 ?? "Capabilities"}</span>
        </div>
        <p className="text-sm text-[var(--color-graphite)] mb-12 max-w-xl leading-relaxed">
          {f.capabilities_paragraph_1 ?? "My skills are less about job-title buckets and more about where I am useful: making\n          products clearer, launches sharper, systems cleaner, and experiences easier to trust."}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group) => (
            <div key={group.group}>
              <h3
                className="text-sm font-medium text-[var(--color-ink)] mb-4"
                style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
              >
                {group.group}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[var(--color-graphite)]">
                    <span className="w-1 h-1 rounded-full bg-[var(--color-brass)] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
