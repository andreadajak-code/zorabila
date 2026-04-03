import { useScrollReveal } from "@/hooks/useScrollReveal";

const TastingSection = () => {
  const sectionRef = useScrollReveal(0.1);
  const imgRef = useScrollReveal(0.1);
  const textRef = useScrollReveal(0.15);

  return (
    <section className="bg-background py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-6 items-center">
        {/* Images — staggered */}
        <div
          ref={imgRef.ref}
          className={`md:col-span-4 overflow-hidden transition-all duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] ${
            imgRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
          }`}
        >
          <div className="overflow-hidden">
            <img
              src="/images/tasting-1.jpg"
              alt="Tasting menu"
              className="w-full object-cover hover:scale-[1.03] transition-transform duration-[1.4s]"
              loading="lazy"
            />
          </div>
        </div>
        
        <div
          className={`md:col-span-4 hidden sm:block overflow-hidden transition-all duration-[1.2s] delay-200 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            imgRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
          }`}
        >
          <div className="overflow-hidden md:mt-12">
            <img
              src="/images/tasting-2.jpg"
              alt="Tasting menu dish"
              className="w-full object-cover hover:scale-[1.03] transition-transform duration-[1.4s]"
              loading="lazy"
            />
          </div>
        </div>

        {/* Text */}
        <div className="md:col-span-1" />
        <div
          ref={textRef.ref}
          className={`md:col-span-3 sm:col-span-2 transition-all duration-1000 delay-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            textRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <p className="text-gold font-cursive text-lg mb-4 opacity-80">Our food philosophy</p>
          <div className={`w-10 h-[1px] bg-gold/30 mb-8 transition-transform duration-1000 delay-500 origin-left ${
            textRef.isVisible ? "scale-x-100" : "scale-x-0"
          }`} />
          <h2 className="text-xl sm:text-2xl md:text-3xl uppercase tracking-widest-xl font-extralight text-foreground mb-8 leading-[1.3]">
            Tasting Menus
          </h2>
          <p className="text-foreground/45 font-light leading-[2] mb-8 text-sm">
            What we are really proud of is our tasting menu.
            Our life and work philosophy is a creative journey through tastes, smells, colors.
            Creative, full of lively flavors and beautiful colors.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-3 text-gold text-xs tracking-widest-xl uppercase font-light"
          >
            <span className="border-b border-gold/30 pb-1 group-hover:border-gold transition-colors duration-500">
              Read more
            </span>
            <svg width="16" height="8" viewBox="0 0 16 8" fill="none" stroke="currentColor" strokeWidth="1" className="group-hover:translate-x-1 transition-transform duration-500">
              <line x1="0" y1="4" x2="14" y2="4" />
              <polyline points="10,0 14,4 10,8" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TastingSection;
