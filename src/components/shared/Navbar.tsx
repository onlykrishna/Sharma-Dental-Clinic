"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-100 h-20 flex items-center">
        <div className="container mx-auto px-6 h-full flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl font-bold text-primary flex items-center gap-2">
            <span className="text-secondary">✦</span>
            SHARMA DENTAL
          </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/doctors">Doctors</NavLink>
          <NavLink href="/testimonials">Reviews</NavLink>
          <NavLink href="/faq">FAQ</NavLink>
          <NavLink href="/blog">Clinical Blog</NavLink>
          <NavLink href="/about">About Us</NavLink>
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:0124-XXXXXXX" className="text-primary font-bold flex items-center gap-2 border-r pr-4 mr-2 border-gray-200 hover:text-secondary transition-colors">
            <Phone size={18} className="text-secondary" />
            0124-XXXXXXX
          </a>
          <Link href="/book" className="btn-success flex items-center gap-2 py-3 px-6 shadow-lg shadow-success/10 hover:shadow-success/20 transition-all font-bold uppercase tracking-widest text-[10px]">
            <Calendar size={16} />
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-primary p-2 hover:bg-gray-100 rounded-full transition-colors" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-[55] lg:hidden"
            />
            
            {/* Menu Slide */}
            <motion.div 
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-[60] shadow-2xl p-8 flex flex-col gap-8 lg:hidden overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="font-serif text-xl font-bold text-primary italic">SHARMA DENTAL</span>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={24} /></button>
              </div>
              
              <nav className="flex flex-col gap-4">
                <NavLink href="/services" mobile onClick={() => setIsOpen(false)}>Services Catalog</NavLink>
                <NavLink href="/doctors" mobile onClick={() => setIsOpen(false)}>Medical Team</NavLink>
                <NavLink href="/testimonials" mobile onClick={() => setIsOpen(false)}>Patient Stories</NavLink>
                <NavLink href="/faq" mobile onClick={() => setIsOpen(false)}>Clinical FAQ</NavLink>
                <NavLink href="/about" mobile onClick={() => setIsOpen(false)}>Our Clinic</NavLink>
                <NavLink href="/blog" mobile onClick={() => setIsOpen(false)}>Knowledge Hub</NavLink>
              </nav>

              <div className="flex flex-col gap-4 mt-auto pt-8 border-t border-gray-100">
                <Link href="/book" onClick={() => setIsOpen(false)} className="btn-success flex items-center justify-center gap-2 py-5 font-bold uppercase tracking-widest text-xs">
                    <Calendar size={18} />
                    Schedule Appointment
                </Link>
                <a href="tel:0124-XXXXXXX" className="btn-outline flex items-center justify-center gap-2 py-5 font-bold uppercase tracking-widest text-xs">
                    <Phone size={18} />
                    Call 0124-XXXXXXX
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ href, children, mobile, onClick }: { href: string; children: React.ReactNode; mobile?: boolean; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${
        mobile ? "text-xl font-bold py-2 border-b border-gray-50 last:border-0" : "font-semibold hover:text-secondary transition-colors"
      } text-primary`}
    >
      {children}
    </Link>
  );
}
