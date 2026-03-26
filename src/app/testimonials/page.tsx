"use client";

import { motion } from "framer-motion";
import { Star, Quote, Heart, Award, ShieldCheck, MapPin } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const testimonials = [
  {
    name: "Dr. Vikram Sethi",
    initials: "VS",
    role: "CEO, TechPark Gurgaon",
    treatment: "Dental Implants",
    text: "The precision of the implant surgery was outstanding. Dr. Sharma's clinical expertise is world-class. The recovery was swift and the results are perfectly natural.",
    rating: 5,
    location: "Sushant Lok, Gurgaon"
  },
  {
    name: "Ananya Kapoor",
    initials: "AK",
    role: "Aviation Professional",
    treatment: "Cosmetic Smile Design",
    text: "My confidence has skyrocketed after the cosmetic alignment. The digital smile design phase allowed me to see the results before we even started. Simply magical.",
    rating: 5,
    location: "Sector 54, Gurgaon"
  },
  {
    name: "Rahul Mehra",
    initials: "RM",
    role: "Financial Analyst",
    treatment: "Root Canal Therapy",
    text: "I was terrified of root canals, but the painless procedure at Sharma Dental was a revelation. Zero discomfort and extremely efficient service.",
    rating: 5,
    location: "DLF Phase 3, Gurgaon"
  },
  {
    name: "Priyanka Roy",
    initials: "PR",
    role: "Home Maker",
    treatment: "General Orthodontics",
    text: "We have been visiting Dr. Sharma for 5 years. He is the most trusted dentist in Gurgaon for my entire family. His patient-first approach is rare.",
    rating: 5,
    location: "Sector 56, Gurgaon"
  }
];

export default function Testimonials() {
  return (
    <main className="min-h-screen bg-dental-background">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-6">
        {/* Header */}
        <div className="max-w-4xl mb-16">
           <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
           >
              <h1 className="text-4xl md:text-7xl font-bold text-primary italic lowercase tracking-tighter mb-8 leading-tight">Patient Clinical <br /> Experiences</h1>
              <div className="flex flex-wrap gap-8 items-center pt-8 border-t border-gray-100">
                 <div className="flex gap-1 text-secondary">
                    {[1, 2, 3, 4, 5].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
                 </div>
                 <p className="text-lg text-dental-muted font-bold italic uppercase tracking-widest text-sm">4.8/5 Aggregate Clinical Rating</p>
                 <div className="bg-white px-6 py-2 rounded-full shadow-sm border border-gray-100 flex items-center gap-2">
                    <Award size={16} className="text-primary" />
                    <span className="text-xs font-bold uppercase tracking-widest text-primary italic">#1 Top Rated Gurgaon Clinic</span>
                 </div>
              </div>
           </motion.div>
        </div>

        {/* Clinical Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
           {testimonials.map((t, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-primary/5 hover:shadow-2xl transition-all relative group border border-gray-50 flex flex-col justify-between h-full"
             >
                <div className="absolute top-10 right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Quote size={80} className="text-primary" />
                </div>
                
                <div>
                   <div className="flex gap-1 text-secondary mb-8">
                      {[1, 2, 3, 4, 5].map((_, starIdx) => <Star key={starIdx} fill="currentColor" size={16} />)}
                   </div>
                   <h3 className="text-xl font-bold text-primary italic mb-6 leading-relaxed">
                      " {t.text} "
                   </h3>
                </div>

                <div className="flex items-center gap-6 pt-10 border-t border-gray-50 mt-12">
                   <div className="w-16 h-16 bg-dental-background rounded-full flex items-center justify-center text-primary font-bold italic text-xl uppercase shadow-inner">
                      {t.initials}
                   </div>
                   <div>
                      <p className="font-bold text-primary text-xl italic">{t.name}</p>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-dental-muted mb-1">{t.role}</p>
                      <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-widest">
                         <ShieldCheck size={14} />
                         Verified {t.treatment} Case
                      </div>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Trust Badges - Mobile Optimized */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-12 bg-primary rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
           <div className="relative text-center md:text-left space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 mx-auto md:mx-0"><Star size={24} className="text-secondary" /></div>
              <h4 className="text-2xl font-bold italic uppercase tracking-tighter">1,200+ Reviews</h4>
              <p className="text-sm opacity-60 font-light italic leading-relaxed">Genuine Clinical Outcomes Documented Across Major Platforms</p>
           </div>
           <div className="relative text-center md:text-left space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 mx-auto md:mx-0"><Heart size={24} className="text-secondary" /></div>
              <h4 className="text-2xl font-bold italic uppercase tracking-tighter">10k+ Happy Smiles</h4>
              <p className="text-sm opacity-60 font-light italic leading-relaxed">Over 15 Years of Excellence in Sector 54, Gurgaon</p>
           </div>
           <div className="relative text-center md:text-left space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 mx-auto md:mx-0"><MapPin size={24} className="text-secondary" /></div>
              <h4 className="text-2xl font-bold italic uppercase tracking-tighter">Gurgaon Choice</h4>
              <p className="text-sm opacity-60 font-light italic leading-relaxed">Voted #1 Dental Clinic by local residents for Orthodontics & Implants</p>
           </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
