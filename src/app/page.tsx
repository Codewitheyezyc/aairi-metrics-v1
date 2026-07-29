import type { Metadata } from "next";
import HomePageClient from "@/components/views/HomePageClient";

export const metadata: Metadata = {
  title: "Aairi Metrics Consulting Limited | MERL Services in Africa",
  description:
    "Aairi-Metrics Consulting delivers professional Monitoring, Evaluation, Research, and Learning (MERL) services that help organizations generate credible evidence, strengthen accountability, and improve program outcomes across Africa.",
  alternates: {
    canonical: "https://aairimetrics.com",
  },
  openGraph: {
    title: "Aairi Metrics Consulting Limited | Evidence-Based Impact",
    description:
      "Gateway to Insight. Generating quality data and evaluation systems that strengthen programs and inform sustainable decisions across Africa.",
    url: "https://aairimetrics.com",
    siteName: "Aairi Metrics Consulting Limited",
    images: [
      {
        url: "/about-company.png",
        width: 1200,
        height: 630,
        alt: "Aairi Metrics Consulting Limited",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aairi Metrics Consulting Limited | MERL Services in Africa",
    description:
      "Professional Monitoring, Evaluation, Research, and Learning (MERL) services across Africa.",
    images: ["/about-company.png"],
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
