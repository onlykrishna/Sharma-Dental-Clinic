import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

export default function GeneralPage() {
  return (
    <ServicePageTemplate
      title="General Dentistry"
      subtitle="The Foundation of Your Lifelong Smile."
      description="From routine checkups to professional cleanings, our general dentistry services are designed to keep your natural teeth healthy and functional for a lifetime. We use gentle techniques to ensure a stress-free experience for patients of all ages."
      imageSrc="/general.png"
      benefits={[
        "Comprehensive Oral Health Examinations",
        "Gentle Professional Teeth Scaling & Polishing",
        "Expert Cavity Fillings & Root Canal Therapy",
        "Preventative Sealants & Fluoride Treatments",
      ]}
    />
  );
}
