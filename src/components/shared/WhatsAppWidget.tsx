"use client";

import { motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Show notification after 5 seconds to grab attention
    const timer = setTimeout(() => setShowNotification(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = "+91124XXXXXXX"; // Replace with Dr. Sharma's clinical number
  const message = "Hello Dr. Sharma, I'd like to inquire about a dental treatment.";
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end gap-4">
      {/* Notification Bubble */}
      {showNotification && !isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-white p-6 rounded-dental shadow-2xl border border-gray-100 max-w-[280px] relative mb-2"
        >
          <button 
            onClick={() => setShowNotification(false)}
            className="absolute top-2 right-2 text-gray-300 hover:text-primary transition-colors"
          >
             <X size={16} />
          </button>
          <div className="flex gap-4">
             <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center text-success shrink-0">
                <MessageCircle size={20} />
             </div>
             <div>
                <p className="text-sm font-bold text-primary italic">Have a clinical question?</p>
                <p className="text-xs text-dental-muted mt-1 leading-relaxed">Dr. Sharma is available for quick queries on WhatsApp.</p>
             </div>
          </div>
        </motion.div>
      )}

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.open(waLink, "_blank")}
        className="w-20 h-20 bg-success text-white rounded-full flex items-center justify-center shadow-2xl relative group overflow-hidden shadow-success/20"
      >
         <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
         <MessageCircle size={36} strokeWidth={2} />
         
         <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-white rounded-full translate-x-1 -translate-y-1 animate-pulse" />
      </motion.button>
    </div>
  );
}
