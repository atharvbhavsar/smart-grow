import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Sparkles, TrendingUp, Cpu, Mail, MessageCircle, ChevronRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_URL,
  FOUNDER_DATA,
  FOUNDER_ID,
  VERIFIED_CONTACT,
  buildFounderPersonSchema,
  buildOrganizationSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/seo";

const FOUNDER_FAQS = [
  {
    question: "Who is Ashish Jumle?",
    answer:
      "Ashish Jumle is the Founder & CEO of SmartlyGrow, a digital growth, website development, creative media, and AI automation studio in Pune, India. He leads business growth strategy, digital brand building, website systems, performance marketing, and AI automation solutions.",
  },
  {
    question: "What company did Ashish Jumle found?",
    answer:
      "Ashish Jumle founded SmartlyGrow (smartlygrow.in) to bridge the gap between business ambitions and digital opportunities for emerging and established brands.",
  },
  {
    question: "What services does SmartlyGrow offer under Ashish Jumle's leadership?",
    answer:
      "SmartlyGrow delivers Business Growth services (Website Design & Development, Social Media Management, Social Media Growth, Performance Marketing), Creative Services (Video Editing, Thumbnail Design, Graphic Design), AI Solutions (AI Automation, AI Agents, Data Analytics), and dedicated Real Estate Marketing.",
  },
  {
    question: "How can businesses work with Ashish Jumle and SmartlyGrow?",
    answer:
      "Businesses can book a consultation through the Contact page (/contact), email smartlygrow.in@gmail.com, or message SmartlyGrow directly on WhatsApp (+91 7020951401).",
  },
];

export const metadata: Metadata = {
  title: "Ashish Jumle — Founder & CEO",
  description:
    "Meet Ashish Jumle, Founder & CEO of SmartlyGrow in Pune, India. Explore his vision, core focus areas across digital marketing, Next.js web development, creative media, and AI automation.",
  keywords: [
    "Ashish Jumle",
    "Ashish Jumle SmartlyGrow",
    "Ashish Jumle Founder",
    "SmartlyGrow Founder",
    "Ashish Jumle Digital Marketing",
    "Ashish Jumle Digital Marketing Agency",
    "SmartlyGrow CEO",
  ],
  alternates: {
    canonical: `${SITE_URL}/founder/ashish-jumle`,
  },
  openGraph: {
    title: "Ashish Jumle — Founder & CEO of SmartlyGrow",
    description:
      "Ashish Jumle founded SmartlyGrow to bridge the gap between business ambitions and digital opportunities through websites, marketing, creative media, and AI systems.",
    url: `${SITE_URL}/founder/ashish-jumle`,
    siteName: "SmartlyGrow",
    type: "profile",
    images: [
      {
        url: "/photo/founder-ashish.png",
        width: 1309,
        height: 1202,
        alt: "Ashish Jumle — Founder & CEO of SmartlyGrow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashish Jumle — Founder & CEO of SmartlyGrow",
    description:
      "Official founder profile of Ashish Jumle, Founder & CEO at SmartlyGrow.",
    images: ["/photo/founder-ashish.png"],
  },
};

export default function AshishJumleFounderPage() {
  const personSchema = buildFounderPersonSchema();
  const orgSchema = buildOrganizationSchema();
  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/founder/ashish-jumle/#profilepage`,
    url: `${SITE_URL}/founder/ashish-jumle`,
    name: "Ashish Jumle — Founder & CEO of SmartlyGrow",
    mainEntity: {
      "@id": FOUNDER_ID,
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Team", url: `${SITE_URL}/team` },
    { name: "Ashish Jumle — Founder & CEO", url: `${SITE_URL}/founder/ashish-jumle` },
  ]);
  const faqSchema = buildFaqSchema(FOUNDER_FAQS);

  const focusPillars = [
    {
      title: "Business Growth & Digital Strategy",
      description:
        "Website Design & Development, Social Media Management, Social Media Growth, and measurable Performance Marketing campaigns.",
      href: "/services/business-growth",
      icon: TrendingUp,
    },
    {
      title: "Creative Production & Brand Presence",
      description:
        "High-retention Video Editing, Thumbnail Design, Graphic Design, and dedicated Real Estate Marketing systems.",
      href: "/services/creative-services",
      icon: Sparkles,
    },
    {
      title: "AI Automation & Smart Workflows",
      description:
        "AI Automation pipelines, autonomous AI Agents, and Data Analytics that help modern teams scale operations.",
      href: "/services/ai-solutions",
      icon: Cpu,
    },
  ];

  return (
    <main className="flex-1 bg-white font-sans text-slate-900 pt-24 pb-20">
      <JsonLd schema={profilePageSchema} />
      <JsonLd schema={personSchema} />
      <JsonLd schema={orgSchema} />
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={faqSchema} />

      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <li>
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          </li>
          <li>
            <Link href="/about" className="hover:text-blue-600 transition-colors">
              About SmartlyGrow
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          </li>
          <li className="text-slate-900 font-bold" aria-current="page">
            Ashish Jumle (Founder &amp; CEO)
          </li>
        </ol>
      </nav>

      {/* Founder Profile Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-14">
        <div className="rounded-3xl bg-slate-50/70 border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-5 lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[320px] rounded-2xl sm:rounded-3xl overflow-hidden bg-white border-2 border-blue-200 shadow-lg">
                <div className="relative aspect-[1309/1202] w-full bg-slate-100">
                  <Image
                    src="/photo/founder-ashish.png"
                    alt="Ashish Jumle — Founder & CEO of SmartlyGrow"
                    width={1309}
                    height={1202}
                    priority
                    quality={95}
                    sizes="(max-width: 768px) 90vw, 320px"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-7 lg:col-span-8 space-y-4 text-center md:text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-extrabold uppercase tracking-widest">
                Founder Profile · SmartlyGrow
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
                Ashish Jumle
              </h1>

              <p className="text-base sm:text-lg font-bold text-blue-600">
                Founder &amp; CEO of{" "}
                <Link href="/" className="underline decoration-blue-300 hover:decoration-blue-600 underline-offset-4">
                  SmartlyGrow
                </Link>{" "}
                · Pune, Maharashtra, India
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {FOUNDER_DATA.shortBio}
              </p>

              <blockquote className="rounded-2xl bg-white border border-blue-100 p-4 sm:p-5 text-sm sm:text-base font-bold text-slate-900 leading-relaxed shadow-2xs">
                &ldquo;{FOUNDER_DATA.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-full shadow-sm transition-all min-h-[44px]"
                >
                  <span>Work With SmartlyGrow</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${VERIFIED_CONTACT.email}`}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs sm:text-sm font-bold px-5 py-3 rounded-full transition-all min-h-[44px]"
                >
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span>{VERIFIED_CONTACT.email}</span>
                </a>
                <a
                  href={VERIFIED_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs sm:text-sm font-bold px-5 py-3 rounded-full transition-all min-h-[44px]"
                >
                  <Globe className="h-4 w-4 text-blue-600" />
                  <span>@smartlygrow.in</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About SmartlyGrow & Core Expertise */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-14">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            Leadership Focus &amp; SmartlyGrow Capabilities
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
            With a belief that every business has the potential to become a remarkable brand,{" "}
            <strong className="text-slate-900">Ashish Jumle</strong> founded{" "}
            <strong className="text-slate-900">SmartlyGrow</strong> to bridge the gap between business ambitions and digital opportunities across four primary execution areas:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group bg-white rounded-2xl border border-slate-200/80 p-6 hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex p-3 rounded-xl bg-blue-50 text-blue-600 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-950 group-hover:text-blue-600 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 mt-5">
                  Explore Service <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Core Expertise Tags */}
        <div className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-4">
            Verified Areas of Focus
          </h3>
          <ul className="flex flex-wrap gap-2.5">
            {FOUNDER_DATA.knowsAbout.map((topic) => (
              <li
                key={topic}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Answer-Engine Optimization FAQ Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-2xs">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6">
            Key Facts &amp; Frequently Asked Questions About Ashish Jumle
          </h2>
          <div className="space-y-5">
            {FOUNDER_FAQS.map((faq) => (
              <div key={faq.question} className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
                <h3 className="text-base sm:text-lg font-bold text-slate-950">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-bold text-slate-600">
              <Link href="/portfolio" className="hover:text-blue-600 transition-colors">
                View SmartlyGrow Portfolio →
              </Link>
              <Link href="/team" className="hover:text-blue-600 transition-colors">
                Meet the Team →
              </Link>
              <Link href="/services" className="hover:text-blue-600 transition-colors">
                Explore Services →
              </Link>
            </div>

            <a
              href={`${VERIFIED_CONTACT.whatsappUrl}?text=Hello%20SmartlyGrow%20team,%20I%20would%20like%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
