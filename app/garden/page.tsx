import type { Metadata } from "next";
import { Sprout, Leaf, TreePine } from "lucide-react";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "Garden",
  description: "A digital garden of unfinished, evolving thinking. Notes in various states of growth.",
};

type NoteState = "seedling" | "growing" | "evergreen";

interface Note {
  title: string;
  slug: string;
  state: NoteState;
  body: string;
  tags: string[];
  related: string[];
  date: string;
}

const notes: Note[] = [
  {
    title: "People remember clarity more than cleverness",
    slug: "people-remember-clarity-more-than-cleverness",
    state: "evergreen",
    body: "The most compelling things I have read are not the most technically impressive — they are the clearest. Cleverness creates admiration. Clarity creates trust. You can build a career on admiration. You build compounding returns on trust.",
    tags: ["writing", "messaging", "thinking"],
    related: ["taste-is-a-conversion-variable", "clarity-compounds"],
    date: "March 2026",
  },
  {
    title: "Trips change taste before they change opinions",
    slug: "trips-change-taste",
    state: "growing",
    body: "Travel does not immediately change what you think. It changes what you notice. And what you notice changes what you think — but much later, when you are back home and suddenly see something differently. The lag is part of the mechanism.",
    tags: ["travel", "observation", "thinking"],
    related: ["what-photography-teaches"],
    date: "February 2026",
  },
  {
    title: "The best product pages reduce cognitive load, not just friction",
    slug: "product-pages-cognitive-load",
    state: "growing",
    body: "Friction is the effort of doing something. Cognitive load is the effort of understanding what to do. Most landing page work focuses on the former. The real leverage is in the latter — when someone can grasp your product in one pass, friction becomes irrelevant.",
    tags: ["product", "checkout", "messaging"],
    related: ["people-remember-clarity-more-than-cleverness"],
    date: "January 2026",
  },
  {
    title: "Internal documentation is a form of product design",
    slug: "internal-docs-as-product-design",
    state: "evergreen",
    body: "The quality of your internal docs predicts the quality of your external communication. Both are acts of translation — taking something true and complex and making it legible to someone who needs it right now. The habits carry over.",
    tags: ["systems", "documentation", "product"],
    related: [],
    date: "December 2025",
  },
  {
    title: "What I notice when support and marketing actually talk to each other",
    slug: "support-and-marketing-talking",
    state: "seedling",
    body: "Support hears the failures. Marketing hears the aspirations. When they actually talk to each other, you get a more honest picture of what the product is versus what people hoped it would be. The gap between those two things is the most useful data in the company.",
    tags: ["support", "marketing", "product"],
    related: ["good-support-is-product-design"],
    date: "November 2025",
  },
  {
    title: "Why some interfaces feel expensive even when they are simple",
    slug: "interfaces-feel-expensive",
    state: "growing",
    body: "Expense is not complexity. The most expensive-feeling interfaces are often the simplest — but every spacing decision, every type choice, every color relationship communicates something. The question is whether those signals are coherent. Incoherent signals feel cheap regardless of how much was spent.",
    tags: ["design", "taste", "product"],
    related: ["taste-is-a-conversion-variable"],
    date: "October 2025",
  },
];

const stateConfig = {
  seedling: {
    icon: Sprout,
    color: "var(--color-moss)",
    label: "Seedling",
    description: "Early idea, still forming",
  },
  growing: {
    icon: Leaf,
    color: "var(--color-brass)",
    label: "Growing",
    description: "Taking shape, not finished",
  },
  evergreen: {
    icon: TreePine,
    color: "var(--color-rust)",
    label: "Evergreen",
    description: "Stable, worth revisiting",
  },
};

const allTags = Array.from(new Set(notes.flatMap((n) => n.tags)));

export default function GardenPage() {
  const { data: cmsPage } = fetchPage('garden')
  const f = useFields(cmsPage)
  const byState = {
    evergreen: notes.filter((n) => n.state === "evergreen"),
    growing: notes.filter((n) => n.state === "growing"),
    seedling: notes.filter((n) => n.state === "seedling"),
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="doc-line mb-10">
          <span>{f.garden_breadcrumb_1 ?? "Garden"}</span>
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
            {f.hero_title_1 ?? "Not every thought deserves to wait for polish."}
          </h1>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed">
            {f.hero_description_1 ?? "This garden is where ideas stay alive while I am still learning what they mean. Notes grow from seedlings into something more stable, or they stay rough and that is fine too."}
          </p>
        </div>

        {/* State legend */}
        <div className="flex flex-wrap gap-6 mb-16 pb-8 border-b border-[var(--color-chalk)]">
          {Object.entries(stateConfig).map(([key, config]) => {
            const Icon = config.icon;
            return (
              <div key={key} className="flex items-center gap-2.5">
                <Icon size={14} style={{ color: config.color }} />
                <div>
                  <span className="text-xs font-medium text-[var(--color-ink)]">
                    {f.state_label_seedling_1 ?? config.label}
                  </span>
                  <span className="text-xs text-[var(--color-muted-foreground)] ml-2">
                    — {f.state_desc_seedling_1 ?? config.description}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tags filter */}
        <div className="flex flex-wrap gap-2 mb-12">
          <span className="px-3 py-1.5 text-xs font-medium rounded-sm border bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)] cursor-pointer">
            {f.filter_all_1 ?? "All"}
          </span>
          {allTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-medium rounded-sm border border-[var(--color-chalk)] text-[var(--color-graphite)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Notes by state */}
        {(["evergreen", "growing", "seedling"] as NoteState[]).map((state) => {
          const config = stateConfig[state];
          const Icon = config.icon;
          const stateNotes = byState[state];
          if (stateNotes.length === 0) return null;

          return (
            <div key={state} className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <Icon size={16} style={{ color: config.color }} />
                <h2
                  className="text-sm font-medium"
                  style={{ color: config.color, fontFamily: "var(--font-display)", fontWeight: 500 }}
                >
                  {f.state_label_growing_1 ?? config.label}
                </h2>
                <span className="text-xs text-[var(--color-muted-foreground)]">
                  {stateNotes.length} {f.note_count_suffix_1 ?? (stateNotes.length === 1 ? "note" : "notes")}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {stateNotes.map((note) => (
                  <div
                    key={note.slug}
                    className="group flex flex-col gap-3 p-6 border border-[var(--color-chalk)] rounded-sm bg-[var(--color-paper)] hover:border-[var(--color-ink)]/20 hover:bg-[var(--color-chalk)]/20 transition-colors cursor-pointer"
                  >
                    {/* State + date */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon size={12} style={{ color: config.color }} />
                        <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: config.color }}>
                          {f.state_label_evergreen_1 ?? config.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[var(--color-muted-foreground)]">
                        {note.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="leading-snug group-hover:text-[var(--color-brass)] transition-colors"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.15rem",
                        fontWeight: 400,
                        color: "var(--color-ink)",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {note.title}
                    </h3>

                    {/* Body */}
                    <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                      {note.body}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] font-medium tracking-wider uppercase px-1.5 py-0.5 rounded-sm bg-[var(--color-chalk)] text-[var(--color-muted-foreground)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Related */}
                    {note.related.length > 0 && (
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-[10px] text-[var(--color-muted-foreground)]">
                          {f.related_label_1 ?? "Related:"}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {note.related.map((rel) => (
                            <span
                              key={rel}
                              className="text-[10px] text-[var(--color-brass)] link-underline cursor-pointer"
                            >
                              {rel.replace(/-/g, " ")}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
