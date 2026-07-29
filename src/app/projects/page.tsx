import type { Metadata } from "next";
import ProjectsPageClient from "@/components/views/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Aairi Metrics Consulting Limited",
  description:
    "Explore MERL projects by Aairi Metrics: Climate Resilience in Plateau State, Maternal & Child Health Service Delivery Monitoring in Akwa Ibom State, Nigeria.",
  alternates: {
    canonical: "https://aairimetrics.com/projects",
  },
  openGraph: {
    title: "Projects & Case Studies | Aairi Metrics Consulting Limited",
    description:
      "Independent Research, Field Coordination, and Evaluation Case Studies across Nigeria & Africa.",
    url: "https://aairimetrics.com/projects",
    siteName: "Aairi Metrics Consulting Limited",
    images: [
      {
        url: "/project2.png",
        width: 1200,
        height: 630,
        alt: "Aairi Metrics Climate Resilience Project",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Case Studies | Aairi Metrics Consulting Limited",
    description:
      "Field operations and independent research assignments in Health, Climate, and Agriculture.",
    images: ["/project2.png"],
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
