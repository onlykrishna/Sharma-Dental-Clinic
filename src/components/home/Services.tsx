"use client";

import { motion } from "framer-motion";
import { Sparkles, Smile, ShieldCheck, Microscope, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Smile className="text-secondary" size={40} />,
    title: "General Dentistry",
    description: "Comprehensive oral exams, preventative care, and gentle cleanings for the whole family.",
    link: "/services/general",
  },
  {
    icon: <Sparkles className="text-secondary" size={40} />,
    title: "Cosmetic Dentistry",
    description: "Transform your smile with professional teeth whitening, high-end veneers, and bonding.",
    link: "/services/cosmetic",
  },
  {
    icon: <ShieldCheck className="text-secondary" size={40} />,
    title: "Orthodontics",
    description: "Align your teeth with confidence using traditional braces or modern Invisalign clear aligners.",
    link: "/services/orthodontics",
  },
  {
    icon: <Microscope className="text-secondary" size={40} />,
    title: "Dental Implants",
    description: "Specialized, durable, and natural-looking tooth replacements using advanced surgical tech.",
    link: "/services/implants",
  },
];

export default function Services() {
  return (
    <section className="pb-32 bg-dental-background pt-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-20 animate-in fade-in slide-in-from-bottom-5">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Modern Solutions for <br /> Lasting Oral Health
            </h2>
            <p className="text-lg text-dental-muted max-w-xl">
              We combine advanced clinical technology with a bespoke, boutique patient experience in Gurgaon.
            </p>
          </div>
          <Link href="/services" className="btn-outline flex items-center gap-2 group mb-2 lg:mb-4">
            View All Services
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="service-card flex flex-col items-start gap-6 relative group h-full"
            >
              <div className="p-4 bg-secondary/10 rounded-dental mb-2 group-hover:bg-secondary/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors">
                {service.title}
              </h3>
              <p className="text-dental-muted flex-grow">
                {service.description}
              </p>
              <Link
                href={service.link}
                className="text-primary font-bold flex items-center gap-2 group/link mt-auto"
              >
                Learn More
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover/link:bg-secondary group-hover/link:text-white transition-all">
                  <ArrowRight size={16} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
