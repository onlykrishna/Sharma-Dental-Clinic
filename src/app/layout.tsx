import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/shared/WhatsAppWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Sharma Dental Clinic | Best Dentist in Gurgaon, Sector 54",
  description: "Bespoke dental care on Golf Course Road. Specializing in Implants, Invisalign & Smile Makeover. Open Monday-Saturday.",
  keywords: ["Best Dentist Gurgaon", "Dental Implants Sector 54", "Cosmetic Dentist Gurgaon", "Orthodontist Sector 54", "Dr. Sharma Dentist"],
  openGraph: {
    title: "Sharma Dental Clinic | Clinical Excellence in Gurgaon",
    description: "Premium dental checkups, implants and aesthetic smile design on Golf Course Road.",
    url: "https://sharmadental.in",
    siteName: "Sharma Dental Clinic",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased font-sans bg-dental-background text-dental-text`}>
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
