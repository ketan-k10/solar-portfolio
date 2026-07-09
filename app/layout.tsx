import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

// TODO(ketan): set to your custom domain once pointed at Netlify.
const SITE_URL = "https://ketan-joshi.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.positioning} Engineer`,
    template: `%s · ${profile.name}`,
  },
  description:
    "Ketan Joshi — backend and applied-AI engineer. An explorable solar-system portfolio: distributed systems, LLM/RAG, vector search, system design. Software Engineer Intern at Brivo.",
  keywords: [
    "Ketan Joshi",
    "Software Engineer",
    "Backend Engineer",
    "Applied AI",
    "Distributed Systems",
    "RAG",
    "LangGraph",
    "Elasticsearch",
    "Go",
    "IIIT Pune",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} — ${profile.positioning} Engineer`,
    description: "An explorable solar-system portfolio. Backend + Applied AI.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name} — Portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.positioning} Engineer`,
    description: "An explorable solar-system portfolio. Backend + Applied AI.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  themeColor: "#05060b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
