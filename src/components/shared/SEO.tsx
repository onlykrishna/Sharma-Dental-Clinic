"use client";

import Head from "next/head";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
}

export default function SEO({ 
  title = "Sharma Dental Clinic | Best Dentist in Gurgaon Sector 54", 
  description = "Experience premium dental care at Sharma Dental Clinic, Gurgaon. Specialist in Implants, Cosmetic Dentistry & Orthodontics. Book your appointment online today.",
  canonical = "https://sharmadental.in"
}: SEOProps) {
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Sharma Dental Clinic",
    "image": "https://sharmadental.in/logo.png",
    "@id": "https://sharmadental.in",
    "url": "https://sharmadental.in",
    "telephone": "+91124-XXXXXXX",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Sector 54, Golf Course Road",
      "addressLocality": "Gurgaon",
      "addressRegion": "HR",
      "postalCode": "122002",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.4385,
      "longitude": 77.1065
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "20:00"
      }
    ],
    "sameAs": [
      "https://facebook.com/sharmadental",
      "https://instagram.com/sharmadental",
      "https://linkedin.com/company/sharmadental"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 
        Note: Metadata in Next.js 13+ App Router is usually defined 
        via layout.tsx exports. This component is for JSON+LD and 
        can be used to inject additional head tags if needed.
      */}
    </>
  );
}
