import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { fetchPage, useFields } from '../../../lib/vunora'

export const metadata: Metadata = {
  title: "Chargebee Checkout",
  description:
    "Positioning a checkout experience as a growth engine, not just a payment screen.",
};



export default async function ChargebeeCheckoutPage() {
  const { data: cmsPage } = await fetchPage('chargebee-checkout')
  const f = useFields(cmsPage)
  const contributions = [
  {
    label: (f.data_contributions_1 ?? "Long-form content"),
    detail:
      (f.data_contributions_2 ?? 'Wrote and drove the "Ultimate Guide to a Seamless Checkout Experience" — a comprehensive resource making the case for checkout quality as a growth lever.'),
  },
  {
    label: (f.data_contributions_3 ?? "Product narrative series"),
    detail:
      (f.data_contributions_4 ?? '"Unboxing Chargebee Checkout" — a documentation-style content series explaining the product\\\'s depth to buyers who needed to understand before they trusted.'),
  },
  {
    label: (f.data_contributions_5 ?? "Landing page messaging"),
    detail:
      (f.data_contributions_6 ?? "Created the full landing page content system: H1, subheading, key benefit messaging, and detailed feature narrative for the Chargebee Checkout product page."),
  },
  {
    label: (f.data_contributions_7 ?? "Design vision board"),
    detail:
      (f.data_contributions_8 ?? "Prepared a visual direction board to align design and marketing on the aesthetic and tone of the checkout experience launch — making internal alignment faster."),
  },
  {
    label: (f.data_contributions_9 ?? "Demo experience design"),
    detail:
      (f.data_contributions_10 ?? "Designed the pricing and checkout demo experience to help prospects feel the product rather than just read about it."),
  },
  {
    label: (f.data_contributions_11 ?? "Internal launch hype"),
    detail:
      (f.data_contributions_12 ?? "Created an internal hype video in Adobe After Effects to align and energize the team ahead of launch — treating internal momentum as a launch variable."),
  },
  {
    label: (f.data_contributions_13 ?? "Launch documentation system"),
    detail:
      (f.data_contributions_14 ?? "Built and maintained a central Notion repository of all launch material — messaging docs, asset links, timelines, and internal references — so that nothing got lost between teams."),
  },
];
  const artifacts = [
  { label: "Guide", name: "Ultimate Guide to a Seamless Checkout Experience", type: "Long-form content" },
  { label: (f.data_artifacts_16 ?? "Series"), name: "Unboxing Chargebee Checkout", type: "Content series" },
  { label: (f.data_artifacts_17 ?? "Page"), name: "Checkout landing page messaging", type: "Copywriting" },
  { label: (f.data_artifacts_18 ?? "Video"), name: "Internal launch hype reel", type: "Adobe After Effects" },
  { label: (f.data_artifacts_19 ?? "System"), name: "Launch documentation repository", type: "Notion" },
];
  return (
    <div className="pt-32 pb-24">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs text-[var(--color-muted-foreground)] hover:text-[var(--color-ink)] transition-colors"
        >
          <ArrowLeft size={13} />
          {f.work_link_label_1 ?? "Work"}
        </Link>
      </div>

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div className="flex flex-wrap gap-2 mb-8">
          {["Product Marketing", "Messaging", "Launch Content", "Content Strategy"].map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium tracking-wider uppercase px-2 py-1 rounded-sm"
              style={{ background: "rgba(177,77,47,0.1)", color: "var(--color-rust)" }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-end">
          <div>
            <h1
              className="mb-4 leading-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 400,
                color: "var(--color-ink)",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              Chargebee Checkout
            </h1>
            <p
              className="text-lg text-[var(--color-graphite)] italic mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {f.header_subtitle_1 ?? "Positioning a checkout experience as a growth engine, not just a payment screen."}
            </p>
            <div className="flex gap-6 text-xs text-[var(--color-muted-foreground)] font-mono">
              <span>2025</span>
              <span>·</span>
              <span>Chargebee</span>
              <span>·</span>
              <span>Product Marketing</span>
            </div>
          </div>

          {/* Summary */}
          <p className="text-base text-[var(--color-graphite)] leading-relaxed">
            {f.summary_text_1 ?? "I worked on the story, structure, and launch material around Chargebee Checkout,\n            helping translate a technically rich product into a clearer, more compelling\n            buyer-facing experience."}
          </p>
        </div>
      </div>

      {/* Cover visual */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div
          className="w-full aspect-[16/7] rounded-sm overflow-hidden relative"
          style={{ background: "linear-gradient(135deg, #1a1512 0%, #2f2018 40%, #3d2a15 100%)" }}
        >
          <div
            className="absolute inset-0 opacity-25"
            style={{
              background: "radial-gradient(ellipse at 60% 50%, #b14d2f 0%, transparent 60%)",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <div
              className="opacity-10 select-none"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(60px, 15vw, 200px)",
                fontWeight: 300,
                color: "#f4efe6",
                lineHeight: 1,
                letterSpacing: "-0.05em",
              }}
            >
              Checkout
            </div>
          </div>
          <div className="absolute bottom-6 left-8 text-[var(--color-chalk)]/30 text-xs font-mono">
            [COVER SLOT — work/chargebee-checkout/cover.jpg]
          </div>
        </div>
      </div>

      {/* Challenge */}
      <div className="border-t border-[var(--color-chalk)] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-6">
                <span>{f.challenge_heading_1 ?? "The challenge"}</span>
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-base md:text-lg leading-relaxed text-[var(--color-graphite)] mb-6">
                {f.challenge_para_1 ?? "Checkout is one of the most consequential moments in a product journey — the\n                place where trust, design, speed, and localization all converge into a single\n                decision: will this person complete the transaction?"}
              </p>
              <p className="text-base leading-relaxed text-[var(--color-graphite)] mb-6">
                {f.challenge_para_2 ?? "But it is often explained like infrastructure. The product conversation focuses\n                on what it technically supports instead of what it strategically unlocks. The\n                challenge was to articulate why checkout quality matters for growth, trust,\n                localization, conversion, and operational scale — without reducing the product\n                to a feature list."}
              </p>

              {/* Pull quote */}
              <blockquote
                className="border-l-2 border-[var(--color-rust)] pl-6 py-2 my-8"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.2rem, 2vw, 1.5rem)",
                  fontWeight: 400,
                  color: "var(--color-ink)",
                  fontStyle: "italic",
                  lineHeight: 1.3,
                }}
              >
                {f.pull_quote_1 ?? "The job was not only to describe checkout. It was to make people feel why\n                checkout quality changes the whole business."}
              </blockquote>
            </div>
          </div>
        </div>
      </div>

      {/* {f.contributions_heading_1 ?? "Contributions"} */}
      <div className="border-t border-[var(--color-chalk)] py-20 bg-[var(--color-chalk)]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="doc-line mb-12">
            <span>Contributions</span>
          </div>
          <div className="grid md:grid-cols-2 gap-0">
            {contributions.map((item, i) => (
              <div
                key={i}
                className="flex gap-6 py-8 border-b border-[var(--color-chalk)] last:border-b-0 md:odd:border-r md:odd:pr-12 md:even:pl-12"
              >
                <span className="font-mono text-xs text-[var(--color-muted-foreground)] flex-shrink-0 w-6 pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3
                    className="text-sm font-medium text-[var(--color-ink)] mb-2"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
                  >
                    {item.label}
                  </h3>
                  <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* {f.artifacts_heading_1 ?? "Artifacts"} */}
      <div className="border-t border-[var(--color-chalk)] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="doc-line mb-6">
                <span>Artifacts</span>
              </div>
              <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                {f.artifacts_description_1 ?? "Deliverables from the engagement. Some are publicly available; others are\n                internal documents shared in sanitized form."}
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="flex flex-col gap-0">
                {artifacts.map((artifact, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-6 py-5 border-b border-[var(--color-chalk)]"
                  >
                    <span
                      className="text-[10px] font-medium tracking-wider uppercase px-2 py-1 rounded-sm flex-shrink-0"
                      style={{ background: "rgba(177,77,47,0.08)", color: "var(--color-rust)" }}
                    >
                      {artifact.label}
                    </span>
                    <span className="text-sm text-[var(--color-ink)] flex-1">{artifact.name}</span>
                    <span className="text-xs text-[var(--color-muted-foreground)] hidden sm:block">
                      {artifact.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* {f.outcomes_heading_1 ?? "Outcomes"} */}
      <div className="border-t border-[var(--color-chalk)] py-20 bg-[var(--color-ink)] text-[var(--color-paper)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-block w-6 h-px bg-[var(--color-chalk)]/30" />
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[var(--color-chalk)]/40">
                  Outcomes
                </span>
              </div>
            </div>
            <div className="md:col-span-2">
              <ul className="flex flex-col gap-5">
                {[
                  "Created a more coherent public story for Chargebee Checkout — one that treated the product as an experience layer, not just a feature set.",
                  "Supported launch readiness across content, messaging, and internal artifacts — ensuring that buyers and the internal team were aligned on what mattered.",
                  "Turned a complex capability set into a more legible experience narrative that made the product easier to explain, demonstrate, and remember.",
                ].map((outcome, i) => (
                  <li key={i} className="flex items-start gap-6">
                    <span className="font-mono text-xs text-[var(--color-chalk)]/30 flex-shrink-0 w-6 pt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-[var(--color-chalk)]/80 leading-relaxed">
                      {outcome}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* {f.next_link_label_1 ?? "Next"} project */}
      <div className="border-t border-[var(--color-chalk)] pt-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="doc-line mb-8">
          <span>Next</span>
        </div>
        <Link
          href="/work/chargebee-premium-support"
          className="group inline-flex items-end gap-6 hover:opacity-80 transition-opacity"
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              fontWeight: 400,
              color: "var(--color-ink)",
              letterSpacing: "-0.02em",
            }}
          >
            {f.next_project_title_1 ?? "Premium Support"}
          </h2>
          <div className="mb-2 w-10 h-10 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] group-hover:bg-[var(--color-ink)] transition-all">
            <ArrowUpRight size={16} className="text-[var(--color-muted-foreground)] group-hover:text-[var(--color-paper)] transition-colors" />
          </div>
        </Link>
      </div>
    </div>
  );
}
