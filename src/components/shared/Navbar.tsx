"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Calendar } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 h-20 flex items-center">
      <div className="container mx-auto px-6 h-full flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="font-serif text-2xl font-bold text-primary flex items-center gap-2">
          <span className="text-secondary">✦</span>
          SHARMA DENTAL
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/doctors">Doctors</NavLink>
          <NavLink href="/blog">Clinical Blog</NavLink>
          <NavLink href="/about">About Us</NavLink>
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button className="text-primary font-bold flex items-center gap-2 border-r pr-4 mr-2 border-gray-200">
            <Phone size={18} className="text-secondary" />
            0124-XXXXXXX
          </button>
          <Link href="/book" className="btn-success flex items-center gap-2 py-2">
            <Calendar size={18} />
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-6 shadow-xl lg:hidden">
          <NavLink href="/services" mobile onClick={() => setIsOpen(false)}>Services</NavLink>
          <NavLink href="/doctors" mobile onClick={() => setIsOpen(false)}>Doctors</NavLink>
          <NavLink href="/about" mobile onClick={() => setIsOpen(false)}>About Us</NavLink>
          <NavLink href="/testimonials" mobile onClick={() => setIsOpen(false)}>Reviews</NavLink>
          <NavLink href="/faq" mobile onClick={() => setIsOpen(false)}>FAQ</NavLink>
          <div className="flex flex-col gap-4 mt-4 pt-4 border-t border-gray-100">
             <Link href="/book" className="btn-success flex items-center justify-center gap-2">
                <Calendar size={18} />
                Book Appointment
             </Link>
             <button className="btn-outline flex items-center justify-center gap-2">
                <Phone size={18} />
                Call Clinic
             </button>
          </div>
        </div>
      )}
    </nav>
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
