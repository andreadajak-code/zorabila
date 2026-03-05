import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import MenusSection from "@/components/MenusSection";
import TastingSection from "@/components/TastingSection";
import VideoSection from "@/components/VideoSection";
import BadgesSection from "@/components/BadgesSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ThemeToggle />
      <HeroSlider />
      <AboutSection />
      <TestimonialsSection />
      <MenusSection />
      <TastingSection />
      <VideoSection />
      <BadgesSection />
      <Footer />
    </div>
  );
};

export default Index;
