"use client";

import { motion } from "framer-motion";
import { Star, MessageSquareQuote, Plus, Minus } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const testimonials = [
  {
    name: "Rahul Gupta",
    role: "Patient since 2018",
    rating: 5,
    text: "Actually enjoyed my dental visit! The clinic is incredibly high-tech and Dr. Sharma is a true professional. Highly recommended for implants.",
  },
  {
    name: "Anita Roy",
    role: "Cosmetic Patient",
    rating: 5,
    text: "My teeth look better than ever. The teeth whitening procedure was painless and effective. Best cosmetic dentist in Gurgaon!",
  },
  {
    name: "Vikram Singh",
    role: "Regular Checkups",
    rating: 5,
    text: "The appointment booking was so seamless. No phone calls needed, done entirely online. Very impressed with the modern experience.",
  },
];

const faqs = [
  {
    question: "How do I book an appointment?",
    answer: "You can book an appointment directly through our website using the 'Book Now' button. It's a quick 5-step process where you can choose your service, doctor, and timeslot.",
  },
  {
    question: "What insurances do you accept?",
    answer: "We partner with major clinical insurance providers in India. Please contact us for specific details regarding your plan.",
  },
  {
    question: "Are you open on weekends?",
    answer: "Yes, we are open on Saturdays from 10:00 AM to 6:00 PM for scheduled appointments and emergencies.",
  },
];

export default function TrustAndSocial() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-32 bg-dental-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Testimonials */}
          <div>
            <h2 className="text-4xl font-bold text-primary mb-12 flex items-center gap-4">
               What Our Patients Say
            </h2>
            <div className="flex flex-col gap-6">
              {testimonials.map((t, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-dental shadow-sm border border-gray-100 hover:shadow-md transition-all group"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={18} className="fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-lg text-primary/80 italic mb-6 leading-relaxed">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-dental-background rounded-full flex items-center justify-center font-bold text-primary">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">{t.name}</h4>
                      <p className="text-sm text-dental-muted">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8">
               <Link href="/testimonials" className="text-secondary font-bold hover:underline transition-all underline-offset-4">
                  View all Patient Stories →
               </Link>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-4xl font-bold text-primary mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-dental border border-gray-100 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-lg text-primary">{faq.question}</span>
                    <div className="bg-secondary/10 p-1 rounded-full text-secondary">
                      {openFaq === idx ? <Minus size={18} /> : <Plus size={18} />}
                    </div>
                  </button>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="px-6 pb-6 text-dental-muted leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 mb-12">
               <Link href="/faq" className="text-secondary font-bold hover:underline transition-all underline-offset-4">
                  View full Clinical FAQ →
               </Link>
            </div>

             {/* Emergency Support Card */}
             <div className="mt-12 bg-primary p-8 rounded-dental text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150 rotate-12 transition-transform group-hover:scale-[1.8]">
                 <MessageSquareQuote size={120} />
               </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">Emergency Support</h3>
                <p className="opacity-80 mb-6 relative z-10">Dental emergency in Gurgaon? Call us immediately for priority service.</p>
                <button className="bg-secondary px-8 py-3 rounded-dental font-bold relative z-10 hover:bg-secondary-dark transition-colors">
                  Call Now: 0124-XXXXXXX
                </button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
