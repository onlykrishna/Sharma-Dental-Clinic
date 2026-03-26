"use client";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, User, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const blogPosts = [
  {
    id: 1,
    title: "5 Tips for Whiter Teeth in 2026",
    content: "Modern dental science offers new ways to achieve a brighter smile safely and effectively. At Sharma Dental, we utilize proprietary activation gels that ensure 0% sensitivity while achieving maximum clinical whiteness in just 45 minutes. Whether you are preparing for a wedding or a professional presentation, our smile redesign program is the benchmark for aesthetic excellence in Gurgaon.",
    author: "Dr. R. Sharma",
    date: "March 20, 2026",
    readingTime: "5 min",
    category: "Cosmetic",
    image: "/cosmetic.png"
  },
  {
    id: 2,
    title: "Understanding Dental Implants: Is it for you?",
    content: "Losing a tooth shouldn't mean losing your smile or your quality of life. Our specialized implant procedures provide the most durable, natural-feeling, and permanent solution for missing teeth, restoring both function and aesthetics. At Sharma Dental, we use osseo-integrated titanium implants designed for lifetime stability. Our Sinus Lift and Bone Grafting protocols ensure success even in complex cases.",
    author: "Dr. R. Sharma",
    date: "March 15, 2026",
    readingTime: "8 min",
    category: "Implants",
    image: "/implants.png"
  },
  {
    id: 3,
    title: "The Importance of Regular Scaling",
    content: "Professional clinical cleaning is non-negotiable for long-term gum health. Scaling goes beyond what brushing and flossing can achieve by removing tartar buildup that causes gingivitis and periodontal disease. Dr. Sharma recommends a professional scaling session every 6 months to maintain peak oral hygiene and prevent tooth decay before it becomes a clinical emergency.",
    author: "Dr. R. Sharma",
    date: "March 10, 2026",
    readingTime: "4 min",
    category: "Preventative",
    image: "/general.png"
  }
];

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === Number(id)) || blogPosts[0];

  return (
    <main className="min-h-screen pt-20 bg-dental-background">
      <Navbar />

      <article className="container mx-auto px-6 py-32 max-w-4xl">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="space-y-12"
         >
            <Link href="/blog" className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs italic hover:text-secondary group transition-colors">
               <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
               Back to Knowledge Hub
            </Link>
            
            <div className="space-y-6">
               <span className="bg-secondary/10 text-secondary px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest italic">{post.category}</span>
               <h1 className="text-5xl md:text-7xl font-bold text-primary italic leading-tight">{post.title}</h1>
               <div className="flex items-center gap-8 text-dental-muted font-bold tracking-widest text-xs uppercase italic pt-4">
                  <span className="flex items-center gap-2"><User size={14} /> {post.author}</span>
                  <span className="flex items-center gap-2"><Clock size={14} /> {post.readingTime} read</span>
                  <span>{post.date}</span>
               </div>
            </div>

            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
               <Image src={post.image} alt={post.title} fill className="object-cover" />
            </div>

            <div className="prose prose-2xl max-w-none text-dental-muted font-light italic leading-[2.2] py-20 border-b border-gray-100">
               {post.content}
            </div>

            <div className="flex justify-between items-center py-10">
               <div className="flex items-center gap-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary italic">Share clinical insight:</span>
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-100 hover:border-secondary transition-all">
                     <Share2 size={18} className="text-secondary" />
                  </button>
               </div>
               <Link href="/book" className="btn-success px-12 py-4 italic uppercase tracking-widest text-sm font-bold shadow-xl shadow-success/20">
                  Discuss with Dr. Sharma ✦
               </Link>
            </div>
         </motion.div>
      </article>

      <Footer />
    </main>
  );
}
