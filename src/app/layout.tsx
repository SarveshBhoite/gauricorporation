import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Gauri Corporation | Business Growth, Market Demand & Trade Consultancy India",
    template: "%s | Gauri Corporation",
  },
  description:
    "Gauri Corporation is India's premier business growth, market demand analysis, and export strategy consultancy for agriculture, manufacturing, textiles, and industrial enterprises.",
  keywords: [
    "Gauri Corporation",
    "business growth consultancy India",
    "market demand analysis",
    "agricultural export consultancy",
    "manufacturing market strategy",
    "India trade advisory",
    "commodity price intelligence",
    "export import consultancy India",
  ],
  authors: [{ name: "Gauri Corporation" }],
  creator: "Gauri Corporation",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Gauri Corporation",
    title: "Gauri Corporation | Business Growth & Market Strategy Consultancy",
    description:
      "Empowering Indian manufacturers, agro-producers, and exporters with market demand intelligence, domestic state arbitrage, and global export growth strategies.",
    images: [{ url: "/logo.png", width: 800, height: 600, alt: "Gauri Corporation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gauri Corporation | Business Growth & Market Strategy Consultancy",
    description:
      "Strategic market demand analysis, domestic & export advisory for Indian agriculture and manufacturing.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F5] text-[#141413] font-sans selection:bg-[#B81D1D]/15 selection:text-[#B81D1D]">
        {children}
      </body>
    </html>
  );
}
