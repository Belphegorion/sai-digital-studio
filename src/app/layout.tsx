import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AssetPreloader } from "@/components/ui/AssetPreloader";
import { SITE_INFO } from "@/data/ourel";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-accent",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ourelads.com"),
  title: {
    default: "Ourel Ads — We Build Ideas That Build Brands",
    template: "%s | Ourel Ads",
  },
  description: SITE_INFO.description,
  openGraph: {
    title: "Ourel Ads — Creative Production & Brand Film Studio",
    description: SITE_INFO.description,
    url: "https://ourelads.com",
    siteName: "Ourel Ads",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/posters/stage-0-lens.png",
        width: 800,
        height: 800,
        alt: "Ourel Ads — 50mm Prime Optical Core & Real-Time Camera Rig",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ourel Ads — We Build Ideas That Build Brands",
    description: SITE_INFO.description,
    images: ["/images/posters/stage-0-lens.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ourelads.com/#organization",
      name: "Ourel Ads",
      url: "https://ourelads.com",
      foundingDate: "2022",
      email: "info@ourelads.com",
      telephone: "+91-80762-92036",
      sameAs: [
        "https://instagram.com/ourelads",
        "https://linkedin.com/company/ourel-ads",
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://ourelads.com/#delhi-hq",
      name: "Ourel Ads — New Delhi HQ",
      parentOrganization: { "@id": "https://ourelads.com/#organization" },
      telephone: "+91-80762-92036",
      email: "info@ourelads.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressRegion: "DL",
        postalCode: "110034",
        addressCountry: "IN",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://ourelads.com/#bhopal-studio",
      name: "Ourel Ads — Bhopal Studio",
      parentOrganization: { "@id": "https://ourelads.com/#organization" },
      telephone: "+91-80762-92036",
      email: "info@ourelads.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "MP Nagar",
        addressLocality: "Bhopal",
        addressRegion: "MP",
        addressCountry: "IN",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${bricolage.variable} ${instrumentSerif.variable} ${geist.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('ourel-theme')==='light'){document.documentElement.classList.remove('dark');}}catch(e){}`,
          }}
        />
        <link
          rel="preload"
          as="image"
          href="/images/posters/stage-0-lens.png"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] antialiased selection:bg-[#7C3AED] selection:text-white">
        <AssetPreloader />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
