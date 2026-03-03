import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google"; // Using Inter and Playfair Display
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atithyam Multicuisine Restaurant | Best Multicuisine in Bagalur, Bengaluru",
  description: "Experience authentic North Indian, Chinese, and Tandoori excellence at Atithyam Multicuisine Restaurant, Bagalur Colony. Known for premium biryanis, kebabs, and family dining in North Bengaluru.",
  keywords: ["Atithyam Multicuisine Restaurant", "Best Restaurant in Bagalur", "North Indian Food Bengaluru", "Chinese Restaurant Bagalur", "Tandoori Specials Bengaluru", "Family Dining North Bengaluru", "Atithyam Bagalur Colony"],
  authors: [{ name: "Atithyam Multicuisine" }],
  openGraph: {
    title: "Atithyam Multicuisine Restaurant | A Tradition of Taste",
    description: "Authentic Multicuisine Excellence in the heart of North Bengaluru. Visit us for an unforgettable dining experience.",
    url: "https://atithyam.in",
    siteName: "Atithyam Multicuisine Restaurant",
    images: [
      {
        url: "/gallery-interior.png",
        width: 1200,
        height: 630,
        alt: "Atithyam Multicuisine Restaurant Interior",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atithyam Multicuisine Restaurant | Bagalur, Bengaluru",
    description: "Experience the tradition of taste at Atithyam. Best North Indian & Chinese in North Bengaluru.",
    images: ["/gallery-interior.png"],
  },
  alternates: {
    canonical: "https://atithyam.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Atithyam Multicuisine Restaurant",
    "image": "https://atithyam.in/logo.png",
    "url": "https://atithyam.in",
    "telephone": "+917411247178",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Bagalur Colony",
      "addressLocality": "North Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "562149",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 13.1340576,
      "longitude": 77.639391
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "11:30",
      "closes": "23:00"
    },
    "servesCuisine": [
      "North Indian",
      "Indo-Chinese",
      "South Indian",
      "Tandoori"
    ],
    "priceRange": "₹₹",
    "menu": "https://atithyam.in/#menu"
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-secondary text-white`}
      >
        {children}
      </body>
    </html>
  );
}
