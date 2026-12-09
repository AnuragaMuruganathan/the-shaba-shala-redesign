import type { Metadata, Viewport } from "next";
import MotionProvider from "@/components/MotionProvider";
import { Bodoni_Moda } from "next/font/google";
import "./globals.css";

// The logo and the original headings use a high-contrast Didone (aw-conqueror-didot, a domain-locked
// Adobe font). Bodoni Moda is the closest open Didone and has an optical-size axis, so it stays
// readable at body sizes. It is used for the whole site.
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-shaba-shala.vercel.app"),
  title: "Campuhan Wellness Retreat | The Shaba Shala at Balquisse Heritage",
  description:
    "Campuhan, a five-day wellness retreat at The Shaba Shala, Balquisse Heritage Hotel, Jimbaran, Bali: yoga, meditation, sound healing, Balinese ceremonies and workshops.",
  openGraph: {
    title: "Campuhan Wellness Retreat | The Shaba Shala",
    description: "Five days of yoga, healing and Balinese ceremony at Balquisse Heritage Hotel, Jimbaran.",
    images: [{ url: "/img/hero-exterior-1920.webp", width: 1920, height: 1286 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ebe7d7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bodoni.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2">
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
