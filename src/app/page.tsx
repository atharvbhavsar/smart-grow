import React from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Trust } from "@/components/home/Trust";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { FounderSection } from "@/components/home/FounderSection";
import { ReadyToGrowCta } from "@/components/home/ReadyToGrowCta";
import { ClientReviewsSection } from "@/components/home/ClientReviewsSection";
// import { DarkVideoBanner } from "@/components/home/DarkVideoBanner";
import { SolutionsShowcase } from "@/components/home/SolutionsShowcase";
// import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
// import { TeamGrid } from "@/components/home/TeamGrid";
import { FaqAccordion } from "@/components/home/FaqAccordion";
// import { SocialPresence } from "@/components/home/SocialPresence";
import JsonLd from "@/components/seo/JsonLd";
import {
  CORE_FAQ_ITEMS,
  SITE_URL,
  buildOrganizationSchema,
  buildProfessionalServiceSchema,
  buildWebsiteSchema,
  buildFounderPersonSchema,
  buildFaqSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute:
      "SmartlyGrow — Web Development, Digital Marketing & AI Growth Studio in Pune",
  },
  description:
    "SmartlyGrow, founded by Ashish Jumle in Pune, helps businesses grow through website design & development, social media growth, performance marketing, video editing, AI automation, and real estate marketing.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "SmartlyGrow — Web Development, Digital Marketing & AI Growth Studio",
    description:
      "Founded by Ashish Jumle, SmartlyGrow builds high-converting Next.js websites, social media growth systems, performance marketing, creative video assets, and AI automation pipelines.",
    url: SITE_URL,
    siteName: "SmartlyGrow",
    images: [
      {
        url: "/logo-new.png",
        width: 1200,
        height: 630,
        alt: "SmartlyGrow — Web Development, Digital Marketing & AI Studio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartlyGrow — Web Development, Digital Marketing & AI Growth Studio",
    description:
      "Founded by Ashish Jumle in Pune. Website development, performance marketing, social media growth, video editing, and AI automation.",
    images: ["/logo-new.png"],
  },
};

export default function Home() {
  const organizationSchema = buildOrganizationSchema();
  const professionalServiceSchema = buildProfessionalServiceSchema();
  const websiteSchema = buildWebsiteSchema();
  const founderSchema = buildFounderPersonSchema();
  const faqSchema = buildFaqSchema(CORE_FAQ_ITEMS);

  return (
    <main className="flex-1 w-full bg-transparent">
      <JsonLd schema={organizationSchema} />
      <JsonLd schema={professionalServiceSchema} />
      <JsonLd schema={websiteSchema} />
      <JsonLd schema={founderSchema} />
      <JsonLd schema={faqSchema} />
      
      <Hero />
      <Trust />
      <ServicesGrid showCta={false} />
      <SolutionsShowcase />
      <FounderSection />
      <ReadyToGrowCta />
      <ClientReviewsSection />
      {/* <DarkVideoBanner /> */}
      {/* <SocialPresence /> */}
      {/* <TestimonialsCarousel /> */}
      {/* <TeamGrid /> */}
      <FaqAccordion />
    </main>
  );
}
