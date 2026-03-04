import DecorSvg from "./DecorSvg";

const TastingSection = () => {
  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center">
        <img
          src="/images/tasting-1.jpg"
          alt="Tasting menu"
          className="w-full object-cover"
          loading="lazy"
        />
        <img
          src="/images/tasting-2.jpg"
          alt="Tasting menu dish"
          className="w-full object-cover hidden sm:block"
          loading="lazy"
        />
        <div className="text-center px-2 sm:col-span-2 md:col-span-1">
          <p className="text-gold font-cursive text-base sm:text-lg mb-2">Our food philosophy</p>
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
            <DecorSvg className="w-8 sm:w-auto" />
            <h2 className="text-lg sm:text-xl md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
              Tasting Menus
            </h2>
            <DecorSvg className="w-8 sm:w-auto" />
          </div>
          <p className="text-foreground/60 font-light leading-relaxed mb-6 sm:mb-8 text-xs sm:text-sm">
            What we are really proud of is our tasting menu.
            Our life and work philosophy is a creative journey through tastes, smells, colors.
            Our tasting menu is exactly like that.
            Creative, full of lively flavors and beautiful colors.
            The passion for gastronomy along with our mutual love is what drives and decorates Zora Bila, and what makes the difference.
          </p>
          <a href="#" className="text-gold text-xs sm:text-sm tracking-wider border-b border-gold/30 pb-1 hover:border-gold transition-colors font-light">
            Read more
          </a>
        </div>
      </div>
    </section>
  );
};

export default TastingSection;
