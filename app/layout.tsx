import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { CommandMenu } from "@/components/command-menu";
import { Footer } from "@/components/footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display-loaded",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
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
      className={`${cormorant.variable} ${manrope.variable}`}
      style={
        {
          "--font-display": "var(--font-display-loaded), 'Cormorant Garamond', Georgia, serif",
          "--font-sans": "var(--font-sans-loaded), 'Manrope', system-ui, sans-serif",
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
