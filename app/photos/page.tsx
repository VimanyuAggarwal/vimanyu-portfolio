import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { fetchPage, useFields } from '../../lib/vunora'

export const metadata: Metadata = {
  title: "Photos",
  description: "A curated archive of frames worth keeping.",
};



const gradients = [
  "linear-gradient(135deg, #1a2a3a 0%, #0d1822 100%)",
  "linear-gradient(160deg, #2a1a1a 0%, #1a0f0f 100%)",
  "linear-gradient(145deg, #1a2518 0%, #0f180d 100%)",
  "linear-gradient(150deg, #1e2025 0%, #12141a 100%)",
];

export default function PhotosPage() {
  const { data: cmsPage } = fetchPage('photos')
  const f = useFields(cmsPage)
  const series = [
  {
    name: "Tokyo in side streets",
    place: (f.data_series_1 ?? "Tokyo, Japan"),
    date: (f.data_series_2 ?? "February 2026"),
    count: 12,
    accent: (f.data_series_3 ?? "var(--color-midnight)"),
    lightAccent: "#1a2a3a",
  },
];
  const featuredPhotos = [
  {
    title: (f.data_featuredPhotos_4 ?? "Station platform, blue hour"),
    place: "Tokyo, Japan",
    date: (f.data_featuredPhotos_6 ?? "February 14, 2026"),
    caption: (f.data_featuredPhotos_7 ?? "Waiting becomes its own mood."),
    size: (f.data_featuredPhotos_8 ?? "tall"),
  },
  {
    title: (f.data_featuredPhotos_9 ?? "Convenience store, 3am"),
    place: (f.data_featuredPhotos_10 ?? "Shinjuku, Tokyo"),
    date: (f.data_featuredPhotos_11 ?? "February 15, 2026"),
    caption: (f.data_featuredPhotos_12 ?? "The city stays on because someone always needs it to."),
    size: (f.data_featuredPhotos_13 ?? "wide"),
  },
  {
    title: (f.data_featuredPhotos_14 ?? "Alley geometry"),
    place: (f.data_featuredPhotos_15 ?? "Yanaka, Tokyo"),
    date: (f.data_featuredPhotos_16 ?? "February 16, 2026"),
    caption: (f.data_featuredPhotos_17 ?? "Old neighborhoods hold their shape long after everything around them changes."),
    size: (f.data_featuredPhotos_18 ?? "square"),
  },
  {
    title: (f.data_featuredPhotos_19 ?? "Umbrella field"),
    place: (f.data_featuredPhotos_20 ?? "Shibuya, Tokyo"),
    date: (f.data_featuredPhotos_21 ?? "February 17, 2026"),
    caption: (f.data_featuredPhotos_22 ?? "Coordination without communication."),
    size: "square",
  },
];
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="doc-line mb-10">
          <span>Photos</span>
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
            {f.heading_1 ?? "Frames I keep returning to."}
          </h1>
          <p className="text-base text-[var(--color-graphite)] leading-relaxed">
            {f.para_1 ?? "Not because they are perfect, but because they hold a feeling I do not want to lose. Photography is memory with better compression."}
          </p>
        </div>

        {/* View modes */}
        <div className="flex gap-3 mb-12">
          {["Featured", (f.archive_label_1 ?? "Contact sheet"), "By place", "By year"].map((mode, i) => (
            <button
              key={mode}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                i === 0
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]"
                  : "border-[var(--color-chalk)] text-[var(--color-graphite)] hover:border-[var(--color-ink)]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Series header */}
        {series.map((s) => (
          <div key={f.series_header_1 ?? s.name} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    fontWeight: 400,
                    color: "var(--color-ink)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.name}
                </h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-xs text-[var(--color-muted-foreground)]">
                    <MapPin size={11} />
                    {f.series_place_1 ?? s.place}
                  </span>
                  <span className="text-xs text-[var(--color-muted-foreground)]">·</span>
                  <span className="text-xs text-[var(--color-muted-foreground)]">{f.series_date_1 ?? s.date}</span>
                  <span className="text-xs text-[var(--color-muted-foreground)]">·</span>
                  <span className="text-xs text-[var(--color-muted-foreground)]">
                    {f.series_count_1 ?? s.count} frames
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Masonry-style photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-16">
          {featuredPhotos.map((photo, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-sm group cursor-pointer ${
                photo.size === "tall"
                  ? "row-span-2"
                  : photo.size === "wide"
                  ? "col-span-2"
                  : ""
              }`}
              style={{
                background: gradients[i % gradients.length],
                aspectRatio: photo.size === "tall" ? "3/4" : photo.size === "wide" ? "16/9" : "1",
              }}
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[var(--color-midnight)]/0 group-hover:bg-[var(--color-midnight)]/50 transition-all duration-300" />

              {/* Caption on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                style={{ background: "linear-gradient(to top, rgba(15,23,32,0.9), transparent)" }}
              >
                <p className="text-xs font-medium text-[var(--color-paper)] mb-1">{f.photo_title_1 ?? photo.title}</p>
                <p className="text-[10px] text-[var(--color-chalk)]/70 italic">{f.photo_caption_1 ?? photo.caption}</p>
              </div>

              {/* Slot label */}
              <div className="absolute top-2 right-2 text-[8px] font-mono text-white/15">
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>

        {/* Contact sheet row */}
        <div className="mb-16">
          <div className="doc-line mb-6">
            <span>Contact sheet</span>
          </div>
          <div className="grid grid-cols-6 md:grid-cols-12 gap-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-sm overflow-hidden relative cursor-pointer group"
                style={{
                  background: `hsl(${200 + i * 12}, 20%, ${15 + (i % 4) * 5}%)`,
                }}
              >
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                <div className="absolute bottom-0.5 right-0.5 text-[6px] font-mono text-white/20">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Archive placeholder */}
        <div className="py-16 border-t border-[var(--color-chalk)]">
          <div className="doc-line mb-8">
            <span>{f.archive_header_1 ?? "Archive import"}</span>
          </div>
          <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed max-w-md">
            {f.archive_para_1 ?? "Photos from earlier years are being curated and imported. The archive will grow as selections are made. Quantity is not the point — the frames worth keeping are."}
          </p>
        </div>
      </div>
    </div>
  );
}
