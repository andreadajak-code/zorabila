import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const bookRef = useScrollReveal(0.2);
  const storyRef = useScrollReveal(0.15);
  const imgLeftRef = useScrollReveal(0.15);
  const imgRightRef = useScrollReveal(0.15);

  return (
    <section id="about" className="bg-background">
      {/* Book a Table — cinematic CTA */}
      <div
        ref={bookRef.ref}
        id="reservations"
        className="relative py-24 sm:py-32 overflow-hidden"
      >
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/40 to-background" />
        
        <div className={`relative text-center transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          bookRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <p className="text-gold font-cursive text-lg sm:text-xl mb-4 opacity-80">
            Reservations
          </p>
          
          {/* Decorative line */}
          <div className={`w-16 h-[1px] bg-gold/30 mx-auto mb-8 transition-transform duration-1000 delay-200 origin-center ${
            bookRef.isVisible ? "scale-x-100" : "scale-x-0"
          }`} />
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl uppercase tracking-widest-xl font-extralight text-foreground mb-10">
            Book a Table
          </h2>
          
          <Link
            to="/reservations"
            className="group relative inline-block border border-gold/40 text-gold uppercase tracking-widest-xl text-[11px] px-12 py-5 hover:border-gold transition-all duration-700 font-light btn-glow"
          >
            <span className="relative z-10 group-hover:text-gold-light transition-colors duration-700">
              Reserve
            </span>
          </Link>
        </div>
      </div>

      {/* About Us — editorial asymmetric layout */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-32">
        <div
          ref={storyRef.ref}
          className={`mb-20 sm:mb-28 max-w-2xl transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            storyRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <p className="text-gold font-cursive text-lg mb-4 opacity-80">Our Story</p>
          <div className={`w-12 h-[1px] bg-gold/30 mb-8 transition-transform duration-1000 delay-300 origin-left ${
            storyRef.isVisible ? "scale-x-100" : "scale-x-0"
          }`} />
          <h2 className="text-2xl sm:text-3xl md:text-4xl uppercase tracking-widest-xl font-extralight text-foreground mb-8 leading-[1.3]">
            About Us
          </h2>
          <p className="text-foreground/50 font-light leading-[2] text-sm sm:text-[15px]">
            Zora bila by Sandra & Dane is a family and life project of Sandra and Dane Tahirovic. 
            The facility has been operating since 2011, and as we like to say, gastronomy is our life. 
            A life that daily seeks a new performance and excellence, similar to that of a live concert.
          </p>
        </div>

        {/* Asymmetric image grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-4 items-end">
          <div
            ref={imgLeftRef.ref}
            className={`md:col-span-7 overflow-hidden transition-all duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] ${
              imgLeftRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}
          >
            <div className="overflow-hidden">
              <img
                src="/images/about-1.png"
                alt="Zora Bila dish"
                className="w-full object-cover hover:scale-[1.03] transition-transform duration-[1.4s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                loading="lazy"
              />
            </div>
          </div>
          <div
            ref={imgRightRef.ref}
            className={`md:col-span-5 md:pb-12 overflow-hidden transition-all duration-[1.2s] delay-200 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              imgRightRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}
          >
            <div className="overflow-hidden">
              <img
                src="/images/about-2.png"
                alt="Zora Bila interior"
                className="w-full object-cover hover:scale-[1.03] transition-transform duration-[1.4s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
