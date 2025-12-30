import { Navigation, Footer } from "@/components/layout";
import {
  HeroSection,
  ProblemSection,
  SolutionSection,
  HowItWorksSection,
  TestimonialsSection,
  PricingSection,
  GuaranteeSection,
  FAQSection,
  FinalCTASection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <PricingSection />
        <GuaranteeSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
