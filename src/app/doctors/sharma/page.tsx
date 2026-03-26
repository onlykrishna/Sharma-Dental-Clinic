"use client";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Image from "next/image";
import { GraduationCap, Award, BookOpen, Microscope, Calendar, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DrSharmaPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary py-32 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10">
           <Image 
              src="/sharma_clinic_hero.png"
              alt="Background"
              fill
              className="object-cover"
           />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="relative aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10">
                <Image 
                   src="/dr_sharma.png"
                   alt="Dr. R. Sharma"
                   fill
                   className="object-cover"
                />
             </div>

             <div className="flex flex-col gap-8">
                <div>
                   <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Meet the Principal Dentist</span>
                   <h1 className="text-5xl md:text-7xl font-bold mb-6 italic leading-tight">Dr. R. Sharma</h1>
                   <p className="text-2xl font-light italic opacity-80 leading-relaxed uppercase tracking-tighter">BDS, MDS, Specialist in Advanced Implantology & Cosmetic Smile Design</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <StatItem icon={<GraduationCap />} title="15+ Years" sub="Clinical Experience" />
                   <StatItem icon={<Award />} title="Fellow" title2="Implantology" sub="Global Association" />
                </div>

                <div className="flex gap-4">
                   <Link href="/book" className="btn-success px-12">Book Consultation</Link>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32 bg-white">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
               {/* About Bio */}
               <div className="lg:col-span-2 space-y-12">
                  <div className="space-y-6">
                     <h2 className="text-4xl font-bold text-primary italic">Clinical Philosophy</h2>
                     <p className="text-lg text-dental-muted leading-relaxed">
                        Dr. Sharma believes that modern dentistry should be a blend of clinical precision and artistic care. Since graduating from one of India's premier dental colleges, he has dedicated his career to advancing the standards of oral healthcare in Gurgaon. His approach is patient-centric, ensuring every individual feels comfortable and heard throughout their treatment journey.
                     </p>
                     <p className="text-lg text-dental-muted leading-relaxed">
                        With over 10,000 successful procedures completed, Dr. Sharma represents a new generation of dental specialists who prioritize long-term preventative health over short-term fixes.
                     </p>
                  </div>

                  <div className="space-y-8">
                     <h3 className="text-3xl font-bold text-primary">Core Expertise</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ExpertiseItem 
                           icon={<Microscope className="text-secondary" />}
                           title="Advanced Implantology"
                           desc="Computer-guided surgery for high-precision tooth replacement."
                        />
                        <ExpertiseItem 
                           icon={<BookOpen className="text-secondary" />}
                           title="Cosmetic Smile Design"
                           desc="Digital smile previews and bespoke porcelain work."
                        />
                     </div>
                  </div>
               </div>

               {/* Sidebar Specs */}
               <div className="space-y-12">
                  <div className="bg-dental-background p-10 rounded-dental border border-gray-50 space-y-8">
                     <h4 className="text-2xl font-bold text-primary italic">Qualifications</h4>
                     <div className="space-y-6">
                        <QualItem title="Masters in Dental Surgery (MDS)" sub="University of Medical Sciences" />
                        <QualItem title="Bachelors in Dental Surgery (BDS)" sub="Govt Dental College" />
                        <QualItem title="Advanced Implant Fellow" sub="International Congress of Oral Implantologists" />
                     </div>
                  </div>

                  <div className="bg-primary/5 p-10 rounded-dental border border-secondary/20 flex flex-col items-center text-center gap-6">
                     <Calendar className="text-secondary" size={48} />
                     <h4 className="text-2xl font-bold text-primary italic">Clinic Availability</h4>
                     <p className="text-sm text-dental-muted font-bold tracking-widest uppercase italic">Monday — Saturday</p>
                     <p className="text-sm text-dental-muted tracking-tight">Morning: 10 AM — 2 PM <br /> Evening: 5 PM — 8 PM</p>
                     <Link href="/book" className="btn-primary w-full">Reserve Time</Link>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}

function StatItem({ icon, title, title2, sub }: any) {
  return (
    <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-6 rounded-dental group hover:bg-white/10 transition-all">
       <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
          {icon}
       </div>
       <div>
          <h4 className="text-2xl font-bold text-white uppercase italic tracking-tighter">{title} <br /> {title2}</h4>
          <p className="text-xs uppercase tracking-widest text-white/50 font-bold italic">{sub}</p>
       </div>
    </div>
  );
}

function ExpertiseItem({ icon, title, desc }: any) {
  return (
    <div className="flex gap-4 p-8 bg-dental-background rounded-dental border border-gray-50 hover:border-secondary group transition-colors">
       <div className="shrink-0 group-hover:scale-110 transition-transform">{icon}</div>
       <div>
          <h4 className="font-bold text-primary text-xl mb-2">{title}</h4>
          <p className="text-sm text-dental-muted leading-relaxed">{desc}</p>
       </div>
    </div>
  );
}

function QualItem({ title, sub }: any) {
  return (
    <div className="flex gap-4 items-start">
       <CheckCircle2 className="text-secondary shrink-0 mt-1" size={20} />
       <div>
          <h5 className="font-bold text-primary">{title}</h5>
          <p className="text-xs text-dental-muted text-gray-500 italic leading-snug">{sub}</p>
       </div>
    </div>
  );
}
