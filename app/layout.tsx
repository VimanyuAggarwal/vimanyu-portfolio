import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { CommandMenu } from "@/components/command-menu";
import { Footer } from "@/components/footer";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display-loaded",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vimanyu Aggarwal — Product storytelling, systems, writing, and life notes",
    template: "%s — Vimanyu Aggarwal",
  },
  description:
    "The digital home of Vimanyu Aggarwal: selected work, essays, living notes, trips, photos, and the evolving documentary of a life in product, story, and systems.",
  metadataBase: new URL("https://vimanyuaggarwal.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vimanyuaggarwal.com",
    siteName: "Vimanyu Aggarwal",
    title: "Vimanyu Aggarwal — Product storytelling, systems, writing, and life notes",
    description:
      "The digital home of Vimanyu Aggarwal: selected work, essays, living notes, trips, photos, and the evolving documentary of a life in product, story, and systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vimanyu Aggarwal",
    description: "Product storytelling, systems, writing, and life notes.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable}`}
      style={
        {
          "--font-display": "var(--font-display-loaded), 'Instrument Serif', Georgia, serif",
          "--font-sans": "var(--font-sans-loaded), 'Inter', system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <body className="grain min-h-screen">
        <Nav />
        <CommandMenu />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
