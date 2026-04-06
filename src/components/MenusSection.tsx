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

    </section>
  );
};

export default MenusSection;
