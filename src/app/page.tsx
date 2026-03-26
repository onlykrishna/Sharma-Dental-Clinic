import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import DoctorProfile from "@/components/home/DoctorProfile";
import TrustAndSocial from "@/components/home/SocialProof";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <div className="md:mt-8"></div> {/* Optimized Spacer */}
      <Services />
      <DoctorProfile />
      <TrustAndSocial />
      <Footer />
    </main>
  );
}
