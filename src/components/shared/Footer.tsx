"use client";

import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary pt-32 pb-16 text-white overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 pb-20 border-b border-white/10">
          
          {/* Clinic Brand Area */}
          <div className="flex flex-col gap-8">
            <Link href="/" className="font-serif text-3xl font-bold flex items-center gap-2">
              <span className="text-secondary tracking-widest text-4xl mt-1">✦</span>
              SHARMA DENTAL
            </Link>
            <p className="text-lg text-white/60 leading-relaxed font-light italic">
              "Redefining clinical excellence in Gurgaon since 2011. Your smile, our commitment."
            </p>
            <div className="flex gap-4">
              <span className="text-white/40 italic text-sm font-bold uppercase tracking-widest">Follow us for clinical updates</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-secondary">Clinic Links</h4>
            <div className="flex flex-col gap-4">
              <FooterLink href="/services">Our Services</FooterLink>
              <FooterLink href="/sharma">Dr. R. Sharma</FooterLink>
              <FooterLink href="/about">About Clinic</FooterLink>
              <FooterLink href="/patient-portal">Patient Portal</FooterLink>
              <FooterLink href="/contact">Location & Maps</FooterLink>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-secondary">Contact Us</h4>
            <div className="flex flex-col gap-6">
              <ContactItem
                icon={<MapPin size={24} className="text-secondary" />}
                title="Find Us"
                text="Sector 54, Golf Course Road, Gurgaon, Haryana 122002"
              />
              <ContactItem
                icon={<Phone size={24} className="text-secondary" />}
                title="Call Us"
                text="+91 124 XXX XXXX"
              />
              <ContactItem
                icon={<Mail size={24} className="text-secondary" />}
                title="Email Us"
                text="info@sharmadental.in"
              />
            </div>
          </div>

          {/* Newsletter / Action */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-secondary">Join Newsletter</h4>
            <p className="text-white/60 mb-8 font-light italic">Get oral health tips and clinical updates monthly.</p>
            <div className="relative group">
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full bg-white/5 border border-white/20 rounded-dental px-6 py-4 focus:outline-none focus:border-secondary transition-all text-white placeholder:text-white/30"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-secondary/10 hover:bg-secondary text-secondary hover:text-white px-4 rounded-md transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
             <p className="text-xs text-white/30 mt-6 tracking-wide uppercase font-bold italic">
               * Trusted by 1,000+ local subscribers.
             </p>
          </div>
        </div>

        <div className="pt-16 flex flex-col md:flex-row justify-between items-center gap-8">
           <p className="text-sm text-white/40 font-light italic">
             &copy; 2026 Sharma Dental Clinic. All Rights Reserved. <span className="mx-2">|</span> 
             Designed with Clinical Precision.
           </p>
           <div className="flex gap-8 text-sm text-white/60">
             <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
             <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
           </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-white/60 hover:text-white hover:translate-x-2 transition-all flex items-center gap-2 group italic font-light">
      <div className="w-1.5 h-1.5 rounded-full bg-secondary scale-0 group-hover:scale-100 transition-all opacity-0 group-hover:opacity-100" />
      {children}
    </Link>
  );
}

function ContactItem({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1">{icon}</div>
      <div>
        <h5 className="font-bold text-white mb-1">{title}</h5>
        <p className="text-white/60 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all group shadow-sm bg-white/5">
       <div className="text-white group-hover:scale-110 transition-transform">{icon}</div>
    </button>
  );
}
