import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Premium display font with extreme geometry
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Crisp, readable clinical body font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zenithglobal.lk"),
  title: {
    default: "Zenith Global | Inspirational Medical Machines & Healthcare Equipment",
    template: "%s | Zenith Global"
  },
  description: "Specialist in the import, distribution, and calibration of cutting-edge medical equipment, scanners, MRI systems, ECG machines, and operating theater products in Sri Lanka.",
  keywords: "medical equipment, MRI scanner, 3T MRI, ECG machine, patient monitors, theater lighting, Zenith Global, medical distributor Sri Lanka, biomedical calibration, ISO 13485",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zenithglobal.lk",
    title: "Zenith Global | Inspirational Medical Machines",
    description: "Specialist in the import, distribution, and calibration of cutting-edge medical equipment, scanners, MRI systems, ECG machines, and operating theater products in Sri Lanka.",
    siteName: "Zenith Global Pvt Ltd",
    images: [
      {
        url: "/images/clinical_showroom.jpg",
        width: 1024,
        height: 1024,
        alt: "Zenith Global Exhibition Showroom"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenith Global | Inspirational Medical Machines",
    description: "Specialist in the import, distribution, and calibration of cutting-edge medical equipment, scanners, MRI systems, ECG machines, and operating theater products in Sri Lanka.",
    images: ["/images/clinical_showroom.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export const viewport = {
  themeColor: "#0284c7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured JSON-LD Data for search indexing
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Zenith Global",
    "alternateName": "Zenith Global Pvt Ltd",
    "url": "https://zenithglobal.lk",
    "logo": "https://zenithglobal.lk/logo.png",
    "description": "Specialist in the import and distribution of cutting-edge medical equipment, scanners, MRI, ECG machines, and operating theater systems in Sri Lanka.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "LK",
      "addressLocality": "Colombo"
    },
    "knowsAbout": [
      "Medical Equipment Import",
      "MRI Scanners",
      "ECG Machines",
      "Operating Theater Products",
      "Clinical Telemetry Systems",
      "Biomedical Engineering Calibration"
    ]
  };

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Preload critical above-the-fold hero slideshow images */}
        <link 
          rel="preload" 
          as="image" 
          href="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80" 
        />
        <link 
          rel="preload" 
          as="image" 
          href="/images/hero_robotic_surgery.png" 
        />
        <link 
          rel="preload" 
          as="image" 
          href="/images/hero_ct_scanner.png" 
        />
        <link 
          rel="preload" 
          as="image" 
          href="/images/hero_icu_telemetry.png" 
        />
      </head>
      <body className="min-h-full flex flex-col bg-obsidian-canvas text-slate-800 font-sans selection:bg-brand-cyan/20 selection:text-brand-cyan">
        {/* Global Transparent Header */}
        <Navbar />


        {/* Main Content Layout Viewport */}
        <main className="flex-grow pt-[64px] sm:pt-[72px] flex flex-col">
          {children}
        </main>

        {/* Global Medical Grid Footer */}
        <Footer />
      </body>
    </html>
  );
}
