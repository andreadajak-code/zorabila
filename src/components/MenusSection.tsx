import DecorSvg from "./DecorSvg";

const MenusSection = () => {
  return (
    <section id="menus" className="bg-background">
      {/* Our Menus */}
      <div className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <img
            src="/images/menus-img.jpg"
            alt="Zora Bila food"
            className="w-full object-cover"
            loading="lazy"
          />
          <div className="text-center px-2">
            <p className="text-gold font-cursive text-base sm:text-lg mb-2">Recommendations</p>
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
              <DecorSvg className="w-8 sm:w-auto" />
              <h2 className="text-xl sm:text-2xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
                Our Menus
              </h2>
              <DecorSvg className="w-8 sm:w-auto" />
            </div>
            <p className="text-foreground/60 font-light leading-relaxed mb-8 text-xs sm:text-sm max-w-md mx-auto">
              Signature food consists of rich menus that change and supplement seasonally. 
              The menu consists of a la carte menu, tasting menu and a small supplement for a lighter lunch. 
              The dishes are prepared from high-quality seasonal ingredients in cooperation with proven local food producers.
            </p>
            <a
              href="#"
              className="inline-block border border-gold text-gold uppercase tracking-widest-xl text-xs px-8 sm:px-10 py-3 sm:py-4 hover:bg-gold hover:text-primary-foreground transition-all font-light"
            >
              View All
            </a>
          </div>
        </div>
      </div>

      {/* From Our Menu */}
      <div className="bg-secondary/30 py-14 sm:py-20">
        <div className="text-center mb-10 sm:mb-12 px-4">
          <p className="text-gold font-cursive text-base sm:text-lg mb-2">Special selection</p>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <DecorSvg className="w-8 sm:w-auto" />
            <h2 className="text-xl sm:text-2xl md:text-4xl uppercase tracking-widest-xl font-light text-foreground">
              From Our Menu
            </h2>
            <DecorSvg className="w-8 sm:w-auto" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-start">
          {/* 5 Courses */}
          <div className="text-center">
            <img
              src="/images/5-courses.png"
              alt="5 Courses Menu"
              className="w-full max-w-[250px] sm:max-w-sm mx-auto mb-6 sm:mb-8"
              loading="lazy"
            />
            <p className="text-gold font-cursive text-sm mb-2">per person</p>
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
              <DecorSvg className="w-8 sm:w-auto" />
              <span className="text-xl sm:text-2xl font-light text-foreground">95 €</span>
              <DecorSvg className="w-8 sm:w-auto" />
            </div>
            <div className="text-foreground/50 text-xs font-light leading-relaxed space-y-1">
              <p>STONE (fish)</p>
              <p>KARST (meat)</p>
              <p>OLIVE (vegetarian)</p>
            </div>
          </div>

          {/* Center Image */}
          <div className="hidden sm:block">
            <img
              src="/images/menu-center.jpg"
              alt="Zora Bila dish"
              className="w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* 8 Courses */}
          <div className="hidden md:block text-center">
            <img
              src="/images/5-courses.png"
              alt="8 Courses Menu"
              className="w-full max-w-sm mx-auto mb-8 opacity-80"
              loading="lazy"
            />
            <p className="text-gold font-cursive text-sm mb-2">per person</p>
            <div className="flex items-center justify-center gap-4 mb-4">
              <DecorSvg />
              <span className="text-2xl font-light text-foreground">135 €</span>
              <DecorSvg />
            </div>
            <p className="text-foreground/50 text-xs font-light">8 COURSES</p>
          </div>
        </div>

        <div className="text-center mt-10 sm:mt-12">
          <a
            href="#"
            className="inline-block border border-gold text-gold uppercase tracking-widest-xl text-xs px-8 sm:px-10 py-3 sm:py-4 hover:bg-gold hover:text-primary-foreground transition-all font-light"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenusSection;
