import type { Metadata } from "next";
import AboutPageClient from "@/components/views/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Aairi Metrics Consulting Limited",
  description:
    "Learn about Aairi-Metrics Consulting Limited. We are a professional MERL consulting firm providing monitoring, evaluation, research, and learning services across Africa.",
  alternates: {
    canonical: "https://aairimetrics.com/about",
  },
  openGraph: {
    title: "About Us | Aairi Metrics Consulting Limited",
    description:
      "Aairi-Metrics is a professional MERL consulting firm empowering development partners, governments, and NGOs across Africa with evidence-based research and evaluation.",
    url: "https://aairimetrics.com/about",
    siteName: "Aairi Metrics Consulting Limited",
    images: [
      {
        url: "/about-company.png",
        width: 1200,
        height: 630,
        alt: "About Aairi Metrics Consulting Limited",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Aairi Metrics Consulting Limited",
    description:
      "Empowering organizations across Africa with sound MERL evidence and strategic insights.",
    images: ["/about-company.png"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
