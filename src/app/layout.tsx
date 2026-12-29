import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AssetPreloader } from "@/components/ui/AssetPreloader";
import { FOUNDER_PROFILE, SITE_INFO } from "@/data/saiStudio";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F0" },
    { media: "(prefers-color-scheme: dark)", color: "#141313" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://saidigitalstudio.in"),
  title: {
    default: "Sai Digital Studio — Wedding, Pre-Wedding & Candid Photography | Jagatsinghpur, Odisha",
    template: "%s | Sai Digital Studio",
  },
  description: SITE_INFO.description,
  keywords: [
    "Sai Digital Studio",
    "Best Wedding Photographer in Jagatsinghpur",
    "Wedding Photographer in Cuttack",
    "Pre Wedding Shoot Bhubaneswar Puri Paradeep",
    "Candid Wedding Photography Odisha",
    "Cinematic Wedding Films Odisha",
  ],
  verification: {
    google: "PSwPK8NPrEXRz4SLBFUkb4Kv4EP-MgJ3Ardw9Gv48B0",
  },
  openGraph: {
    title: "Sai Digital Studio — Premium Photography for Once-in-a-Lifetime Moments",
    description: SITE_INFO.description,
    url: "https://saidigitalstudio.in",
    siteName: "Sai Digital Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/sai/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Sai Digital Studio — Wedding, Pre-Wedding & Candid Photography in Odisha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sai Digital Studio — Wedding & Cinema Studio, Jagatsinghpur",
    description: SITE_INFO.description,
    images: ["/images/sai/og-cover.jpg"],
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
      "@type": ["Photographer", "LocalBusiness"],
      "@id": "https://saidigitalstudio.in/#studio",
      name: "Sai Digital Studio",
      legalName: SITE_INFO.legalName,
      url: "https://saidigitalstudio.in",
      image: "https://saidigitalstudio.in/images/sai/og-cover.jpg",
      logo: "https://saidigitalstudio.in/images/brand/logo.png",
      foundingDate: "2018",
      founder: {
        "@type": "Person",
        name: FOUNDER_PROFILE.name,
      },
      telephone: "+91-79786-81115",
      email: SITE_INFO.email,
      priceRange: "₹25,500 – ₹2,89,999",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Redhua",
        addressLocality: "Jagatsinghpur",
        addressRegion: "Odisha",
        postalCode: "754104",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_INFO.geo.lat,
        longitude: SITE_INFO.geo.lng,
      },
      areaServed: SITE_INFO.areasServed.map((city) => ({
        "@type": "City",
        name: city,
      })),
      sameAs: [SITE_INFO.facebookHref, SITE_INFO.youtubeHref],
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
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('sds-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
        <link
          rel="preload"
          as="image"
          href="/images/brand/logo.png"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        style={{ "--font-accent": "var(--font-display)" } as React.CSSProperties}
        className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] antialiased selection:bg-[#C9A24D] selection:text-[#141313]"
      >
        <AssetPreloader />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
