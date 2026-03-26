"use client";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { Stethoscope, Sparkles, Smile, ShieldCheck } from "lucide-react";

const services = [
  { 
    title: "General Dentistry", 
    desc: "Comprehensive checkups and hygiene care.", 
    icon: <Stethoscope size={40} />,
    href: "/services/general"
  },
  { 
    title: "Cosmetic Design", 
    desc: "Artistic smile transformations with veneers.", 
    icon: <Sparkles size={40} />,
    href: "/services/cosmetic"
  },
  { 
    title: "Orthodontics", 
    desc: "Invisalign and modern alignment solutions.", 
    icon: <Smile size={40} />,
    href: "/services/orthodontics"
  },
  { 
    title: "Dental Implants", 
    desc: "Permanent, natural-feeling tooth replacement.", 
    icon: <ShieldCheck size={40} />,
    href: "/services/implants"
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-20 bg-dental-background">
      <Navbar />

      <section className="py-24 bg-primary text-white text-center">
         <div className="container mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 italic tracking-tight">Clinical Specializations</h1>
            <p className="text-xl md:text-2xl font-light italic opacity-70">
               Experience the peak of oral healthcare technology and aesthetic precision.
            </p>
         </div>
      </section>

      <section className="py-24">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {services.map((s, idx) => (
                 <Link href={s.href} key={idx} className="group">
                    <motion.div
                       initial={{ opacity: 0, y: 20 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: idx * 0.1 }}
                       className="bg-white p-10 rounded-dental border border-gray-100 hover:border-secondary transition-all transform group-hover:-translate-y-2 h-full flex flex-col"
                    >
                       <div className="text-secondary mb-6 group-hover:scale-110 transition-transform">{s.icon}</div>
                       <h3 className="text-2xl font-bold text-primary mb-4 italic">{s.title}</h3>
                       <p className="text-dental-muted leading-relaxed mb-8 flex-grow">{s.desc}</p>
                       <span className="text-secondary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all uppercase text-sm tracking-widest italic">
                          View Details ✦
                       </span>
                    </motion.div>
                 </Link>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
