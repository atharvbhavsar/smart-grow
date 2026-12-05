import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceCategoryClient from "@/components/services/ServiceCategoryClient";
import JsonLd from "@/components/seo/JsonLd";
import { LOCAL_BUSINESS_ID, SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

interface Props {
  params: Promise<{ category: string }>;
}

const META_MAP: Record<string, { title: string; label: string; description: string; keywords: string[]; offers: string[] }> = {
  "business-growth": {
    title: "Website Development, Social Media & Performance Marketing",
    label: "Business Growth",
    description:
      "Scale your business with SmartlyGrow's Business Growth services in Pune: Website Design & Development, Social Media Management, Social Media Growth, and Performance Marketing.",
    keywords: [
      "Website Design & Development",
      "Social Media Management",
      "Social Media Growth",
      "Performance Marketing",
      "Website Development Company Pune",
      "Digital Marketing Agency Pune",
    ],
    offers: [
      "Website Design & Development",
      "Social Media Management",
      "Social Media Growth",
      "Performance Marketing",
    ],
  },
  "creative-services": {
    title: "Video Editing, Thumbnail Design & Graphic Design",
    label: "Creative Services",
    description:
      "Elevate your brand with high-retention Video Editing, click-focused Thumbnail Design, and custom Graphic Design services from SmartlyGrow in Pune.",
    keywords: [
      "Video Editing",
      "Thumbnail Design",
      "Graphic Design",
      "Creative Services Pune",
      "Reel Editing Studio",
    ],
    offers: ["Video Editing", "Thumbnail Design", "Graphic Design"],
  },
  "ai-solutions": {
    title: "AI Automation, AI Agents & Data Analytics",
    label: "AI Solutions",
    description:
      "Streamline workflows and operations with AI Automation pipelines, autonomous AI Agents, and live Data Analytics dashboards built by SmartlyGrow in Pune.",
    keywords: [
      "AI Automation",
      "AI Agents",
      "Data Analytics",
      "AI Automation Company Pune",
      "AI Development Company Pune",
    ],
    offers: ["AI Automation", "AI Agents", "Data Analytics"],
  },
};

export async function generateStaticParams() {
  return [
    { category: "business-growth" },
    { category: "creative-services" },
    { category: "ai-solutions" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const meta = META_MAP[category];

  if (!meta) {
    return {
      title: "Service Category Not Found",
    };
  }

  const canonical = `${SITE_URL}/services/${category}`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${meta.title} | SmartlyGrow`,
      description: meta.description,
      url: canonical,
      type: "website",
      images: [
        {
          url: "/logo-new.png",
          alt: `${meta.label} — SmartlyGrow`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${meta.title} | SmartlyGrow`,
      description: meta.description,
      images: ["/logo-new.png"],
    },
  };
}

export default async function ServiceCategoryPage({ params }: Props) {
  const { category } = await params;
  const meta = META_MAP[category];

  if (!meta) {
    notFound();
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": meta.label,
    "serviceType": meta.title,
    "description": meta.description,
    "url": `${SITE_URL}/services/${category}`,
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
      "name": `${meta.label} Offerings`,
      "itemListElement": meta.offers.map((offerName) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": offerName,
        },
      })),
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: `${SITE_URL}/services` },
    { name: meta.label, url: `${SITE_URL}/services/${category}` },
  ]);

  return (
    <>
      <JsonLd schema={serviceSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <ServiceCategoryClient categorySlug={category} />
    </>
  );
}
