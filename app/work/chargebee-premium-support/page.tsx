import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { fetchPage, useFields } from '../../../lib/vunora'

export const metadata: Metadata = {
  title: "Chargebee Premium Support",
  description: "Positioning support as a strategic accelerator for upmarket customers.",
};


export default async function PremiumSupportPage() {
  const { data: cmsPage } = await fetchPage('chargebee-premium-support')
  const f = useFields(cmsPage)
  const contributions = [
  {
    label: (f.data_contributions_1 ?? "Messaging architecture"),
    detail:
      (f.data_contributions_2 ?? "Created the full Premium Support messaging document spanning the sales cycle — from first awareness through evaluation and close."),
  },
  {
    label: (f.data_contributions_3 ?? "ICP framing"),
    detail:
      (f.data_contributions_4 ?? "Defined the ideal customer profile for Premium Support: upmarket customers with complex operations, high transaction volume, and low tolerance for resolution delays."),
  },
  {
    label: (f.data_contributions_5 ?? "Strategic benefit articulation"),
    detail:
      (f.data_contributions_6 ?? "Articulated Premium Support not as a safety net but as an operational accelerator — the difference between support that resolves and support that enables."),
  },
  {
    label: (f.data_contributions_7 ?? "Customer-facing collateral"),
    detail:
      (f.data_contributions_8 ?? "Created the customer-facing slides used by the sales team to explain, position, and differentiate Premium Support across deal conversations."),
  },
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
          {[(f.category_1 ?? "Sales Enablement"), "Messaging", "ICP Framing", "Collateral"].map((tag) => (
            <span
              key={f.tag_1 ?? tag}
              className="text-[10px] font-medium tracking-wider uppercase px-2 py-1 rounded-sm"
              style={{ background: "rgba(154,106,47,0.12)", color: "var(--color-brass)" }}
            >
              {f.tag_2 ?? tag}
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
              Premium Support
            </h1>
            <p
              className="text-lg text-[var(--color-graphite)] italic mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {f.subtitle_1 ?? "Positioning support as a strategic accelerator for upmarket customers."}
            </p>
            <div className="flex gap-6 text-xs text-[var(--color-muted-foreground)] font-mono">
              <span>{f.year_1 ?? "2025"}</span>
              <span>·</span>
              <span>{f.client_1 ?? "Chargebee"}</span>
              <span>·</span>
              <span>Sales Enablement</span>
            </div>
          </div>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed">
            {f.description_1 ?? "I worked on the messaging system for Premium Support, shaping how it was explained\n            across the sales cycle and translating a service layer into a strategic commercial\n            narrative."}
          </p>
        </div>
      </div>

      {/* Cover visual */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div
          className="w-full aspect-[16/7] rounded-sm overflow-hidden relative"
          style={{ background: "linear-gradient(135deg, #141a12 0%, #1e2a1a 40%, #253020 100%)" }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: "radial-gradient(ellipse at 40% 50%, #9a6a2f 0%, transparent 65%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="opacity-8 select-none"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(50px, 12vw, 160px)",
                fontWeight: 300,
                color: "#f4efe6",
                opacity: 0.06,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                textAlign: "center",
              }}
            >
              Premium Support
            </div>
          </div>
          <div className="absolute bottom-6 left-8 text-[var(--color-chalk)]/30 text-xs font-mono">
            [COVER SLOT — work/chargebee-premium-support/cover.jpg]
          </div>
        </div>
      </div>

      {/* Sensitivity note */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="flex items-start gap-4 px-5 py-4 border border-[var(--color-brass)]/30 rounded-sm bg-[var(--color-brass)]/5">
          <span className="text-[var(--color-brass)] text-xs mt-0.5">⚠</span>
          <p className="text-xs text-[var(--color-graphite)] leading-relaxed">
            {f.sensitivity_note_1 ?? "Some materials from this engagement are commercially sensitive. This case study\n            presents the strategic narrative, methodology, and sanitized artifacts rather than\n            confidential internal documents."}
          </p>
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
                {f.challenge_body_1 ?? "Support is often sold as a safety net. A thing that catches you when something\n                goes wrong. That framing keeps it in the cost center bucket — something\n                organizations pay for reluctantly."}
              </p>
              <p className="text-base leading-relaxed text-[var(--color-graphite)] mb-6">
                {f.challenge_body_2 ?? "The challenge here was to position Premium Support as something more valuable:\n                a serious enablement layer for larger customers who care about responsiveness,\n                confidence, and operational momentum. Not a fallback. A lever."}
              </p>

              <blockquote
                className="border-l-2 border-[var(--color-brass)] pl-6 py-2 my-8"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.2rem, 2vw, 1.5rem)",
                  fontWeight: 400,
                  color: "var(--color-ink)",
                  fontStyle: "italic",
                  lineHeight: 1.3,
                }}
              >
                {f.blockquote_1 ?? "The best support is invisible when things work and transformative when they\n                do not. The messaging had to make that visible."}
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
          <div className="flex flex-col gap-0">
            {contributions.map((item, i) => (
              <div
                key={i}
                className="grid md:grid-cols-[200px_1fr] gap-8 py-8 border-b border-[var(--color-chalk)]"
              >
                <h3
                  className="text-sm font-medium text-[var(--color-ink)]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
                >
                  {item.label}
                </h3>
                <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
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
            <div className="md:col-span-2 flex flex-col gap-5">
              {[
                "Aligned sales-facing storytelling across a service that previously had inconsistent positioning depending on who was selling it.",
                "Made the offer easier to explain and differentiate — so that sales conversations could focus on fit rather than definition.",
                "Shifted the internal and external narrative from generic support to strategic value, changing how the team thought about and priced the product.",
              ].map((outcome, i) => (
                <div key={i} className="flex items-start gap-6">
                  <span className="font-mono text-xs text-[var(--color-chalk)]/30 flex-shrink-0 w-6 pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-[var(--color-chalk)]/80 leading-relaxed">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back to work */}
      <div className="border-t border-[var(--color-chalk)] pt-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="doc-line mb-8">
          <span>{f.all_work_heading_1 ?? "All work"}</span>
        </div>
        <Link
          href="/work"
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
            {f.back_to_work_title_1 ?? "Back to work overview"}
          </h2>
          <div className="mb-2 w-10 h-10 rounded-full border border-[var(--color-chalk)] flex items-center justify-center group-hover:border-[var(--color-ink)] group-hover:bg-[var(--color-ink)] transition-all">
            <ArrowUpRight size={16} className="text-[var(--color-muted-foreground)] group-hover:text-[var(--color-paper)] transition-colors" />
          </div>
        </Link>
      </div>
    </div>
  );
}
