import React from "react";
import type { Metadata } from "next";
import TeamPageClient from "@/components/team/TeamPageClient";
import JsonLd from "@/components/seo/JsonLd";
import { teamProfiles } from "@/data/teamData";
import { FOUNDER_ID, ORGANIZATION_ID, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Team — People Behind the Work",
  description:
    "Meet Founder & CEO Ashish Jumle and the leadership, marketing, and development team at SmartlyGrow in Pune.",
  alternates: {
    canonical: `${SITE_URL}/team`,
  },
  openGraph: {
    title: "Our Team | SmartlyGrow Digital & AI Studio Pune",
    description:
      "Meet Founder & CEO Ashish Jumle and the developers, marketers, and designers building high-performance digital systems at SmartlyGrow.",
    url: `${SITE_URL}/team`,
    siteName: "SmartlyGrow",
    images: [
      {
        url: "/photo/founder-ashish.png",
        width: 1309,
        height: 1202,
        alt: "Ashish Jumle and the SmartlyGrow Leadership Team",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Team | SmartlyGrow Pune",
    description:
      "Meet Founder & CEO Ashish Jumle and the SmartlyGrow marketing, creative, and engineering team.",
    images: ["/photo/founder-ashish.png"],
  },
};

export default function TeamPage() {
  const membersList = Object.values(teamProfiles);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://smartlygrow.in",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Team",
        "item": "https://smartlygrow.in/team",
      },
    ],
  };

  const teamSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "SmartlyGrow Team",
    "description": "The leadership, engineering, and creative specialists at SmartlyGrow Pune.",
    "numberOfItems": membersList.length,
    "itemListElement": membersList.map((m, index) => ({
      "@type": "Person",
      "position": index + 1,
      ...(m.slug === "aashish-jhumle" ? { "@id": FOUNDER_ID } : {}),
      "name": m.name,
      "jobTitle": m.role,
      "url": m.slug === "aashish-jhumle" ? `${SITE_URL}/founder/ashish-jumle` : `${SITE_URL}/team/${m.slug}`,
      "image": m.image.startsWith("http") ? m.image : `${SITE_URL}${m.image}`,
      "worksFor": {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        "name": "SmartlyGrow",
        "url": SITE_URL,
      },
    })),
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={teamSchema} />
      <TeamPageClient />
    </>
  );
}
