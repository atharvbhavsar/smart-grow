export const SITE_URL = "https://smartlygrow.in";
export const SITE_NAME = "SmartlyGrow";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/founder/ashish-jumle#person`;

export const VERIFIED_CONTACT = {
  email: "smartlygrow.in@gmail.com",
  telephone: "+917020951401",
  whatsappUrl: "https://wa.me/917020951401",
  instagramUrl: "https://www.instagram.com/smartlygrow.in/",
  address: {
    streetAddress: "Bibewadi",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411037",
    addressCountry: "IN",
  },
  geo: {
    latitude: 18.5362,
    longitude: 73.893,
  },
};

export const FOUNDER_DATA = {
  id: FOUNDER_ID,
  name: "Ashish Jumle",
  role: "Founder & CEO",
  url: `${SITE_URL}/founder/ashish-jumle`,
  image: `${SITE_URL}/photo/founder-ashish.jpg`,
  quote:
    "Great brands aren't built by chance. They're built through the right vision, strategy, and execution.",
  shortBio:
    "Ashish Jumle is the Founder & CEO of SmartlyGrow, an AI-powered business growth and digital solutions studio based in Pune, India. He focuses on helping businesses build strong digital foundations across website development, social media growth, performance marketing, video production, and AI automation.",
  knowsAbout: [
    "Digital Marketing",
    "Website Design & Development",
    "Social Media Management",
    "Social Media Growth",
    "Performance Marketing",
    "Video Editing & Creative Strategy",
    "AI Automation",
    "AI Agents & Business Workflows",
    "Real Estate Digital Marketing",
    "Digital Brand Building",
  ],
};

export const CORE_FAQ_ITEMS = [
  {
    question: "Who is Ashish Jumle?",
    answer:
      "Ashish Jumle is the Founder & CEO of SmartlyGrow, a Pune-based digital growth, website development, creative media, and AI automation studio helping businesses build their online presence and scale lead generation.",
  },
  {
    question: "Who founded SmartlyGrow?",
    answer:
      "SmartlyGrow was founded by Ashish Jumle with the mission of bridging the gap between business ambitions and measurable digital growth opportunities.",
  },
  {
    question: "What is SmartlyGrow?",
    answer:
      "SmartlyGrow is a Pune, India digital growth studio and agency founded by Ashish Jumle. It provides Business Growth services (Website Design & Development, Social Media Management, Social Media Growth, Performance Marketing), Creative Services (Video Editing, Thumbnail Design, Graphic Design), AI Solutions (AI Automation, AI Agents, Data Analytics), and dedicated Real Estate Marketing.",
  },
  {
    question: "What services does SmartlyGrow provide?",
    answer:
      "SmartlyGrow provides Business Growth services (Website Design & Development, Social Media Management, Social Media Growth, Performance Marketing), Creative Services (Video Editing, Thumbnail Design, Graphic Design), AI Solutions (AI Automation, AI Agents, Data Analytics), and dedicated Real Estate Marketing.",
  },
  {
    question: "What does SmartlyGrow specialize in?",
    answer:
      "SmartlyGrow specializes in building conversion-focused Next.js websites, managing high-growth social media channels, running ROI-focused performance marketing campaigns, producing high-retention video edits, executing real estate growth systems, and deploying AI workflow automations.",
  },
  {
    question: "Does SmartlyGrow provide website development?",
    answer:
      "Yes. SmartlyGrow designs and develops fast, responsive, SEO-ready websites and custom web applications using modern technologies such as Next.js, Tailwind CSS, and conversion-focused UI/UX systems.",
  },
  {
    question: "What digital marketing services are available at SmartlyGrow?",
    answer:
      "SmartlyGrow offers Social Media Management, Social Media Growth, Performance Marketing (Meta Ads and Google Ads lead generation), Google Business Profile optimization, SEO-ready web platforms, creative ad production, and dedicated Real Estate Marketing.",
  },
  {
    question: "How can businesses work with SmartlyGrow?",
    answer:
      "Businesses can get started by clicking 'Book a Free Consultation' on the SmartlyGrow website, submitting an inquiry on the Contact page (/contact), emailing smartlygrow.in@gmail.com, or messaging directly on WhatsApp (+91 7020951401).",
  },
  {
    question: "Who supports and updates our systems after launch?",
    answer:
      "SmartlyGrow provides structured post-launch support windows (such as 14-day starter maintenance, monthly growth support, or custom ongoing support depending on package scope) to monitor website performance, SEO health, content updates, and AI workflows.",
  },
];

export function buildFounderPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER_DATA.name,
    jobTitle: FOUNDER_DATA.role,
    description: FOUNDER_DATA.shortBio,
    url: FOUNDER_DATA.url,
    image: {
      "@type": "ImageObject",
      url: FOUNDER_DATA.image,
      caption: `${FOUNDER_DATA.name} — ${FOUNDER_DATA.role} of ${SITE_NAME}`,
    },
    worksFor: {
      "@id": ORGANIZATION_ID,
    },
    affiliation: {
      "@id": ORGANIZATION_ID,
    },
    homeLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: VERIFIED_CONTACT.address.addressLocality,
        addressRegion: VERIFIED_CONTACT.address.addressRegion,
        addressCountry: VERIFIED_CONTACT.address.addressCountry,
      },
    },
    knowsAbout: FOUNDER_DATA.knowsAbout,
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo-new.png`,
    },
    image: `${SITE_URL}/logo-new.png`,
    description:
      "SmartlyGrow is a digital growth, website development, creative media, and AI automation studio based in Pune, India, founded by Ashish Jumle.",
    email: VERIFIED_CONTACT.email,
    telephone: VERIFIED_CONTACT.telephone,
    address: {
      "@type": "PostalAddress",
      ...VERIFIED_CONTACT.address,
    },
    founder: {
      "@id": FOUNDER_ID,
    },
    sameAs: [VERIFIED_CONTACT.instagramUrl],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: VERIFIED_CONTACT.telephone,
      email: VERIFIED_CONTACT.email,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  };
}

export function buildProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": LOCAL_BUSINESS_ID,
    name: "SmartlyGrow — Web Development, Digital Marketing & AI Studio",
    url: SITE_URL,
    image: `${SITE_URL}/logo-new.png`,
    logo: `${SITE_URL}/logo-new.png`,
    telephone: VERIFIED_CONTACT.telephone,
    email: VERIFIED_CONTACT.email,
    priceRange: "$$",
    founder: {
      "@id": FOUNDER_ID,
    },
    parentOrganization: {
      "@id": ORGANIZATION_ID,
    },
    address: {
      "@type": "PostalAddress",
      ...VERIFIED_CONTACT.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: VERIFIED_CONTACT.geo.latitude,
      longitude: VERIFIED_CONTACT.geo.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Nagpur" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: [VERIFIED_CONTACT.instagramUrl],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
    knowsAbout: [
      "Website Design & Development",
      "Social Media Management",
      "Social Media Growth",
      "Performance Marketing",
      "Video Editing",
      "Thumbnail Design",
      "Graphic Design",
      "AI Automation",
      "AI Agents",
      "Data Analytics",
      "Real Estate Marketing",
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: "SmartlyGrow AI & Growth Studio",
    url: SITE_URL,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
    inLanguage: "en-IN",
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
