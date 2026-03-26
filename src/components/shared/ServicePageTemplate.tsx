"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Link from "next/link";
import Image from "next/image";

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  imageSrc: string;
}

export default function ServicePageTemplate({ 
  title, 
  subtitle, 
  description, 
  benefits, 
  imageSrc 
}: ServicePageProps) {
  return (
    <main className="min-h-screen pt-20 overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center bg-primary">
         <div className="absolute inset-0 z-0">
           <Image 
             src={imageSrc}
             alt={title}
             fill
             className="object-cover opacity-30"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
         </div>
         
         <div className="container mx-auto px-6 relative z-10 text-white">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="max-w-3xl"
            >
               <span className="text-secondary font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
                 Dedicated Care
               </span>
               <h1 className="text-5xl md:text-7xl font-bold mb-6">{title}</h1>
               <p className="text-xl md:text-2xl font-light italic opacity-80">{subtitle}</p>
            </motion.div>
         </div>
      </section>

      {/* Content Section */}
      <section className="py-32 bg-white">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
               <div>
                  <h2 className="text-4xl font-bold text-primary mb-12">Clinical Overview</h2>
                  <div className="prose prose-lg text-dental-muted leading-relaxed mb-12">
                     <p>{description}</p>
                  </div>
                  
                  <div className="flex flex-col gap-6">
                     {benefits.map((b, i) => (
                       <motion.div 
                         key={i}
                         initial={{ opacity: 0, x: -20 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         transition={{ delay: i * 0.1 }}
                         className="flex gap-4 items-center bg-dental-background p-6 rounded-dental border border-gray-50"
                       >
                          <CheckCircle2 className="text-secondary shrink-0" size={24} />
                          <span className="font-bold text-primary/80 italic">{b}</span>
                       </motion.div>
                     ))}
                  </div>
               </div>

               <div className="sticky top-32">
                  <div className="bg-primary p-12 rounded-[2rem] text-white overflow-hidden relative shadow-2xl">
                     <div className="absolute top-0 right-0 p-12 opacity-5 translate-x-1/2 -translate-y-1/2">
                        <ArrowRight size={300} />
                     </div>
                     <h3 className="text-3xl font-bold mb-6">Ready to book <br /> your visit?</h3>
                     <p className="opacity-70 mb-10 leading-relaxed">
                        Join 10,000+ patients in Gurgaon who trust Dr. Sharma for their dental excellence.
                     </p>
                     <div className="flex flex-col gap-4">
                        <Link href="/book" className="btn-success text-center py-4 uppercase font-bold tracking-widest text-sm shadow-xl shadow-success/20">
                           Schedule Appointment
                        </Link>
                        <a 
                          href="https://wa.me/910124XXXXXX?text=I%20have%20a%20clinical%20question%20regarding%20my%20dental%20health." 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-outline border-white text-white hover:bg-white hover:text-primary text-center py-4 uppercase font-bold tracking-widest text-sm"
                        >
                           Consult Online First
                        </a>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
