import type { Metadata, Viewport } from "next";
import { Outfit, Instrument_Sans, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MarqueeTicker } from "@/components/layout/MarqueeTicker";
import SmoothScrollProvider from "@/components/SmoothScroll";
import { FloatingInstagram, FloatingWhatsApp } from "@/components/home/FinalCta";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://smartlygrow.in"),
  title: {
    default: "SmartlyGrow — Web Development, Digital Marketing & AI Growth Studio in Pune",
    template: "%s | SmartlyGrow",
  },
  description:
    "SmartlyGrow, founded by Ashish Jumle in Pune, builds high-performance Next.js websites, social media growth systems, performance marketing, video editing, and AI automation pipelines.",
  keywords: [
    "SmartlyGrow",
    "Ashish Jumle",
    "Ashish Jumle SmartlyGrow",
    "Website Development Company Pune",
    "Web Design Company Pune",
    "Digital Marketing Agency Pune",
    "Social Media Growth & Management",
    "Performance Marketing",
    "Video Editing & Creative Services",
    "AI Automation Company Pune",
    "AI Agents Pune",
    "Real Estate Digital Marketing",
  ],
  authors: [
    { name: "Ashish Jumle", url: "https://smartlygrow.in/founder/ashish-jumle" },
    { name: "SmartlyGrow Team", url: "https://smartlygrow.in/team" },
  ],
  creator: "SmartlyGrow",
  publisher: "SmartlyGrow",
  openGraph: {
    title: "SmartlyGrow — Web Development, Digital Marketing & AI Growth Studio",
    description:
      "Founded by Ashish Jumle, SmartlyGrow helps businesses grow through website development, social media growth, performance marketing, video production, and AI automation.",
    url: "https://smartlygrow.in",
    siteName: "SmartlyGrow",
    images: [
      {
        url: "/logo-new.png",
        width: 1200,
        height: 630,
        alt: "SmartlyGrow — Web Development, Digital Marketing & AI Growth Studio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartlyGrow — Web Development, Digital Marketing & AI Growth Studio",
    description:
      "Founded by Ashish Jumle in Pune. Website development, digital marketing, creative media, and AI automation solutions.",
    images: ["/logo-new.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    other: {
      "msvalidate.01": "A38C2CA8C178B879F9BFB2AF9AFDC3A2",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${instrumentSans.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-L7QDRR7K2E"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L7QDRR7K2E', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window,document,"clarity","script","qg64f33u56");
          `}
        </Script>

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-NMC5K5P');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans selection:bg-blue-600/10 selection:text-blue-600">
        {/* GTM Noscript */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-NMC5K5P"
            height="0" 
            width="0" 
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <SmoothScrollProvider>
          {/* Global Continuous Subtle Tech Grid Background */}
          <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none -z-50 opacity-60"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(59, 130, 246, 0.055) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(59, 130, 246, 0.055) 1px, transparent 1px)
              `,
              backgroundSize: "28px 28px",
            }}
          />
          <Header />
          <div className="flex-1 flex flex-col w-full max-w-full pt-16">
            {children}
          </div>
          <MarqueeTicker />
          <Footer />
          <FloatingInstagram />
          <FloatingWhatsApp />
          <Analytics />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
