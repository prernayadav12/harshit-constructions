import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Noto_Nastaliq_Urdu, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { PageLoader } from "@/components/layout/PageLoader";
import { MotionProvider } from "@/components/motion/Motion";
import { configured, siteConfig } from "@/config/site";
import { images } from "@/data/images";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--ff-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--ff-manrope", display: "swap" });
const devanagari = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600"], variable: "--ff-deva", display: "swap" });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "600"], variable: "--ff-urdu", display: "swap", preload: false });

const title = `${siteConfig.name} | Land, Plots, Homes & Construction in Lucknow`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: title, template: `%s | ${siteConfig.name}, Lucknow` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Lucknow real estate",
    "land for sale Lucknow",
    "residential plots Lucknow",
    "agricultural land Uttar Pradesh",
    "flats in Lucknow",
    "independent house Lucknow",
    "home construction Lucknow",
    "commercial property Lucknow",
    "industrial land Uttar Pradesh",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [{ url: `${images.rumiDarwazaDusk.src}?w=1200&h=630&fit=crop&q=75`, width: 1200, height: 630, alt: siteConfig.tagline }],
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#173D32",
  width: "device-width",
  initialScale: 1,
};

function jsonLd() {
  const tel = configured(siteConfig.contact.phone);
  const email = configured(siteConfig.contact.email);
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    areaServed: [{ "@type": "City", name: "Lucknow" }, { "@type": "State", name: "Uttar Pradesh" }],
    address: { "@type": "PostalAddress", addressLocality: siteConfig.office.city, addressRegion: siteConfig.office.state, addressCountry: "IN" },
    ...(tel ? { telephone: tel } : {}),
    ...(email ? { email } : {}),
  };
}

const introScript = `try{if(sessionStorage.getItem('hc-intro-seen'))document.documentElement.setAttribute('data-intro-seen','')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable} ${devanagari.variable} ${urdu.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`.hc-loader{display:none!important}`}</style>
        </noscript>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-dvh">
        <MotionProvider>
          <a
            href="#main"
            className="sr-only z-[200] bg-gold px-4 py-3 text-sm font-semibold text-forest-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <PageLoader />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
      </body>
    </html>
  );
}
