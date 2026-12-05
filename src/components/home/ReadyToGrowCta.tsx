import React from "react";
import { ArrowRight } from "lucide-react";

/**
 * Shared "Ready to Grow Your Business?" consultation CTA card.
 */
export function ReadyToGrowCtaCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative w-full max-w-4xl mx-auto text-center rounded-[28px] sm:rounded-[32px] border border-slate-200/90 bg-white/95 backdrop-blur-xs px-6 py-10 sm:px-12 sm:py-14 overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.06)] ${className}`}
    >
      {/* Top Subtle Brand Accent Line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600"
      />

      {/* Subtle Grid Pattern Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(59, 130, 246, 0.065) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 130, 246, 0.065) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)",
        }}
      />

      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[160px] bg-gradient-to-r from-blue-500/12 via-indigo-500/10 to-sky-500/12 blur-3xl rounded-full pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center">
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-[1.15]">
          Ready to Grow{" "}
          <span className="text-blue-600">Your Business?</span>
        </h3>

        <p className="text-slate-500 mt-3.5 text-sm sm:text-base max-w-lg mx-auto leading-relaxed font-medium">
          Let&apos;s discuss your goals and build the right digital solution for your business.
        </p>

        <div className="mt-8">
          <a
            href="https://wa.me/917020951401?text=Hello,%20I%20want%20to%20book%20a%20free%20growth%20consultation!"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Book a Free Consultation</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Standalone homepage section rendering the ReadyToGrowCtaCard below FounderSection.
 */
export function ReadyToGrowCta() {
  return (
    <section className="py-12 lg:py-16 bg-transparent font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ReadyToGrowCtaCard />
      </div>
    </section>
  );
}
