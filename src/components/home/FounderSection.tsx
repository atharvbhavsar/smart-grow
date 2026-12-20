"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function FounderSection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="py-14 lg:py-20 bg-transparent border-t border-slate-100 font-sans overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Overlapping Photo + Headline & Quote Banner */}
        <div className="relative flex flex-col md:flex-row md:items-start">
          {/* Left: Founder Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative z-20 w-full max-w-[320px] sm:max-w-[360px] mx-auto md:mx-0 md:w-[300px] lg:w-[350px] shrink-0"
          >
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden bg-white border-2 border-blue-200 shadow-[0_20px_50px_rgba(15,23,42,0.10)]">
              <div className="relative aspect-[1309/1202] w-full bg-slate-100">
                <Image
                  src="/photo/founder-ashish.png"
                  alt="Ashish Jumle — Founder & CEO of SmartlyGrow"
                  width={1309}
                  height={1202}
                  quality={95}
                  sizes="(max-width: 768px) 92vw, 350px"
                  className="w-full h-full object-cover object-center select-none"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Headline above + Overlapping Quote Banner */}
          <div className="flex-1 min-w-0 flex flex-col mt-6 md:mt-0">
            {/* Upper Headline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
              className="md:pl-9 lg:pl-12 md:pt-2 pb-6 lg:pb-8 text-center md:text-left"
            >
              <h2
                id="founder-heading"
                className="text-2xl sm:text-3xl md:text-[30px] lg:text-[38px] font-extrabold text-slate-950 tracking-tight leading-[1.15]"
              >
                Every Brand Has Potential.
                <br />
                <span className="text-blue-600">We Help It Move Forward.</span>
              </h2>
            </motion.div>

            {/* Lower Quote Banner (tucks behind photo's right edge on md+) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
              className="relative z-10 md:-ml-28 lg:-ml-36 md:pl-36 lg:pl-44 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-blue-50 via-blue-100/75 to-indigo-50 border border-blue-200/80 px-5 py-6 sm:px-8 sm:py-8 lg:pr-10 shadow-sm text-center md:text-left"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                <Link href="/founder/ashish-jumle" className="hover:text-blue-600 transition-colors">
                  Ashish Jumle
                </Link>
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-blue-700 mt-1">
                Founder &amp; CEO &middot; SmartlyGrow
              </p>
              <blockquote className="mt-4 text-sm sm:text-base lg:text-[17px] font-bold text-slate-900 leading-relaxed">
                &ldquo;Great brands aren&apos;t built by chance. They&apos;re built through the right vision, strategy, and execution.&rdquo;
              </blockquote>
            </motion.div>
          </div>
        </div>

        {/* Centered Bottom Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
          className="mt-10 sm:mt-12 max-w-3xl mx-auto text-center text-sm sm:text-base text-slate-600 leading-relaxed font-medium px-2"
        >
          With a belief that every business has the potential to become a remarkable brand,{" "}
          <span className="font-bold text-slate-900">Ashish Jumle</span> founded{" "}
          <span className="font-bold text-slate-900">SmartlyGrow</span> to bridge the gap between business ambitions and digital opportunities.
        </motion.p>
      </div>
    </section>
  );
}
