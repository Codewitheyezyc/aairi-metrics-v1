import type { Metadata } from "next";
import ContactPageClient from "@/components/views/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Aairi Metrics Consulting Limited",
  description:
    "Get in touch with Aairi Metrics Consulting Limited in Abuja, Nigeria. Reach out for MERL consulting, baseline assessments, field data collection, and evaluations.",
  alternates: {
    canonical: "https://aairimetrics.com/contact",
  },
  openGraph: {
    title: "Contact Us | Aairi Metrics Consulting Limited",
    description:
      "Start a collaboration with Aairi Metrics. Office located at 18A Biltmore Homes Estate, Galadimawa, Abuja, Nigeria.",
    url: "https://aairimetrics.com/contact",
    siteName: "Aairi Metrics Consulting Limited",
    images: [
      {
        url: "/about-company.png",
        width: 1200,
        height: 630,
        alt: "Contact Aairi Metrics Consulting Limited",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Aairi Metrics Consulting Limited",
    description:
      "Get in touch for MERL consulting, evaluations, and field data collection across Africa.",
    images: ["/about-company.png"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
