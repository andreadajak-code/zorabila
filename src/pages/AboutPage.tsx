import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";
import PageHero from "@/components/PageHero";
import DecorSvg from "@/components/DecorSvg";
import ArtDecoPattern from "@/components/ArtDecoPattern";
import TestimonialsSection from "@/components/TestimonialsSection";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutPage = () => {
  const titleReveal = useScrollReveal(0.2);
  const textReveal = useScrollReveal(0.15);
  const patternReveal = useScrollReveal(0.2);
  const photoReveal = useScrollReveal(0.2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ThemeToggle />

      <PageHero title="About Us" backgroundImage="/images/about-hero.png" />

      {/* About Content - 3 column layout like original WP */}
      <section className="max-w-[1300px] mx-auto px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-8 lg:gap-12 items-start">
          
          {/* Left column - Art Deco Pattern */}
          <div
            ref={patternReveal.ref}
            className={`hidden lg:flex justify-center items-center pt-24 transition-all duration-1000 ease-out ${
              patternReveal.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <ArtDecoPattern className="w-48 h-auto" />
          </div>

          {/* Center column - Title & Text */}
          <div>
            <div
              ref={titleReveal.ref}
              className={`text-center mb-12 transition-all duration-700 ease-out ${
                titleReveal.isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <p className="text-gold font-cursive text-lg mb-2">Restaurant life</p>
              <div className="flex items-center justify-center gap-4">
                <DecorSvg />
                <h2 className="text-2xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
                  About Us
                </h2>
                <DecorSvg />
              </div>
            </div>

            <div
              ref={textReveal.ref}
              className={`text-center text-foreground/70 font-light leading-relaxed space-y-6 text-sm sm:text-base transition-all duration-700 delay-200 ease-out ${
                textReveal.isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <p>
                Zora bila by Sandra &amp; Dane is a family and life project of Sandra and Dane Tahirovic. 
                The facility has been operating since 2011, and as we like to say, gastronomy is our life. 
                A life that daily seeks a new performance and excellence, similar to that of a live concert. 
                Everything well done yesterday, but tomorrow is just a memory and a new day is a completely 
                new opportunity for new performance and new excellence. This is how it turns out when you 
                bring your own emotions, love, passion into cooking.
              </p>
              <p>
                The heart and soul of our life is in the kitchen, but we pay great attention to the service, 
                where through a cordial and warm welcome, we also want to present the warmth and kindness of 
                the Mediterranean, which, along with the warm blood and temperament of the host, is felt at 
                every step in Dalmatia. The selection of wines that will accompany our dishes is extremely 
                important to us, so our wine list includes all those wines that we have previously tasted and 
                made sure that these wines are an excellent accompaniment to our food.
              </p>
            </div>
          </div>

          {/* Right column - Chef Photo */}
          <div
            ref={photoReveal.ref}
            className={`flex justify-center items-center pt-0 lg:pt-24 transition-all duration-1000 delay-300 ease-out ${
              photoReveal.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <img
              src="/images/about-chef.jpg"
              alt="Chef at Zora Bila"
              className="w-full max-w-xs lg:max-w-none object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Video / Parallax Section */}
      <VideoSection />

      {/* Testimonials */}
      <TestimonialsSection />

      <Footer />
    </div>
  );
};

export default AboutPage;
