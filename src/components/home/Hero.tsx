"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-dental-background">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/sharma_clinic_hero.png" // This will be at the root public/
          alt="Modern Dental Clinic"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent z-10" />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            SHARMA <br /> DENTAL CLINIC
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-sans font-light opacity-90 italic">
            "Premier Dental Care in Gurgaon. Trusted by 10,000+ Happy Smiles."
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/book" className="btn-success text-lg px-8 flex items-center justify-center">
              Book Appointment
            </Link>
            <Link href="/services/general" className="bg-white/10 backdrop-blur-md border border-white hover:bg-white hover:text-primary px-8 py-3 rounded-dental transition-all font-semibold flex items-center justify-center">
              Explore Services
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Trust Badges - Optimized Positioning */}
      <div className="absolute -bottom-12 left-0 right-0 z-30 hidden md:block">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-3 gap-6">
            <TrustBadge icon="⭐" label="4.8 Google Rating" sub="1,200+ Reviews" />
            <TrustBadge icon="🏥" label="15+ Years Experience" sub="Expert Care" />
            <TrustBadge icon="🏆" label="#1 Local Ranking" sub="Gurgaon Service Area" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBadge({ icon, label, sub }: { icon: string; label: string; sub: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white p-6 rounded-dental shadow-xl flex items-center gap-4 border border-gray-100"
    >
      <span className="text-4xl">{icon}</span>
      <div>
        <h3 className="font-bold text-primary">{label}</h3>
        <p className="text-sm text-dental-muted">{sub}</p>
      </div>
    </motion.div>
  );
}
