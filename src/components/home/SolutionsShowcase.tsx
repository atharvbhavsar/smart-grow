"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface SolutionItem {
  id: string;
  title: string;
  href: string;
  visual: React.ReactNode;
}

/**
 * 1. Grow Your Social Presence — Official LinkedIn, Instagram & YouTube platform emblems
 */
function SocialPresenceVisual() {
  return (
    <div className="relative w-36 max-w-full h-28 flex items-center justify-center mx-auto">
      {/* LinkedIn Back-Left */}
      <div className="absolute left-2 top-5 w-12 h-12 rounded-xl bg-[#0A66C2] shadow-md flex items-center justify-center -rotate-12 border border-white/80">
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </div>

      {/* YouTube Back-Right */}
      <div className="absolute right-2 top-5 w-12 h-12 rounded-xl bg-[#FF0000] shadow-md flex items-center justify-center rotate-12 border border-white/80">
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      </div>

      {/* Center Instagram Gradient Tile */}
      <div
        className="relative z-10 w-15 h-15 rounded-2xl shadow-xl flex items-center justify-center border-2 border-white"
        style={{
          background:
            "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
        }}
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 stroke-white fill-none" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-white stroke-none" />
        </svg>
      </div>
    </div>
  );
}

/**
 * 2. Create Engaging Content — Studio Cinema Lens & Brushed Aluminum Clapperboard
 */
function EngagingContentVisual() {
  return (
    <div className="relative w-36 max-w-full h-28 flex items-center justify-center mx-auto">
      <Image
        src="/solutions/video-editing.jpg"
        alt="Create Engaging Content — Video Editing & Production"
        width={400}
        height={400}
        quality={95}
        className="w-32 h-26 object-contain mix-blend-multiply"
      />
    </div>
  );
}

/**
 * 3. Generate More Leads — Official Google Ads & Meta Ads Emblems
 */
function GenerateLeadsVisual() {
  return (
    <div className="relative w-36 max-w-full h-28 flex items-center justify-center mx-auto">
      {/* Google Ads Official Tile */}
      <div className="absolute left-3 top-5 w-14 h-14 rounded-2xl bg-white border border-slate-200/90 shadow-md flex items-center justify-center -rotate-6">
        <svg viewBox="0 0 24 24" className="w-8 h-8" aria-hidden="true">
          <path d="M4.2 17.6L10.3 6.2C10.9 5.1 12.3 4.7 13.4 5.3C14.5 5.9 14.9 7.3 14.3 8.4L8.2 19.8C7.6 20.9 6.2 21.3 5.1 20.7C4 20.1 3.6 18.7 4.2 17.6Z" fill="#FBBC04" />
          <path d="M14.3 8.4L20.1 18.9C20.7 20 20.3 21.4 19.2 22C18.1 22.6 16.7 22.2 16.1 21.1L10.3 10.6C9.7 9.5 10.1 8.1 11.2 7.5C12.3 6.9 13.7 7.3 14.3 8.4Z" fill="#4285F4" />
          <circle cx="6.2" cy="18.7" r="2.7" fill="#34A853" />
        </svg>
      </div>

      {/* Meta Official Tile */}
      <div className="relative z-10 ml-8 mt-3 w-15 h-15 rounded-2xl bg-white border border-slate-200/90 shadow-xl flex items-center justify-center rotate-3">
        <svg viewBox="0 0 40 26" className="w-10 h-7" aria-hidden="true">
          <defs>
            <linearGradient id="leads-meta-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0081FB" />
              <stop offset="100%" stopColor="#0064E0" />
            </linearGradient>
          </defs>
          <path
            d="M11.4 5.2C7 5.2 3.8 8.9 3.8 13.3C3.8 17.7 6.8 21 10.7 21C13.8 21 16.1 18.9 19.2 13.8L20.9 11C23.4 6.9 25.7 5.2 28.8 5.2C33 5.2 36.2 8.8 36.2 13.2C36.2 17.6 33.1 21 29.1 21C26 21 23.7 19 21 14.7"
            fill="none"
            stroke="url(#leads-meta-blue)"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * 4. Make Your Business Smarter — Brushed Titanium & Glass AI Hardware Module
 */
function SmarterBusinessVisual() {
  return (
    <div className="relative w-36 max-w-full h-28 flex items-center justify-center mx-auto">
      <Image
        src="/solutions/ai-smart.jpg"
        alt="Make Your Business Smarter — AI & Automation Solutions"
        width={400}
        height={400}
        quality={95}
        className="w-32 h-26 object-contain mix-blend-multiply"
      />
    </div>
  );
}

/**
 * 5. Build Your Online Presence — Silver MacBook Pro & Smartphone Studio Render
 */
function OnlinePresenceVisual() {
  return (
    <div className="relative w-36 max-w-full h-28 flex items-center justify-center mx-auto">
      <Image
        src="/solutions/website-devices.jpg"
        alt="Build Your Online Presence — Custom Website & Mobile Design"
        width={400}
        height={300}
        quality={95}
        className="w-34 h-26 object-contain mix-blend-multiply"
      />
    </div>
  );
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: "grow-social-presence",
    title: "Grow Your Social Presence",
    href: "/portfolio?category=social-media",
    visual: <SocialPresenceVisual />,
  },
  {
    id: "create-engaging-content",
    title: "Create Engaging Content",
    href: "/portfolio?category=video-editing",
    visual: <EngagingContentVisual />,
  },
  {
    id: "generate-more-leads",
    title: "Generate More Leads",
    href: "/portfolio?category=performance-marketing",
    visual: <GenerateLeadsVisual />,
  },
  {
    id: "make-business-smarter",
    title: "Make Your Business Smarter",
    href: "/services/ai-solutions",
    visual: <SmarterBusinessVisual />,
  },
  {
    id: "build-online-presence",
    title: "Build Your Online Presence",
    href: "/portfolio?category=website",
    visual: <OnlinePresenceVisual />,
  },
];

export function SolutionsShowcase() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="py-14 lg:py-20 bg-transparent border-y border-slate-100 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <h2
            id="solutions-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight"
          >
            What Does Your Business Need Next?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
            Explore the digital solutions that help businesses build, connect and grow.
          </p>
        </motion.div>

        {/* 5 Clean Solution Cards */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {SOLUTIONS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: "easeOut" }}
              className={idx === SOLUTIONS.length - 1 ? "min-[420px]:col-span-2 md:col-span-1" : ""}
            >
              <Link
                href={item.href}
                className="group h-full bg-white rounded-2xl border border-slate-200/80 hover:border-blue-300 shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 px-4 py-6 flex flex-col items-center justify-between text-center gap-3 min-w-0"
              >
                {/* Top Title */}
                <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug sm:min-h-[42px] flex items-center justify-center">
                  {item.title}
                </h3>

                {/* Center Studio Visual / Logo */}
                <div className="w-full flex items-center justify-center py-1 transition-transform duration-300 group-hover:scale-105">
                  {item.visual}
                </div>

                {/* Bottom Action Link */}
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-blue-600 group-hover:gap-1 transition-all">
                  <span>Explore</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
