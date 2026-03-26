"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search, HelpCircle } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const faqs = [
  {
    q: "How often should I visit for a dental check-up?",
    a: "For most patients, we recommend a clinical check-up every 6 months. This allows us to catch potential issues early and perform professional scaling to maintain gum health."
  },
  {
    q: "Are dental implants painful?",
    a: "The procedure is performed under local anesthesia, so you won't feel any pain during the surgery. Most patients report only mild discomfort for 2-3 days post-surgery, easily managed with standard pain relief."
  },
  {
    q: "Do you offer emergency dental services?",
    a: "Yes, Sharma Dental Clinic prioritizes emergency cases. If you have severe pain, a knocked-out tooth, or excessive bleeding, contact our emergency line immediately for same-day triage."
  },
  {
    q: "What are the benefits of Clear Aligners (Invisalign) over traditional braces?",
    a: "Aligners are virtually invisible, removable for eating and brushing, and generally more comfortable. They also require fewer office visits than traditional orthodontics."
  },
  {
    q: "How can I whiten my teeth safely?",
    a: "We offer professional clinical whitening which is monitored by Dr. Sharma. This is far safer and more effective than over-the-counter kits, as it protects your enamel and gum tissue."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-dental-background">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
           <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
           >
              <h1 className="text-4xl md:text-6xl font-bold text-primary italic lowercase tracking-tight mb-6">Patient Support Hub</h1>
              <p className="text-lg text-dental-muted font-light italic leading-relaxed">Everything you need to know about your clinical care journey at Sharma Dental Clinic.</p>
           </motion.div>
        </div>

        {/* Search */}
        <div className="relative max-w-xl mb-12 shadow-sm">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-30" size={20} />
           <input 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             placeholder="Search clinical topics..." 
             className="w-full bg-white border border-gray-100 rounded-dental pl-12 pr-6 py-4 focus:outline-none focus:border-primary transition-all text-sm font-bold uppercase tracking-widest"
           />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
           <div className="space-y-4">
              {filteredFaqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-dental shadow-sm border border-gray-50 overflow-hidden">
                   <button 
                     onClick={() => setOpenIndex(openIndex === i ? null : i)}
                     className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                   >
                      <span className="font-bold text-primary italic text-lg leading-snug pr-8">{faq.q}</span>
                      {openIndex === i ? <Minus size={20} className="text-secondary shrink-0" /> : <Plus size={20} className="text-primary shrink-0 opacity-40" />}
                   </button>
                   <AnimatePresence>
                      {openIndex === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="bg-dental-background"
                        >
                           <div className="p-8 text-dental-muted leading-relaxed font-light italic border-t border-gray-50">
                              {faq.a}
                           </div>
                        </motion.div>
                      )}
                   </AnimatePresence>
                </div>
              ))}

              {filteredFaqs.length === 0 && (
                <div className="p-12 text-center text-dental-muted italic">
                   No clinical answers found matching your query. Please contact us directly.
                </div>
              )}
           </div>

           <div className="bg-primary p-12 rounded-[2rem] text-white sticky top-32 shadow-2xl">
              <HelpCircle className="text-secondary mb-8" size={48} />
              <h3 className="text-3xl font-bold mb-6">Still have questions?</h3>
              <p className="opacity-70 mb-10 leading-relaxed font-light italic">
                 Our clinical assistants are available for immediate triage and guidance.
              </p>
              <div className="space-y-4">
                 <button className="w-full btn-success py-4 font-bold uppercase tracking-widest text-sm shadow-xl shadow-success/20">
                    Whatsapp Clinic Support
                 </button>
                 <button className="w-full btn-outline border-white text-white hover:bg-white hover:text-primary py-4 font-bold uppercase tracking-widest text-sm">
                    Call 0124-XXXXXXX
                 </button>
              </div>
           </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
