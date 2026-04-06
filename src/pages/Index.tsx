import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ServicesSection from "@/components/ServicesSection";
import LiveDemoSection from "@/components/LiveDemoSection";
import ProjectsSection from "@/components/ProjectsSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import SalesPitchSection from "@/components/SalesPitchSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <ServicesSection />
      <LiveDemoSection />
      <ProjectsSection />
      <BenefitsSection />
      <TestimonialsSection />
      <SalesPitchSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
