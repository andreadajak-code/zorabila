import DecorSvg from "./DecorSvg";

const TastingSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <img
          src="/images/tasting-1.jpg"
          alt="Tasting menu"
          className="w-full object-cover"
          loading="lazy"
        />
        <img
          src="/images/tasting-2.jpg"
          alt="Tasting menu dish"
          className="w-full object-cover"
          loading="lazy"
        />
        <div className="text-center">
          <p className="text-gold font-cursive text-lg mb-2">Our food philosophy</p>
          <div className="flex items-center justify-center gap-4 mb-6">
            <DecorSvg />
            <h2 className="text-xl md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
              Tasting Menus
            </h2>
            <DecorSvg />
          </div>
          <p className="text-foreground/60 font-light leading-relaxed mb-8 text-sm">
            What we are really proud of is our tasting menu.
            Our life and work philosophy is a creative journey through tastes, smells, colors.
            Our tasting menu is exactly like that.
            Creative, full of lively flavors and beautiful colors.
            The passion for gastronomy along with our mutual love is what drives and decorates Zora Bila, and what makes the difference.
          </p>
          <a href="#" className="text-gold text-sm tracking-wider border-b border-gold/30 pb-1 hover:border-gold transition-colors font-light">
            Read more
          </a>
        </div>
      </div>
    </section>
  );
};

export default TastingSection;
