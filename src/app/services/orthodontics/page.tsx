import ServicePageTemplate from "@/components/shared/ServicePageTemplate";

export default function OrthoPage() {
  return (
    <ServicePageTemplate
      title="Orthodontics"
      subtitle="Better Alignment. Brighter Confidence."
      description="Straightening your teeth is more than just about looks—it's about correct bite function and long-term oral health. We offer a full range of orthodontic solutions from traditional metal braces to modern, near-invisible clear aligners like Invisalign."
      imageSrc="/ortho.png"
      benefits={[
        "Modern Invisalign Clear Aligners (No Metal, No Food Restrictions)",
        "Traditional Metal & Ceramic Braces with Expert Precision",
        "Phase 1 Interceptive Orthodontics for children",
        "Retainer follow-ups for permanent alignment results",
      ]}
    />
  );
}
