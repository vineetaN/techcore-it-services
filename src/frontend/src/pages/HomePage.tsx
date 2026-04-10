import { AboutSection } from "@/sections/AboutSection";
import { CaseStudiesSection } from "@/sections/CaseStudiesSection";
import { ClientsSection } from "@/sections/ClientsSection";
import { ContactSection } from "@/sections/ContactSection";
import { HeroSection } from "@/sections/HeroSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { WhyChooseUsSection } from "@/sections/WhyChooseUsSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <AboutSection />
      <CaseStudiesSection />
      <ClientsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
