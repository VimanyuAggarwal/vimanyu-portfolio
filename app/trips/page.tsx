import type { Metadata } from "next";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "Trips",
  description: "Travel archive. Places, routes, and the things that stayed.",
};

const trips = [
  {
    title: "Tokyo in side streets and convenience store light",
    slug: "tokyo-side-streets",
    place: "Tokyo, Japan",
    dates: "February 12–18, 2026",
    type: "Solo",
    summary:
      "A trip about pace, attention, and noticing what cities teach you when you stop rushing. Tokyo operates at a frequency I did not expect — relentless and quiet at the same time.",
    bestMemory:
      "Standing on a train platform at 6am, watching the city wake up through a convenience store window. Everything precise. Nothing hurrying.",
    learned: "A well-designed system is one where you feel supported without noticing the support.",
    featured: true,
    photos: 3,
  },
];


export default async function TripsPage() {
  const { data: cmsPage } = await fetchPage('trips')
  const f = useFields(cmsPage)
  const placeholders = [
  { label: (f.data_placeholders_7 ?? "Archive import pending"), sub: (f.data_placeholders_8 ?? "Pre-2026 trips") },
  { label: "Archive import pending", sub: (f.data_placeholders_10 ?? "2024 travels") },
  { label: "Archive import pending", sub: (f.data_placeholders_12 ?? "2023 travels") },
];
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="doc-line mb-10">
          <span>{f.header_1 ?? "Trips"}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-end mb-20">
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
            {f.hero_headline_1 ?? "I want to remember places the way they actually changed me."}
          </h1>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed">
            {f.hero_subline_1 ?? "Through routes, textures, wrong turns, conversations, weather, and whatever stayed in my head long after the trip ended. Not a highlight reel — a record."}
          </p>
        </div>

        {/* Map placeholder */}
        <div
          className="w-full aspect-[21/9] rounded-sm overflow-hidden mb-16 relative border border-[var(--color-chalk)]"
          style={{ background: "linear-gradient(160deg, #1a2333 0%, #0f1720 100%)" }}
        >
          {/* Subtle grid overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.2) 60px, rgba(255,255,255,0.2) 61px),
                repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,255,255,0.2) 60px, rgba(255,255,255,0.2) 61px)
              `,
            }}
          />
          {/* Tokyo marker */}
          <div className="absolute" style={{ top: "38%", left: "80%" }}>
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-[var(--color-brass)] relative">
                <div className="absolute inset-0 rounded-full bg-[var(--color-brass)] animate-ping opacity-50" />
              </div>
              <span className="text-[10px] font-mono text-[var(--color-chalk)]/50 mt-1 whitespace-nowrap">
                Tokyo
              </span>
            </div>
          </div>
          <div className="absolute bottom-4 left-6 text-[var(--color-chalk)]/20 text-xs font-mono">
            [MAP SLOT — interactive route map]
          </div>
        </div>

        {/* Year: 2026 */}
        <div className="mb-12">
          <div className="doc-line mb-10">
            <span>2026</span>
          </div>

          {trips.map((trip) => (
            <div
              key={trip.slug}
              className="grid md:grid-cols-[1fr_320px] gap-8 py-10 border-b border-[var(--color-chalk)] border-t"
            >
              {/* Left — content */}
              <div>
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-muted-foreground)]">
                    <MapPin size={12} />
                    {f.trip_place_1 ?? trip.place}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-muted-foreground)]">
                    <Calendar size={12} />
                    {f.trip_dates_1 ?? trip.dates}
                  </div>
                  <span className="text-[10px] font-medium tracking-wider uppercase px-2 py-0.5 rounded-sm bg-[var(--color-chalk)] text-[var(--color-graphite)]">
                    {f.trip_type_1 ?? trip.type}
                  </span>
                </div>

                <h2
                  className="mb-4 leading-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
                    fontWeight: 400,
                    color: "var(--color-ink)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {f.trip_title_1 ?? trip.title}
                </h2>

                <p className="text-sm text-[var(--color-graphite)] leading-relaxed mb-6 max-w-xl">
                  {f.trip_summary_1 ?? trip.summary}
                </p>

                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-[10px] font-medium tracking-wider uppercase text-[var(--color-muted-foreground)] mb-1.5">
                      {f.label_best_memory_1 ?? "Best memory"}
                    </div>
                    <p
                      className="text-sm leading-relaxed text-[var(--color-graphite)] italic"
                      style={{ fontFamily: "var(--font-display)", fontSize: "1rem" }}
                    >
                      &ldquo;{f.trip_best_memory_1 ?? trip.bestMemory}&rdquo;
                    </p>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium tracking-wider uppercase text-[var(--color-muted-foreground)] mb-1.5">
                      {f.label_learned_1 ?? "One thing I learned"}
                    </div>
                    <p className="text-sm text-[var(--color-graphite)] leading-relaxed">
                      {f.trip_learned_1 ?? trip.learned}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right — photo strip */}
              <div className="flex flex-col gap-2">
                {/* Hero photo */}
                <div
                  className="aspect-[4/5] rounded-sm overflow-hidden relative"
                  style={{
                    background: "linear-gradient(135deg, #1a2a3a 0%, #0f1720 100%)",
                  }}
                >
                  <div className="absolute bottom-3 right-3 text-[8px] font-mono text-white/20">
                    [PHOTO — tokyo_01.jpg]
                  </div>
                </div>
                {/* Thumbnails */}
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="aspect-square rounded-sm overflow-hidden"
                      style={{
                        background: `hsl(${210 + n * 15}, 25%, ${20 + n * 5}%)`,
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[var(--color-muted-foreground)]">
                    {trip.photos} photos
                  </span>
                  <button className="inline-flex items-center gap-1 text-xs text-[var(--color-brass)] hover:text-[var(--color-rust)] transition-colors">
                    {f.button_see_all_1 ?? "See all"} <ArrowUpRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Archive placeholders */}
        <div>
          <div className="doc-line mb-10">
            <span>Archive</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {placeholders.map((p, i) => (
              <div
                key={i}
                className="aspect-video rounded-sm border border-dashed border-[var(--color-chalk)] flex flex-col items-center justify-center gap-2 p-6 text-center"
              >
                <span className="text-xs font-medium text-[var(--color-muted-foreground)]">
                  {p.label}
                </span>
                <span className="text-[10px] text-[var(--color-muted-foreground)]/60">
                  {p.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
