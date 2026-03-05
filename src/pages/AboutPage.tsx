import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";
import PageHero from "@/components/PageHero";
import DecorSvg from "@/components/DecorSvg";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ThemeToggle />

      <PageHero title="About Us" backgroundImage="/images/about-hero.png" />

      {/* About Content */}
      <section className="max-w-4xl mx-auto px-6 py-16 sm:py-24">
        <div className="text-center mb-12">
          <p className="text-gold font-cursive text-lg mb-2">Restaurant life</p>
          <div className="flex items-center justify-center gap-4">
            <DecorSvg />
            <h2 className="text-2xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
              About Us
            </h2>
            <DecorSvg />
          </div>
        </div>

        <div className="text-center text-foreground/70 font-light leading-relaxed space-y-6 text-sm sm:text-base mb-16">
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

        <div className="max-w-2xl mx-auto">
          <img
            src="/images/about-chef.jpg"
            alt="Chef at Zora Bila"
            className="w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      <Footer />
    </div>
  );
};

export default AboutPage;
