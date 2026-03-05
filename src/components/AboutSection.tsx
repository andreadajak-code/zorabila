import { Link } from "react-router-dom";
import DecorSvg from "./DecorSvg";

const AboutSection = () => {
  return (
    <section id="about" className="bg-background">
      {/* Book a Table */}
      <div id="reservations" className="text-center py-12 sm:py-16 bg-secondary/50 px-4">
        <p className="text-gold font-cursive text-base sm:text-lg mb-2">Reservations</p>
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
          <DecorSvg className="w-8 sm:w-auto" />
          <h2 className="text-xl sm:text-2xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
            Book a Table
          </h2>
          <DecorSvg className="w-8 sm:w-auto" />
        </div>
        <Link
          to="/reservations"
          className="inline-block border border-gold text-gold uppercase tracking-widest-xl text-xs px-8 sm:px-10 py-3 sm:py-4 hover:bg-gold hover:text-primary-foreground transition-all font-light"
        >
          Book
        </Link>
      </div>

      {/* About Us */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-gold font-cursive text-base sm:text-lg mb-2">Our Story</p>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <DecorSvg className="w-8 sm:w-auto" />
            <h2 className="text-xl sm:text-2xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
              About Us
            </h2>
            <DecorSvg className="w-8 sm:w-auto" />
          </div>
        </div>
        <p className="text-center text-foreground/70 font-light leading-relaxed max-w-3xl mx-auto mb-12 sm:mb-16 text-sm sm:text-base px-2">
          Zora bila by Sandra & Dane is a family and life project of Sandra and Dane Tahirovic. 
          The facility has been operating since 2011, and as we like to say, gastronomy is our life. 
          A life that daily seeks a new performance and excellence, similar to that of a live concert.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center">
          <img
            src="/images/about-1.png"
            alt="Zora Bila dish"
            className="w-full object-cover"
            loading="lazy"
          />
          {/* SVG Pattern - decorative column */}
          <div className="hidden md:flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 289 543" className="max-w-[200px] opacity-30">
              <path fill="none" className="stroke-gold" strokeWidth="1.5" strokeMiterlimit="10" d="M0 0l72.457 72.457L0 144.913l72.457 72.457L0 289.826l72.457 72.456L0 434.739l72.457 72.456-36.229 36.229M72.457 0L0 72.457l72.457 72.457L0 217.37l72.457 72.457L0 362.282l72.457 72.457L0 507.195l36.229 36.229m72.457 0l36.229-36.229-72.457-72.456 72.457-72.457-72.457-72.456 72.457-72.457-72.457-72.457 72.457-72.457L72.457 0m72.457 0L72.457 72.457l72.457 72.457-72.457 72.456 72.457 72.457-72.457 72.456 72.457 72.457-72.457 72.456 36.229 36.229m72.457-.001l36.229-36.229-72.457-72.456 72.457-72.457-72.457-72.456 72.457-72.457-72.457-72.457 72.457-72.457L144.914 0m72.457 0l-72.457 72.457 72.457 72.457-72.457 72.457 72.457 72.457-72.457 72.456 72.457 72.457-72.457 72.456 36.229 36.229" />
            </svg>
          </div>
          <img
            src="/images/about-2.png"
            alt="Zora Bila interior"
            className="w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
