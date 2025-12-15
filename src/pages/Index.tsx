import HeroSection from "@/components/HeroSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import ModulesSection from "@/components/ModulesSection";
import WhoIsForSection from "@/components/WhoIsForSection";
import MentorsSection from "@/components/MentorsSection";
import WhatYouGetSection from "@/components/WhatYouGetSection";
import ToppersSection from "@/components/ToppersSection";
import PromiseSection from "@/components/PromiseSection";
import ComparisonSection from "@/components/ComparisonSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import StickyFooter from "@/components/StickyFooter";

const Index = () => {
  return (
    <main className="min-h-screen pb-24">
      <HeroSection />
      <TestimonialsSection />
      <AboutSection />
      <ModulesSection />
      <WhoIsForSection />
      <MentorsSection />
      <WhatYouGetSection />
      <ToppersSection />
      <PromiseSection />
      <ComparisonSection />
      <PricingSection />
      <FAQSection />
      <StickyFooter />
    </main>
  );
};

export default Index;
