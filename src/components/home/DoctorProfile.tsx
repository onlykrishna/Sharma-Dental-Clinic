"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Award, GraduationCap, CheckCircle2 } from "lucide-react";

export default function DoctorProfile() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image
                src="/dr_sharma.png"
                alt="Dr. Sharma - Principal Dentist"
                fill
                className="object-cover"
              />
            </div>
            {/* Experience Floating Card */}
            <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-dental text-white shadow-2xl hidden md:block">
              <p className="text-4xl font-bold mb-1">15+</p>
              <p className="text-sm uppercase tracking-widest opacity-80">Years Expertise</p>
            </div>
          </motion.div>

          {/* Content Container */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div>
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                MEET YOUR DENTIST
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Dr. R. Sharma, <br /> <span className="text-dental-muted">BDS, MDS, Implantologist</span>
              </h2>
              <p className="text-lg text-dental-muted leading-relaxed mb-8">
                With a passion for combining clinical excellence with artistic care, Dr. Sharma has spent over a decade perfecting the smiles of patients across Gurgaon. He specializes in advanced implantology and cosmetic smile design, ensuring every patient leaves with renewed confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BenefitItem
                icon={<GraduationCap className="text-secondary" />}
                title="Premier Education"
                desc="Top-tier medical credentials from leading institutions."
              />
              <BenefitItem
                icon={<Award className="text-secondary" />}
                title="Expert Specialist"
                desc="Fellowship in Advanced Implant Dentistry."
              />
              <BenefitItem
                icon={<CheckCircle2 className="text-secondary" />}
                title="10k+ Procedures"
                desc="Proven track record of successful dental transformations."
              />
            </div>

            <div className="mt-8 flex gap-4">
              <Link href="/doctors/sharma" className="btn-primary px-10 flex items-center justify-center">Read Biography</Link>
              <Link href="/book" className="btn-outline flex items-center justify-center">Consult Doctor</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BenefitItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex gap-4 p-6 bg-dental-background rounded-dental border border-gray-100 hover:border-secondary transition-colors group">
      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-secondary group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-primary mb-1">{title}</h4>
        <p className="text-sm text-dental-muted">{desc}</p>
      </div>
    </div>
  );
}
