import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const MenusSection = () => {
  const headerRef = useScrollReveal(0.15);
  const imageRef = useScrollReveal(0.1);
  const menuGridRef = useScrollReveal(0.1);

  return (
    <section id="menus" className="bg-background">
      {/* Our Menus — editorial split */}
      <div className="py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-6 items-center">
          <div
            ref={imageRef.ref}
            className={`md:col-span-6 overflow-hidden transition-all duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] ${
              imageRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}
          >
            <div className="overflow-hidden">
              <img
                src="/images/menus-img.jpg"
                alt="Zora Bila food"
                className="w-full object-cover hover:scale-[1.03] transition-transform duration-[1.4s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                loading="lazy"
              />
            </div>
          </div>
          
          <div className="md:col-span-1" />
          
          <div
            ref={headerRef.ref}
            className={`md:col-span-5 transition-all duration-1000 delay-200 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              headerRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <p className="text-gold font-cursive text-lg mb-4 opacity-80">Recommendations</p>
            <div className={`w-12 h-[1px] bg-gold/30 mb-8 transition-transform duration-1000 delay-400 origin-left ${
              headerRef.isVisible ? "scale-x-100" : "scale-x-0"
            }`} />
            <h2 className="text-2xl sm:text-3xl md:text-4xl uppercase tracking-widest-xl font-extralight text-foreground mb-8 leading-[1.3]">
              Our Menus
            </h2>
            <p className="text-foreground/45 font-light leading-[2] mb-10 text-sm max-w-md">
              Signature food consists of rich menus that change and supplement seasonally. 
              The dishes are prepared from high-quality seasonal ingredients in cooperation with proven local food producers.
            </p>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-3 text-gold text-xs tracking-widest-xl uppercase font-light"
            >
              <span className="border-b border-gold/30 pb-1 group-hover:border-gold transition-colors duration-500">
                View All
              </span>
              <svg width="16" height="8" viewBox="0 0 16 8" fill="none" stroke="currentColor" strokeWidth="1" className="group-hover:translate-x-1 transition-transform duration-500">
                <line x1="0" y1="4" x2="14" y2="4" />
                <polyline points="10,0 14,4 10,8" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* From Our Menu — tasting menus */}
      <div className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-secondary/50 to-secondary/30" />
        
        <div className="relative">
          <div
            ref={menuGridRef.ref}
            className={`text-center mb-14 sm:mb-20 px-6 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              menuGridRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <p className="text-gold font-cursive text-lg mb-4 opacity-80">Special selection</p>
            <div className={`w-16 h-[1px] bg-gold/30 mx-auto mb-8 transition-transform duration-1000 delay-200 origin-center ${
              menuGridRef.isVisible ? "scale-x-100" : "scale-x-0"
            }`} />
            <h2 className="text-2xl sm:text-3xl md:text-5xl uppercase tracking-widest-xl font-extralight text-foreground">
              From Our Menu
            </h2>
          </div>

          <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 sm:gap-8 items-start">
            {/* 5 Courses */}
            <div className={`text-center transition-all duration-[1.2s] delay-100 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              menuGridRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}>
              <div className="overflow-hidden mb-8">
                <img
                  src="/images/5-courses.png"
                  alt="5 Courses Menu"
                  className="w-full max-w-[220px] mx-auto hover:scale-[1.03] transition-transform duration-[1.4s]"
                  loading="lazy"
                />
              </div>
              <p className="text-gold font-cursive text-sm mb-3 opacity-70">per person</p>
              <div className="flex items-center justify-center gap-6 mb-5">
                <div className="w-10 h-[1px] bg-gold/20" />
                <span className="text-3xl font-extralight text-foreground tracking-wider">95 €</span>
                <div className="w-10 h-[1px] bg-gold/20" />
              </div>
              <div className="text-foreground/35 text-[11px] font-light leading-relaxed space-y-1.5 uppercase tracking-widest-xl">
                <p>Stone <span className="text-foreground/20">·</span> fish</p>
                <p>Karst <span className="text-foreground/20">·</span> meat</p>
                <p>Olive <span className="text-foreground/20">·</span> vegetarian</p>
              </div>
            </div>

            {/* Center Image */}
            <div className={`hidden sm:block overflow-hidden transition-all duration-[1.2s] delay-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              menuGridRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}>
              <img
                src="/images/menu-center.jpg"
                alt="Zora Bila dish"
                className="w-full object-cover hover:scale-[1.03] transition-transform duration-[1.4s]"
                loading="lazy"
              />
            </div>

            {/* 8 Courses */}
            <div className={`text-center transition-all duration-[1.2s] delay-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              menuGridRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}>
              <div className="overflow-hidden mb-8">
                <img
                  src="/images/5-courses.png"
                  alt="8 Courses Menu"
                  className="w-full max-w-[220px] mx-auto opacity-80 hover:scale-[1.03] transition-transform duration-[1.4s]"
                  loading="lazy"
                />
              </div>
              <p className="text-gold font-cursive text-sm mb-3 opacity-70">per person</p>
              <div className="flex items-center justify-center gap-6 mb-5">
                <div className="w-10 h-[1px] bg-gold/20" />
                <span className="text-3xl font-extralight text-foreground tracking-wider">135 €</span>
                <div className="w-10 h-[1px] bg-gold/20" />
              </div>
              <p className="text-foreground/35 text-[11px] font-light uppercase tracking-widest-xl">8 Courses</p>
            </div>
          </div>

          <div className="text-center mt-14 sm:mt-20">
            <Link
              to="/menu"
              className="group inline-block border border-gold/30 text-gold uppercase tracking-widest-xl text-[11px] px-12 py-5 hover:border-gold/60 transition-all duration-700 font-light btn-glow"
            >
              <span className="relative z-10">View All</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenusSection;
