import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aairi Metrics Consulting Limited | MERL Services in Africa",
    template: "%s | Aairi Metrics Consulting Limited",
  },
  description:
    "Aairi-Metrics Consulting delivers professional Monitoring, Evaluation, Research, and Learning (MERL) services that help organizations generate credible evidence, strengthen accountability, and improve program outcomes across Africa.",
  keywords: [
    "MERL Services Africa",
    "Monitoring and Evaluation Nigeria",
    "MEL System Design",
    "Data Collection Abuja",
    "Climate Resilience Assessment",
    "Maternal Health Service Monitoring",
    "Capacity Building MERL",
    "Data Dashboards Nigeria",
  ],
  authors: [{ name: "Aairi Metrics Consulting Limited" }],
  creator: "Aairi Metrics Consulting Limited",
  metadataBase: new URL("https://aairimetrics.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aairimetrics.com",
    title: "Aairi Metrics Consulting Limited | Evidence-Based Impact",
    description:
      "Gateway to Insight. Generating quality data and evaluation systems that strengthen programs and inform sustainable decisions across Africa.",
    siteName: "Aairi Metrics Consulting Limited",
    images: [
      {
        url: "/about-company.png",
        width: 1200,
        height: 630,
        alt: "Aairi Metrics Consulting Limited",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aairi Metrics Consulting Limited | MERL Services in Africa",
    description:
      "Professional Monitoring, Evaluation, Research, and Learning (MERL) services that help organizations generate credible evidence.",
    images: ["/about-company.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a2540",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Aairi Metrics Consulting Limited",
    "url": "https://aairimetrics.com",
    "logo": "https://aairimetrics.com/icon.svg",
    "image": "https://aairimetrics.com/about-company.png",
    "description":
      "Aairi-Metrics Consulting delivers professional Monitoring, Evaluation, Research, and Learning (MERL) services that help organizations generate credible evidence, strengthen accountability, and improve program outcomes across Africa.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abuja",
      "addressRegion": "FCT",
      "addressCountry": "NG"
    },
    "knowsAbout": [
      "MEL System Design",
      "Field Data Collection",
      "Third-Party Monitoring",
      "Research & Evaluations",
      "Capacity Building"
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-brand-gray text-slate-900">
        <Navbar />
        <main className="flex-grow pt-16 md:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
