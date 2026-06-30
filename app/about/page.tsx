import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "About",
  description:
    "Vimanyu Aggarwal works at the intersection of product, story, systems, and lived curiosity. Here is the arc.",
};



export default async function AboutPage() {
  const { data: cmsPage } = await fetchPage('about')
  const f = useFields(cmsPage)
  const principles = [
  (f.data_principles_1 ?? "Clarity is a growth lever."),
  (f.data_principles_2 ?? "Taste matters because trust is emotional."),
  (f.data_principles_3 ?? "Good support is product intelligence."),
  (f.data_principles_4 ?? "Writing is thinking made visible."),
  (f.data_principles_5 ?? "A life well observed makes better work."),
];
  const timeline = [
  {
    period: (f.data_timeline_6 ?? "2022 — present"),
    role: "Product Marketing Manager",
    org: (f.data_timeline_7 ?? "Chargebee"),
    detail:
      (f.data_timeline_8 ?? "Messaging architecture, launch storytelling, checkout experience narrative, and premium support positioning."),
  },
  {
    period: (f.data_timeline_9 ?? "Earlier"),
    role: "Product & Growth",
    org: (f.data_timeline_10 ?? "Various"),
    detail:
      (f.data_timeline_11 ?? "Product management, growth experiments, and application support across subscription and SaaS products."),
  },
];
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="doc-line mb-10">
          <span>{f.section_label_1 ?? "About"}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h1
              className="mb-8 leading-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 400,
                color: "var(--color-ink)",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              {f.hero_heading_1 ?? "I like the moment when complexity finally clicks."}
            </h1>

            {/* Portrait placeholder */}
            <div
              className="aspect-[3/4] max-w-xs rounded-sm overflow-hidden relative"
              style={{ background: "linear-gradient(135deg, #2f3d4e 0%, #1a2a3a 100%)" }}
            >
              <div className="absolute inset-0 flex items-end p-6">
                <div>
                  <p className="text-[var(--color-chalk)]/40 text-xs font-mono mb-1">
                    [PORTRAIT SLOT — portrait_01.jpg]
                  </p>
                </div>
              </div>
              {/* Atmospheric overlay */}
              <div
                className="absolute top-0 right-0 w-1/2 h-1/2 opacity-20"
                style={{
                  background: "radial-gradient(ellipse, #9a6a2f, transparent 70%)",
                }}
              />
            </div>
          </div>

          {/* Opening essay */}
          <div className="flex flex-col gap-6 pt-4">
            <p className="text-base md:text-lg leading-relaxed text-[var(--color-graphite)]">
              {f.intro_para_1 ?? "The kind where a messy product, a difficult narrative, or a confusing system becomes clear enough for someone to trust it, buy it, or move through it with confidence."}
            </p>
            <p className="text-base leading-relaxed text-[var(--color-graphite)]">
              {f.intro_para_2 ?? "That instinct has pulled me across product management, growth, application support, and product marketing. It is also why I care about writing, documentation, good interfaces, and the tiny details that shape how people feel."}
            </p>
            <p className="text-base leading-relaxed text-[var(--color-graphite)]">
              {f.intro_para_3 ?? "This website is where those threads meet. It is where I keep my work, my notes, my trips, my photos, and the thoughts I do not want to lose."}
            </p>

            {/* Quick links */}
            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors"
              >
                {f.link_work_label_1 ?? "See work"} <ArrowUpRight size={14} />
              </Link>
              <span className="text-[var(--color-chalk)]">·</span>
              <Link
                href="/writing"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors"
              >
                {f.link_writing_label_1 ?? "Read writing"} <ArrowUpRight size={14} />
              </Link>
              <span className="text-[var(--color-chalk)]">·</span>
              <Link
                href="/now"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors"
              >
                {f.link_now_label_1 ?? "What I'm doing now"} <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* {f.section_label_2 ?? "How I work"} */}
      <div className="border-t border-[var(--color-chalk)] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-8">
                <span>How I work</span>
              </div>
            </div>
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-8">
              {[
                {
                  heading: "Close to the customer journey",
                  body: "I like getting close to the real friction — the moment where someone hesitates, misreads, or loses confidence. That is where the real work is.",
                },
                {
                  heading: "Where product, messaging, and trust meet",
                  body: "Most interesting problems live at the intersection of what the product does and what people believe it can do for them.",
                },
                {
                  heading: "Scattered knowledge into usable systems",
                  body: "Good documentation, clean repositories, and clear frameworks are not overhead. They are force multipliers for everyone who comes after.",
                },
                {
                  heading: "Taste, clarity, and momentum",
                  body: "I value taste because trust is emotional. Clarity because it compounds. Momentum because good ideas still need someone to ship them.",
                },
              ].map((item) => (
                <div key={f.work_item_heading_1 ?? item.heading} className="flex flex-col gap-3">
                  <h3
                    className="text-base font-medium text-[var(--color-ink)]"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "1.1rem" }}
                  >
                    {item.heading}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-graphite)]">
                    {f.work_item_body_1 ?? item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Professional arc / timeline */}
      <div className="border-t border-[var(--color-chalk)] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-8">
                <span>{f.section_label_3 ?? "Arc"}</span>
              </div>
            </div>
            <div className="md:col-span-2 flex flex-col gap-0">
              {timeline.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-8 py-8 border-b border-[var(--color-chalk)] last:border-b-0"
                >
                  <div className="flex-shrink-0 w-36">
                    <span className="text-xs font-mono text-[var(--color-muted-foreground)]">
                      {f.timeline_period_1 ?? item.period}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="text-sm font-medium text-[var(--color-ink)]">{f.timeline_role_1 ?? item.role}</div>
                    <div className="text-xs text-[var(--color-brass)] mb-2">{f.timeline_org_1 ?? item.org}</div>
                    <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                      {f.timeline_detail_1 ?? item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* {f.section_label_4 ?? "Principles"} */}
      <div className="border-t border-[var(--color-chalk)] py-24 bg-[var(--color-chalk)]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-8">
                <span>Principles</span>
              </div>
            </div>
            <div className="md:col-span-2">
              <ol className="flex flex-col gap-4">
                {principles.map((p, i) => (
                  <li key={i} className="flex items-baseline gap-6">
                    <span className="text-xs font-mono text-[var(--color-muted-foreground)] flex-shrink-0 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                        fontWeight: 400,
                        color: "var(--color-ink)",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {f.principle_body_1 ?? p}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Personal layer */}
      <div className="border-t border-[var(--color-chalk)] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-8">
                <span>{f.section_label_5 ?? "Beyond work"}</span>
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-base leading-relaxed text-[var(--color-graphite)] mb-6">
                {f.personal_para_1 ?? "I travel when I can — slowly, with attention. I find that seeing new places changes how I see familiar systems. A well-designed convenience store in Tokyo teaches you more about friction than most product books."}
              </p>
              <p className="text-base leading-relaxed text-[var(--color-graphite)] mb-6">
                {f.personal_para_2 ?? "I photograph what I do not want to forget. Not for an audience — for the record. There is something about a chosen frame that forces honesty about what actually mattered."}
              </p>
              <p className="text-base leading-relaxed text-[var(--color-graphite)]">
                {f.personal_para_3 ?? "I read across product, systems theory, narrative nonfiction, and whatever makes me think differently about how things work. I write to understand, not to perform understanding."}
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <Link
                  href="/trips"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-chalk)] text-sm text-[var(--color-graphite)] rounded-sm hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] transition-colors"
                >
                  {f.link_trips_label_1 ?? "Trips archive"}
                </Link>
                <Link
                  href="/photos"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-chalk)] text-sm text-[var(--color-graphite)] rounded-sm hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] transition-colors"
                >
                  {f.link_photos_label_1 ?? "Photo archive"}
                </Link>
                <Link
                  href="/garden"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-chalk)] text-sm text-[var(--color-graphite)] rounded-sm hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] transition-colors"
                >
                  {f.link_garden_label_1 ?? "Living notes"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
