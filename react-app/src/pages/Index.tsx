import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Integrations from "@/components/Integrations";
import Testimonials from "@/components/Testimonials";
import PricingPreview from "@/components/PricingPreview";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ColorTheme from "@/components/ColorTheme";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Integrations />
      <Testimonials />
      <PricingPreview />
      <CTA />
      <Footer />
      <ColorTheme />
    </div>
  );
};

export default Index;
