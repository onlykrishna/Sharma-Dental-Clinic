import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

export default function ImplantsPage() {
  return (
    <ServicePageTemplate
      title="Dental Implants"
      subtitle="The Gold Standard in Tooth Replacement."
      description="Losing a tooth shouldn't mean losing your smile or your quality of life. Our specialized implant procedures provide the most durable, natural-feeling, and permanent solution for missing teeth, restoring both function and aesthetics."
      imageSrc="/implants.png"
      benefits={[
        "Osseointegrated Titanium Dental Implants for lifetime stability",
        "Expert Sinus Lift & Bone Grafting for complex cases",
        "Single-Tooth and Multiple-Tooth Replacement solutions",
        "Full-Mouth Dental Reconstruction options",
      ]}
    />
  );
}
