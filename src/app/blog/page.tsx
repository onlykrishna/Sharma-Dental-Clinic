"use client";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { motion } from "framer-motion";
import { Search, ArrowRight, BookOpen, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const blogPosts = [
  {
    id: 1,
    title: "5 Tips for Whiter Teeth in 2026",
    excerpt: "Modern dental science offers new ways to achieve a brighter smile safely and effectively.",
    author: "Dr. R. Sharma",
    date: "March 20, 2026",
    readingTime: "5 min",
    category: "Cosmetic",
    image: "/cosmetic.png"
  },
  {
    id: 2,
    title: "Understanding Dental Implants: Is it for you?",
    excerpt: "Everything you need to know about the lifetime gold standard for missing teeth.",
    author: "Dr. R. Sharma",
    date: "March 15, 2026",
    readingTime: "8 min",
    category: "Implants",
    image: "/implants.png"
  },
  {
    id: 3,
    title: "The Importance of Regular Scaling",
    excerpt: "Why professional clinical cleaning is non-negotiable for long-term gum health.",
    author: "Dr. R. Sharma",
    date: "March 10, 2026",
    readingTime: "4 min",
    category: "Preventative",
    image: "/general.png"
  }
];

export default function BlogHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");

  const filteredPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Success! ${email} has been added to our clinical insights list.`);
      setEmail("");
    }
  };

  const handleDownload = () => {
    alert("Starting download of '2026 Clinical Dental Wellness Whitepaper'...");
  };

  return (
    <main className="min-h-screen pt-20 bg-dental-background">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-primary pt-32 pb-40 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
           <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
           >
              <span className="text-secondary font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Clinical Insights</span>
              <h1 className="text-5xl md:text-7xl font-bold mb-8 italic">Dental Wellness <br /> Knowledge Hub</h1>
              <p className="text-xl opacity-70 leading-relaxed font-light italic">
                 Expert oral healthcare advice directly from Dr. Sharma to help you maintain a perfect smile for a lifetime.
              </p>
           </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 -mt-20 relative z-10 pb-32">
         {/* Featured Search Area */}
         <div className="max-w-3xl mx-auto bg-white p-4 rounded-dental shadow-2xl flex items-center gap-4 border border-gray-100 mb-20">
            <Search className="text-dental-muted ml-4" />
            <input 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               placeholder="Search clinical topics (e.g. implants, whitening)..." 
               className="flex-grow bg-transparent outline-none py-4 text-lg text-primary placeholder:text-dental-muted"
            />
            <button className="btn-primary px-10 rounded-md">Find Article</button>
         </div>

         {/* Blog Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredPosts.length > 0 ? (
               filteredPosts.map((post, idx) => (
                  <motion.article 
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-dental overflow-hidden shadow-sm hover:shadow-2xl transition-all group"
                  >
                     <div className="relative aspect-video overflow-hidden">
                        <Image 
                           src={post.image}
                           alt={post.title}
                           fill
                           className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4">
                           <span className="bg-secondary text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest italic group-hover:scale-105 transition-transform inline-block">
                              {post.category}
                           </span>
                        </div>
                     </div>
                     
                     <div className="p-10 space-y-6">
                        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-dental-muted italic">
                           <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readingTime} READ</span>
                           <span className="opacity-30">|</span>
                           <span>{post.date}</span>
                        </div>
                        
                        <h2 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors italic leading-tight uppercase font-serif">
                           {post.title}
                        </h2>
                        
                        <p className="text-dental-muted leading-relaxed font-light">{post.excerpt}</p>
                        
                        <Link href={`/blog/${post.id}`} className="flex items-center gap-2 font-bold text-sm uppercase tracking-[0.2em] text-primary group-hover:translate-x-2 transition-transform italic">
                           Read Clinical Study <ArrowRight size={16} />
                        </Link>
                     </div>
                  </motion.article>
               ))
            ) : (
               <div className="col-span-full text-center py-20">
                  <p className="text-2xl font-bold text-primary italic">No articles found matching your query.</p>
               </div>
            )}
         </div>

         {/* Authority CTA */}
         <div className="mt-32 bg-primary p-20 rounded-[3rem] text-white flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group shadow-2xl">
            <div className="absolute top-0 right-0 p-20 opacity-5 rotate-12 transition-transform group-hover:scale-150">
               <BookOpen size={240} />
            </div>
            
            <div className="relative z-10 space-y-6 flex-grow">
               <h3 className="text-4xl font-bold italic">Deep Clinical Dive?</h3>
               <p className="opacity-70 text-lg font-light leading-relaxed italic max-w-xl">
                  Download our 2026 comprehensive Dental Health Whitepaper for a deep dive into advanced oral care technologies used at Sharma Dental.
               </p>
               <button 
                  onClick={handleDownload}
                  className="bg-secondary px-10 py-4 rounded-dental font-bold tracking-widest text-sm uppercase hover:bg-secondary-dark transition-colors shadow-lg shadow-secondary/20"
               >
                  Download Whitepaper
               </button>
            </div>
            
            <form onSubmit={handleNewsletter} className="relative z-10 w-full md:w-1/3 bg-white/10 p-10 rounded-dental border border-white/20 backdrop-blur-sm">
               <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 opacity-70">Newsletter Authority</p>
               <p className="text-lg italic font-light">Join 1k+ patients for monthly health breakthroughs.</p>
               <input 
                  type="email" 
                  value={email}
                  required
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email" 
                  className="w-full bg-white/5 border border-white/20 rounded-dental px-6 py-4 mt-6 focus:outline-none focus:border-secondary transition-colors"
               />
               <button type="submit" className="btn-success w-full mt-4 py-4 uppercase font-bold tracking-widest">
                  Get Insights
               </button>
            </form>
         </div>
      </div>

      <Footer />
    </main>
  );
}
