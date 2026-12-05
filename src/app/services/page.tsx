import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_URL,
  LOCAL_BUSINESS_ID,
  buildBreadcrumbSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Website Development, Digital Marketing & AI Services",
  description:
    "Explore SmartlyGrow's services in Pune: Website Design & Development, Social Media Management & Growth, Performance Marketing, Video Editing, Thumbnail & Graphic Design, AI Automation, AI Agents, Data Analytics, and Real Estate Marketing.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Website Development, Digital Marketing & AI Services | SmartlyGrow",
    description:
      "Full-suite Business Growth, Creative Services, AI Solutions, and Real Estate Marketing from SmartlyGrow, founded by Ashish Jumle.",
    url: `${SITE_URL}/services`,
    siteName: "SmartlyGrow",
    images: [
      {
        url: "/logo-new.png",
        width: 1200,
        height: 630,
        alt: "SmartlyGrow Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | SmartlyGrow",
    description:
      "Website development, social media growth, performance marketing, video editing, AI solutions, and real estate marketing.",
    images: ["/logo-new.png"],
  },
};

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Web Development, Digital Marketing, Creative Production & AI Automation",
    "provider": {
      "@id": LOCAL_BUSINESS_ID,
    },
    "areaServed": [
      { "@type": "City", "name": "Pune" },
      { "@type": "City", "name": "Nagpur" },
      { "@type": "Country", "name": "India" },
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "SmartlyGrow Services Catalog",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Website Design & Development", "url": `${SITE_URL}/services/business-growth` },
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Social Media Management & Growth", "url": `${SITE_URL}/services/business-growth` },
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Performance Marketing", "url": `${SITE_URL}/services/business-growth` },
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Video Editing, Thumbnail Design & Graphic Design", "url": `${SITE_URL}/services/creative-services` },
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "AI Automation, AI Agents & Data Analytics", "url": `${SITE_URL}/services/ai-solutions` },
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Real Estate Marketing", "url": `${SITE_URL}/portfolio?category=real-estate` },
        },
      ],
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: `${SITE_URL}/services` },
  ]);

  return (
    <main className="flex-1 bg-white font-sans pt-20">
      <JsonLd schema={serviceSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <ServicesGrid asH1={true} />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-slate-50/70 border border-slate-200/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950">
              Explore Service Categories &amp; Industry Solutions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Browse dedicated service pages led by{" "}
              <Link href="/founder/ashish-jumle" className="font-semibold text-blue-600 hover:underline">
                Ashish Jumle
              </Link>{" "}
              and the SmartlyGrow team.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/services/business-growth" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-blue-500 hover:text-blue-600 transition-colors">
              Business Growth
            </Link>
            <Link href="/services/creative-services" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-blue-500 hover:text-blue-600 transition-colors">
              Creative Services
            </Link>
            <Link href="/services/ai-solutions" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-blue-500 hover:text-blue-600 transition-colors">
              AI Solutions
            </Link>
            <Link href="/portfolio?category=real-estate" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-blue-500 hover:text-blue-600 transition-colors">
              Real Estate Marketing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
