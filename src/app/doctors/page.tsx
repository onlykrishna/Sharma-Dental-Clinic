"use client";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { GraduationCap, Award, Microscope, Heart } from "lucide-react";

const doctors = [
  {
    name: "Dr. R. Sharma",
    spec: "BDS, MDS, Specialist in Advanced Implantology & Cosmetic Smile Design",
    exp: "15+ Years clinical expertise",
    image: "/dr_sharma.png",
    href: "/doctors/sharma"
  },
  {
    name: "Dr. Priya V.",
    spec: "BDS, MDS, Specialist in Aesthetic Orthodontics",
    exp: "12+ Years clinical expertise",
    image: "/dr_sharma.png", // Use the same for now for demo
    href: "#"
  }
];

export default function DoctorsPage() {
  return (
    <main className="min-h-screen pt-20 bg-dental-background">
      <Navbar />

      <section className="py-24 bg-primary text-white text-center">
         <div className="container mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 italic tracking-tight">Meet the Specialists</h1>
            <p className="text-xl md:text-2xl font-light italic opacity-70">
               A dedicated team committed to clinical precision and patient comfort.
            </p>
         </div>
      </section>

      <section className="py-24">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               {doctors.map((d, idx) => (
                 <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100 flex flex-col md:flex-row gap-12 group"
                 >
                    <div className="relative w-full md:w-[220px] aspect-square rounded-[2rem] overflow-hidden shadow-2xl shrink-0">
                       <Image src={d.image} alt={d.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    
                    <div className="flex flex-col gap-6">
                       <div>
                          <h3 className="text-3xl font-bold text-primary mb-2 italic">{d.name}</h3>
                          <p className="text-xs uppercase tracking-widest text-secondary font-bold italic mb-4">{d.spec}</p>
                          <p className="text-dental-muted leading-relaxed font-light italic">{d.exp}</p>
                       </div>
                       
                       <div className="flex flex-col gap-4">
                          <Link href={d.href} className="btn-primary flex items-center justify-center gap-2 py-3 px-8 text-sm">
                             View Complete Profile
                          </Link>
                          <Link href="/book" className="btn-outline flex items-center justify-center gap-2 py-3 px-8 text-sm">
                             Consult Online
                          </Link>
                       </div>
                    </div>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
