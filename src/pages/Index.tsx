import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import MenusSection from "@/components/MenusSection";
import TastingSection from "@/components/TastingSection";
import VideoSection from "@/components/VideoSection";
import BadgesSection from "@/components/BadgesSection";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Zora Bila",
  image: "https://zorabila.com/images/about-hero.png",
  url: "https://zorabila.com/",
  telephone: "+385 21 000 000",
  servesCuisine: ["Mediterranean", "Dalmatian", "Modern"],
  priceRange: "€€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Šetalište Petra Preradovića 2",
    addressLocality: "Split",
    addressCountry: "HR",
  },
  openingHours: ["Tu-Su 13:00-23:00"],
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Zora Bila — Modern Mediterranean Fine Dining in Split"
        description="Modern Mediterranean fine dining in Split, Croatia. Seasonal tasting menus by chefs Sandra and Dane blending Dalmatian tradition with contemporary technique."
        path="/"
        jsonLd={restaurantJsonLd}
      />
      <Navbar />
      <h1 className="sr-only">Zora Bila — Modern Mediterranean Fine Dining in Split</h1>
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
