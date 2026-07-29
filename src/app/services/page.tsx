import type { Metadata } from "next";
import ServicesPageClient from "@/components/views/ServicesPageClient";

export const metadata: Metadata = {
  title: "MERL Services | MEL System Design & Field Research in Africa",
  description:
    "Explore MERL services by Aairi Metrics: MEL System Design, Mixed-Methods Research, Baseline/Endline Assessments, Enumerator Training, and Data Dashboards.",
  alternates: {
    canonical: "https://aairimetrics.com/services",
  },
  openGraph: {
    title: "MERL Services | Aairi Metrics Consulting Limited",
    description:
      "End-to-end Monitoring, Evaluation, Research, and Learning services for development programs, NGOs, and governments across Africa.",
    url: "https://aairimetrics.com/services",
    siteName: "Aairi Metrics Consulting Limited",
    images: [
      {
        url: "/about-company.png",
        width: 1200,
        height: 630,
        alt: "Aairi Metrics MERL Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MERL Services | Aairi Metrics Consulting Limited",
    description:
      "MEL System Design, Primary Field Data Collection, Assessments & Interactive Dashboards across Africa.",
    images: ["/about-company.png"],
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
