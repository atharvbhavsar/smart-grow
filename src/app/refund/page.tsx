import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Review the Refund and Cancellation Policy of SmartlyGrow for custom website development, marketing retainers, creative production, and AI automation services.",
  alternates: {
    canonical: "https://smartlygrow.in/refund",
  },
  openGraph: {
    title: "Refund & Cancellation Policy | SmartlyGrow",
    description:
      "Clear refund, milestone, and cancellation policy terms for SmartlyGrow services.",
    url: "https://smartlygrow.in/refund",
    siteName: "SmartlyGrow",
    images: [{ url: "/logo-new.png", width: 1200, height: 630, alt: "SmartlyGrow Refund Policy" }],
    type: "website",
  },
};

export default function RefundPolicyPage() {
  return (
    <main className="flex-1 py-16 sm:py-24 bg-white font-sans text-left">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
          Refund &amp; Cancellation Policy
        </h1>
        <div className="prose prose-slate space-y-6 text-sm text-slate-600 leading-relaxed">
          <p className="font-semibold text-slate-800">Effective Date: June 28, 2026</p>
          <p>
            At SmartlyGrow, every project begins with a mutually agreed scope, timeline, and milestone breakdown prior to initiation. This Refund &amp; Cancellation Policy explains how project cancellations and milestone refunds are handled.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-4">1. Milestone-Based Projects</h2>
          <p>
            Custom website development, creative production, and AI automation projects are structured around clearly defined delivery milestones. Payments made for completed and approved milestones are non-refundable once deliverables have been handed over.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-4">2. Project Cancellation Prior to Kickoff</h2>
          <p>
            If a client requests cancellation before design, engineering, or campaign execution begins, any unused advance deposit beyond initial discovery and onboarding resource allocation is eligible for review under the signed Service Agreement.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-4">3. Monthly Retainers &amp; Ongoing Services</h2>
          <p>
            For ongoing social media management, performance marketing, or support retainers, cancellation requests must be communicated prior to the next billing cycle. Ad spend paid directly to third-party advertising platforms (such as Meta or Google) is governed by those platforms&apos; policies.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-4">4. Contact for Clarification</h2>
          <p>
            For questions regarding billing or project scope, contact our team directly at{" "}
            <a href="mailto:smartlygrow.in@gmail.com" className="text-blue-600 font-semibold hover:underline">
              smartlygrow.in@gmail.com
            </a>{" "}
            or visit our{" "}
            <Link href="/contact" className="text-blue-600 font-semibold hover:underline">
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
