import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

export default function CosmeticPage() {
  return (
    <ServicePageTemplate
      title="Cosmetic Dentistry"
      subtitle="The Art of Your Perfect Smile."
      description="At Sharma Dental Clinic, we believe a smile is more than just teeth—it's a signature of confidence. Our cosmetic treatments use the latest digital smile design technology to customize every detail of your transformation."
      imageSrc="/cosmetic.png"
      benefits={[
        "Professional Clinical Teeth Whitening (up to 8 shades lighter)",
        "High-End Porcelain Veneers & Lumineers",
        "Bespoke Smile Design & Digital Preview",
        "Aesthetic Composite Bonding for small corrections",
      ]}
    />
  );
}
