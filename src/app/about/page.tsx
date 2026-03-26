"use client";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Clock, Users, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20 bg-dental-background">
      <Navbar />

      {/* Hero */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
         <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold mb-8 italic"
            >
               Clinically Precise. <br /> Exceptionally Human.
            </motion.h1>
            <p className="text-xl md:text-2xl font-light italic opacity-70 leading-relaxed">
               For over 15 years, Sharma Dental Clinic has been the benchmark for elite oral healthcare in Gurgaon, combining cutting-edge technology with a boutique patient experience.
            </p>
         </div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full" />
      </section>

      {/* History & Vision */}
      <section className="py-32">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
               <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                  <Image 
                    src="/sharma_clinic_hero.png" 
                    alt="Our Clinic" 
                    fill 
                    className="object-cover"
                  />
               </div>
               
               <div className="space-y-10">
                  <div className="inline-block bg-secondary/10 px-6 py-2 rounded-full text-secondary font-bold text-xs uppercase tracking-widest italic">
                     Our Mission
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-primary italic leading-tight">
                     Redefining the Standard of Modern Dentistry.
                  </h2>
                  <p className="text-dental-muted text-lg leading-relaxed font-light italic">
                     Founded by Dr. R. Sharma, our clinic was built on the belief that a visit to the dentist should be a journey of transformation, not just a clinical appointment. We've invested in the world's most advanced digital imaging and painless surgical technologies to ensure every patient leaves with a confident, healthy smile.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-8">
                     <div className="p-8 bg-white rounded-dental border border-gray-100 shadow-sm">
                        <Award className="text-secondary mb-4" />
                        <h4 className="font-bold text-primary italic">Excellence</h4>
                        <p className="text-sm text-dental-muted mt-2">Certified clinical standards.</p>
                     </div>
                     <div className="p-8 bg-white rounded-dental border border-gray-100 shadow-sm">
                        <ShieldCheck className="text-secondary mb-4" />
                        <h4 className="font-bold text-primary italic">Safety</h4>
                        <p className="text-sm text-dental-muted mt-2">Gold-standard sterilization.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white border-y border-gray-100">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
               <StatItem val="15+" label="Years of Expertise" />
               <StatItem val="10k+" label="Happy Patients" />
               <StatItem val="4.8" label="Google Rating" />
               <StatItem val="24/7" label="Clinical Support" />
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}

function StatItem({ val, label }: { val: string; label: string }) {
  return (
    <div className="space-y-2">
       <p className="text-5xl font-bold text-primary italic tracking-tight">{val}</p>
       <p className="text-xs font-bold uppercase tracking-widest text-dental-muted italic">{label}</p>
    </div>
  );
}
