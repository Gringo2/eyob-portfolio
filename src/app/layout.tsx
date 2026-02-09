import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import Script from "next/script";

export const metadata: Metadata = {
  title: "Eyob Egzio | AI-Native System Architect • Technical Builder",
  description: "Senior Software Architect specializing in AI-native developer tools, distributed systems, and intelligent automation. Translating complex system requirements into working ethereal reality.",
  keywords: [
    "AI-Native Architecture",
    "System Design",
    "Go",
    "Rust",
    "Distributed Systems",
    "LLM Orchestration",
    "Software Engineering",
    "Tech Lead",
    "Developer Experience",
  ],
  authors: [{ name: "Eyob Egzio" }],
  creator: "Eyob Egzio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eyobegzio.com",
    title: "Eyob Egzio | AI-Native System Architect",
    description: "Building the foundations for the next era of AI-native engineering. Systems, abstraction, and high-bandwidth cognitive leverage.",
    siteName: "Eyob Egzio Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Eyob Egzio Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eyob Egzio | AI-Native System Architect",
    description: "Building AI-native developer tools and high-scale distributed systems.",
    creator: "@eyobegzio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Eyob Egzio",
    "jobTitle": "System Architect",
    "description": "Software architect focusing on AI-native developer tools and distributed systems.",
    "url": "https://eyobegzio.com",
    "sameAs": [
      "https://github.com/eyobegzio",
      "https://linkedin.com/in/eyobegzio",
      "https://twitter.com/eyobegzio"
    ]
  };

  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white selection:bg-blue-500/30`}
      >
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="bg-noise pointer-events-none opacity-[0.03]"></div>
        {children}
      </body>
    </html>
  );
}
