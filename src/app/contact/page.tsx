import React from "react";
import type { Metadata } from "next";
import ContactFormClient from "@/components/contact/ContactFormClient";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, buildProfessionalServiceSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Book a Free Consultation — Contact Us",
  description: "Schedule a free consultation with SmartlyGrow in Pune. Discuss your website build, social media growth, performance marketing, video production, or AI automation.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Book a Free Consultation | SmartlyGrow Pune",
    description: "Contact SmartlyGrow in Bibewadi, Pune via form, email (smartlygrow.in@gmail.com), or WhatsApp (+91 7020951401).",
    url: `${SITE_URL}/contact`,
    siteName: "SmartlyGrow",
    images: [
      {
        url: "/logo-new.png",
        width: 1200,
        height: 630,
        alt: "SmartlyGrow Contact Consultation Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Free Consultation | SmartlyGrow",
    description: "Contact SmartlyGrow in Pune for websites, marketing, video production, and AI automation.",
    images: ["/logo-new.png"],
  },
};

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Book a Free Discovery Call - SmartlyGrow Pune",
    "url": "https://smartlygrow.in/contact",
    "description": "Schedule a 30-minute discovery call with SmartlyGrow engineers to map out website development, SEO, or AI automation solutions.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://smartlygrow.in"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Contact",
          "item": "https://smartlygrow.in/contact"
        }
      ]
    }
  };

  const localBusinessSchema = buildProfessionalServiceSchema();

  return (
    <>
      <JsonLd schema={contactPageSchema} />
      <JsonLd schema={localBusinessSchema} />
      <ContactFormClient />
    </>
  );
}
