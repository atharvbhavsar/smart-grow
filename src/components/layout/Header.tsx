"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "../Logo";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Menu, X, Download } from "lucide-react";

const ZIP_DOWNLOAD_PATH = "/CN_Lab_24_Questions_C_Final_Live_Explanation.zip";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full max-w-[100vw] box-border pt-3 sm:pt-6 px-2.5 sm:px-4 pointer-events-none transition-all duration-300 font-sans">
      <div className="mx-auto max-w-5xl w-full pointer-events-auto box-border">
        <div className="flex items-center justify-between gap-2 md:gap-4 border border-slate-200/80 bg-white px-3 sm:px-6 md:px-6 lg:px-10 py-2.5 sm:py-4 lg:py-5 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.03)]">
          
          {/* Desktop Left Nav Links */}
          <div className="hidden md:flex items-center gap-4 lg:gap-9 lg:flex-1 lg:justify-end lg:pr-6">
            <Link
              href="/portfolio"
              className={`text-sm lg:text-[16px] font-bold tracking-tight transition-colors hover:text-blue-600 whitespace-nowrap ${
                pathname === "/portfolio" ? "text-blue-600" : "text-slate-900"
              }`}
            >
              Portfolio
            </Link>
            <Link
              href="/services"
              className={`text-sm lg:text-[16px] font-bold tracking-tight transition-colors hover:text-blue-600 whitespace-nowrap ${
                pathname.startsWith("/services") ? "text-blue-600" : "text-slate-900"
              }`}
            >
              Services
            </Link>
          </div>
          
          {/* Centered Logo */}
          <Link href="/" className="flex-shrink-0 mx-1 sm:mx-2 min-w-0">
            <Logo showText={true} textSizeClass="text-lg sm:text-xl lg:text-2xl" />
          </Link>

          {/* Desktop Right Nav Links + Download Button */}
          <div className="hidden md:flex items-center gap-3.5 lg:gap-7 lg:flex-1 lg:pl-6">
            <Link
              href="/about"
              className={`text-sm lg:text-[16px] font-bold tracking-tight transition-colors hover:text-blue-600 whitespace-nowrap ${
                pathname === "/about" ? "text-blue-600" : "text-slate-900"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className={`text-sm lg:text-[16px] font-bold tracking-tight transition-colors hover:text-blue-600 whitespace-nowrap ${
                pathname === "/contact" ? "text-blue-600" : "text-slate-900"
              }`}
            >
              Contact Us
            </Link>
            <a
              href={ZIP_DOWNLOAD_PATH}
              download="CN_Lab_24_Questions_C_Final_Live_Explanation.zip"
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs lg:text-sm font-bold px-3 lg:px-4 py-2 shadow-sm shadow-blue-600/20 transition-all hover:-translate-y-0.5 whitespace-nowrap ml-auto shrink-0"
              aria-label="Download CN Lab Questions ZIP"
            >
              <Download className="h-3.5 w-3.5 lg:h-4 lg:w-4 shrink-0" />
              <span>Download</span>
            </a>
          </div>

          {/* Mobile Download + Hamburger Trigger */}
          <div className="md:hidden flex items-center gap-1.5 flex-shrink-0">
            <a
              href={ZIP_DOWNLOAD_PATH}
              download="CN_Lab_24_Questions_C_Final_Live_Explanation.zip"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-2.5 sm:px-3 min-h-[40px] min-w-[40px] shadow-xs transition-colors"
              aria-label="Download CN Lab Questions ZIP"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span className="hidden min-[380px]:inline">Download</span>
            </a>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger render={
                <Button variant="ghost" size="icon" className="text-slate-800 h-11 w-11 hover:bg-slate-50 rounded-full cursor-pointer flex items-center justify-center p-0">
                  <Menu className="h-5 w-5" />
                </Button>
              } />
              <SheetContent side="top" showCloseButton={false} className="w-full max-h-[90dvh] overflow-y-auto bg-white/98 backdrop-blur-md p-5 sm:p-6 border-b border-slate-100 rounded-b-3xl">
                <div className="flex flex-col gap-6 py-2">
                  {/* Header row */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <Link href="/" onClick={() => setIsOpen(false)}>
                      <Logo />
                    </Link>
                    <Button variant="ghost" size="icon" className="h-11 w-11 rounded-full cursor-pointer flex items-center justify-center p-0 hover:bg-slate-50" onClick={() => setIsOpen(false)}>
                      <X className="h-5 w-5 text-slate-800" />
                    </Button>
                  </div>

                  {/* Nav links */}
                  <nav className="flex flex-col gap-1">
                    {[
                      { href: "/portfolio", label: "Portfolio" },
                      { href: "/services", label: "Services" },
                      { href: "/about", label: "About Us" },
                      { href: "/contact", label: "Contact Us" },
                    ].map(({ href, label }) => {
                      const active = href === "/services" ? pathname.startsWith("/services") : pathname === href;
                      return (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setIsOpen(false)}
                          className={`text-sm font-bold uppercase tracking-wider py-3 px-4 rounded-xl hover:bg-slate-50 hover:text-blue-600 transition-all min-h-[44px] flex items-center ${
                            active ? "text-blue-600 bg-blue-50" : "text-slate-800"
                          }`}
                        >
                          {label}
                        </Link>
                      );
                    })}
                  </nav>

                  <a
                    href={ZIP_DOWNLOAD_PATH}
                    download="CN_Lab_24_Questions_C_Final_Live_Explanation.zip"
                    onClick={() => setIsOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-full text-sm tracking-wide cursor-pointer min-h-[48px]"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>Download CN Lab ZIP</span>
                  </a>

                  {/* Primary CTA */}
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-full text-sm tracking-wide cursor-pointer min-h-[48px]">
                      Book Free Consultation →
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </header>
  );
}
