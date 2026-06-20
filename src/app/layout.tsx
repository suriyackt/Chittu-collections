import type { Metadata } from "next";
import "./globals.css";
import AppShell from "./AppShell";

export const metadata: Metadata = {
  title: "Chittu Collections | Premium Women's Silk Sarees, Kurtis & Jewels in Neyveli",
  description: "Discover luxury handwoven Kanchipuram silk sarees, royal Banarasi brocades, customized Aari work blouses, branded Kurtis, premium kids wear, and antique temple jewelry at Chittu Collections in Neyveli, India. Google rated 4.68 stars. We specialize in classy, premium quality clothing.",
  keywords: "Chittu Collections, Chittu Collections Neyveli, Saree store Neyveli, Aari work blouse customization Neyveli, Silk sarees Neyveli, Women clothing Neyveli, Branded Kurtis, Kids traditional wear, Temple jewelry, Neyveli boutique",
  openGraph: {
    title: "Chittu Collections | Premium Silk Sarees, Kurtis & Jewels",
    description: "Exclusive women's boutique store in Neyveli, Tamil Nadu. Premium Kanchipuram sarees, custom embroidery, and designer wear.",
    type: "website",
    locale: "en_IN",
    url: "https://chittucollections.com",
    siteName: "Chittu Collections",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chittu Collections | Boutique in Neyveli",
    description: "Handcrafted Sarees, Branded Kurtis, and Custom Aari Work Blouses.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured JSON-LD Data for Local SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Chittu Collections",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    "@id": "https://chittucollections.com/#store",
    "url": "https://chittucollections.com",
    "telephone": "+918870979503",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No.30, gandhinagar, narbhavi vidhyalaya school back side, Indira Nagar",
      "addressLocality": "Neyveli",
      "addressRegion": "Tamil Nadu",
      "postalCode": "607308",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 11.5908,
      "longitude": 79.4862
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "21:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "10:00",
        "closes": "21:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.68",
      "reviewCount": "38"
    }
  };

  return (
    <html lang="en">
      <head>
        {/* Inject Satoshi fonts and Google fonts */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld-json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }} suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
