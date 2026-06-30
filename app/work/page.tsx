import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work across product storytelling, launch messaging, conversion thinking, and customer trust.",
};





export default function WorkPage() {
  const { data: cmsPage } = fetchPage('work')
  const f = useFields(cmsPage)
  const projects = [
  {
    index: "01",
    slug: "chargebee-checkout",
    title: (f.data_projects_1 ?? "Chargebee Checkout"),
    subtitle: (f.data_projects_2 ?? "Positioning a checkout experience as a growth engine, not just a payment screen."),
    year: "2025",
    tags: [(f.data_projects_9 ?? "Product Marketing"), (f.data_projects_10 ?? "Messaging"), (f.data_projects_11 ?? "Launch Content"), (f.data_projects_12 ?? "Content Strategy")],
    summary:
      (f.data_projects_3 ?? "Translated a technically rich checkout product into a compelling buyer-facing experience. Long-form guides, landing page messaging, demo framing, internal hype, and a full launch documentation system."),
    accent: (f.data_projects_4 ?? "var(--color-rust)"),
    featured: true,
  },
  {
    index: "02",
    slug: "chargebee-premium-support",
    title: (f.data_projects_5 ?? "Premium Support"),
    subtitle: (f.data_projects_6 ?? "Positioning support as a strategic accelerator for upmarket customers."),
    year: "2025",
    tags: [(f.data_projects_13 ?? "Sales Enablement"), "Messaging", (f.data_projects_15 ?? "ICP Framing"), (f.data_projects_16 ?? "Collateral")],
    summary:
      (f.data_projects_7 ?? "Shifted the narrative from generic support-as-safety-net to strategic value layer. Built messaging architecture across the full sales cycle."),
    accent: (f.data_projects_8 ?? "var(--color-brass)"),
    featured: true,
  },
];
  const writingWork = [
  (f.data_writingWork_17 ?? "Ultimate Guide to a Seamless Checkout Experience"),
  (f.data_writingWork_18 ?? "Unboxing Chargebee Checkout"),
  (f.data_writingWork_19 ?? "Declutter and Systemize Your Product Catalog"),
  (f.data_writingWork_20 ?? "Landing page messaging systems"),
  (f.data_writingWork_21 ?? "Launch documentation repositories"),
];
  const skillGroups = [
  {
    group: (f.data_skillGroups_22 ?? "Product storytelling"),
    items: [(f.data_skillGroups_26 ?? "Messaging architecture"), "Positioning", (f.data_skillGroups_28 ?? "Narrative systems"), (f.data_skillGroups_29 ?? "Content strategy"), (f.data_skillGroups_30 ?? "Launch storytelling")],
  },
  {
    group: (f.data_skillGroups_23 ?? "Product & growth understanding"),
    items: [(f.data_skillGroups_31 ?? "Checkout journeys"), (f.data_skillGroups_32 ?? "Conversion thinking"), (f.data_skillGroups_33 ?? "Customer trust"), (f.data_skillGroups_34 ?? "Retention narratives"), (f.data_skillGroups_35 ?? "GTM alignment")],
  },
  {
    group: (f.data_skillGroups_24 ?? "Systems & operations"),
    items: [(f.data_skillGroups_36 ?? "Documentation"), (f.data_skillGroups_37 ?? "Internal repositories"), (f.data_skillGroups_38 ?? "Cross-functional workflows"), (f.data_skillGroups_39 ?? "Sales enablement"), (f.data_skillGroups_40 ?? "Feedback loops")],
  },
  {
    group: (f.data_skillGroups_25 ?? "Creative execution"),
    items: [(f.data_skillGroups_41 ?? "Long-form writing"), (f.data_skillGroups_42 ?? "Page structure"), (f.data_skillGroups_43 ?? "Demo storytelling"), (f.data_skillGroups_44 ?? "Vision boards"), (f.data_skillGroups_45 ?? "Motion / After Effects")],
  },
];
  const filterTags = [
  (f.data_filterTags_46 ?? "All"),
  (f.data_filterTags_47 ?? "Product marketing"),
  "Messaging",
  "Checkout",
  (f.data_filterTags_50 ?? "Customer experience"),
  "Sales enablement",
  (f.data_filterTags_52 ?? "Content systems"),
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
            {f.heading_1 ?? "Work where narrative and system design collide."}
          </h1>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed max-w-md">
            {f.para_1 ?? "The projects here span product storytelling, launch messaging, conversion thinking, internal alignment, and customer trust. I like work where the question is not just “what does this do” but “why should anyone believe it.”"}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-12">
          {filterTags.map((tag) => (
            <span
              key={f.project_tag_1 ?? tag}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                tag === "All"
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]"
                  : "border-[var(--color-chalk)] text-[var(--color-graphite)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
              }`}
            >
              {f.filter_tag_1 ?? tag}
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
                  {f.project_title_1 ?? project.title}
                </h2>
                <p className="text-sm text-[var(--color-muted-foreground)] italic mb-4">
                  {f.project_subtitle_1 ?? project.subtitle}
                </p>
                <p className="text-sm text-[var(--color-graphite)] leading-relaxed max-w-lg">
                  {f.project_summary_1 ?? project.summary}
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

      {/* {f.writing_section_title_1 ?? "Writing that shipped"} */}
      <div className="border-t border-[var(--color-chalk)] py-24 mt-16 bg-[var(--color-chalk)]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-6">
                <span>Writing that shipped</span>
              </div>
              <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                {f.writing_para_1 ?? "I do not see content as decoration around product. I see it as part of how product becomes legible, trusted, and adopted."}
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
                    <span className="text-sm text-[var(--color-graphite)]">{f.writing_item_1 ?? item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/writing"
                className="inline-flex items-center gap-2 mt-8 text-sm text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors"
              >
                {f.link_1_label ?? "See all writing"} <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="doc-line mb-12">
          <span>{f.capabilities_label_1 ?? "Capabilities"}</span>
        </div>
        <p className="text-sm text-[var(--color-graphite)] mb-12 max-w-xl leading-relaxed">
          {f.capabilities_para_1 ?? "My skills are less about job-title buckets and more about where I am useful: making products clearer, launches sharper, systems cleaner, and experiences easier to trust."}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group) => (
            <div key={f.skill_group_1 ?? group.group}>
              <h3
                className="text-sm font-medium text-[var(--color-ink)] mb-4"
                style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
              >
                {group.group}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={f.skill_item_1 ?? item} className="flex items-center gap-2 text-xs text-[var(--color-graphite)]">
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
