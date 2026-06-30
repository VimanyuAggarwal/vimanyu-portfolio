import type { Metadata } from "next";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "Now",
  description: "What Vimanyu is focused on right now. Not a feed. Not a highlight reel. Just the honest current state.",
};


export default async function NowPage() {
  const { data: cmsPage } = await fetchPage('now-page')
  const f = useFields(cmsPage)
  const sections = [
  {
    id: "focused",
    label: (f.data_sections_1 ?? "What I am focused on"),
    color: "var(--color-rust)",
    content: [
      (f.data_sections_6 ?? "Right now I am thinking a lot about clarity, systems, and personal documentation. I want my work to get sharper, my writing to get more honest, and my digital life to feel less fragmented. This site is part of that effort."),
      (f.data_sections_7 ?? "I am also thinking about how products earn trust before they ask for anything — what the accumulation of small, well-made decisions does for the quality of a first impression."),
    ],
  },
  {
    id: "learning",
    label: (f.data_sections_2 ?? "What I am learning"),
    color: "var(--color-brass)",
    content: [
      (f.data_sections_8 ?? "The structural mechanics of how messaging compounds. What makes a positioning statement still hold true twelve months after it was written."),
      (f.data_sections_9 ?? "How to write shorter. I have always been drawn to thoroughness. I am learning that the most useful thing is often what you remove."),
    ],
  },
  {
    id: "reading",
    label: (f.data_sections_3 ?? "What I am reading and watching"),
    color: "var(--color-moss)",
    content: [
      (f.data_sections_10 ?? "Thinking in Systems — Donella Meadows. A systems primer that keeps revealing itself in everything I look at."),
      (f.data_sections_11 ?? "Revisiting some Craig Mod essays on walking, place, and documentation. He makes observation feel like a practice worth taking seriously."),
    ],
    list: [
      { type: "Book", name: "Thinking in Systems — Donella Meadows" },
      { type: "Essay", name: "Craig Mod — Roden on slowness and attention" },
      { type: "Podcast", name: "Acquired — revisiting the early episodes" },
    ],
  },
  {
    id: "location",
    label: (f.data_sections_4 ?? "Where I have been recently"),
    color: "var(--color-graphite)",
    content: [
      (f.data_sections_12 ?? "Based in India. The last trip was Tokyo in February — slower than I expected, which turned out to be exactly right. Currently thinking about where the next one goes."),
    ],
  },
  {
    id: "changing",
    label: (f.data_sections_5 ?? "What is changing in how I work"),
    color: "var(--color-brass)",
    content: [
      (f.data_sections_13 ?? "I am writing more, sharing less. There is a version of publishing that is about visibility. I am more interested in the version that is about thinking clearly."),
      (f.data_sections_14 ?? "I am also becoming more interested in the space between product and storytelling where neither vocabulary quite works — where you have to invent the frame before you can use it."),
    ],
  },
];
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="doc-line mb-10">
          <span>{f.header_label_1 ?? "Now"}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-end mb-20">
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
            {f.hero_title_1 ?? "The honest current state."}
          </h1>
          <div>
            <p className="text-base text-[var(--color-graphite)] leading-relaxed mb-4">
              {f.hero_para_1 ?? "This is the big-picture version of what I am focused on right now. Not a feed. Not a highlight reel. A page in the tradition of Derek Sivers' /now movement."}
            </p>
            <p className="text-xs font-mono text-[var(--color-muted-foreground)]">
              {f.hero_timestamp_1 ?? "Last updated: April 2026"}
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-0 border-t border-[var(--color-chalk)]">
          {sections.map((section) => (
            <div
              key={section.id}
              className="grid md:grid-cols-[240px_1fr] gap-8 md:gap-16 py-12 border-b border-[var(--color-chalk)]"
            >
              {/* Label */}
              <div className="flex items-start gap-3 pt-1">
                <span
                  className="inline-block w-2 h-2 rounded-full flex-shrink-0 mt-1"
                  style={{ background: section.color }}
                />
                <h2
                  className="text-sm font-medium text-[var(--color-ink)]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "1rem" }}
                >
                  {section.label}
                </h2>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-4">
                {section.content.map((para, i) => (
                  <p key={i} className="text-base text-[var(--color-graphite)] leading-relaxed">
                    {para}
                  </p>
                ))}

                {section.list && (
                  <ul className="flex flex-col gap-2 mt-2">
                    {section.list.map((item, i) => (
                      <li key={i} className="flex items-baseline gap-4">
                        <span
                          className="text-[10px] font-medium tracking-wider uppercase px-1.5 py-0.5 rounded-sm flex-shrink-0"
                          style={{ background: `${section.color}18`, color: section.color }}
                        >
                          {item.type}
                        </span>
                        <span className="text-sm text-[var(--color-graphite)]">{item.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="pt-16">
          <p className="text-xs text-[var(--color-muted-foreground)] max-w-md leading-relaxed">
            {f.footer_note_part_1 ?? "This page is manually updated. The idea comes from "}{" "}
            <a
              href={f.cta_1_href ?? "https://nownownow.com/about"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors link-underline"
            >
              {f.footer_link_label_1 ?? "Derek Sivers and the /now movement"}
            </a>
            {f.footer_note_part_2 ?? ". If you have your own /now page, I would be curious to read it."}
          </p>
        </div>
      </div>
    </div>
  );
}
