import { useScrollReveal } from "@/hooks/useScrollReveal";
import DecorSvg from "@/components/DecorSvg";

const tastingMenus = [
  {
    image: "/images/5-courses.png",
    price: "95 €",
    descCro: "Fantastičan meni u 5 slijedova po izboru Chefa.",
    descEng: "A fantastic 5-course menu selected by our Chef.",
  },
  {
    image: "/images/experience-menu.png",
    price: "145 €",
    descCro: "Sezonski degustacijski meni u 9 slijedova. Ljetno gastro iskustvo koje se kuša – i proživljava.",
    descEng: "Seasonal 9-Course Tasting Menu. A summer gastronomic experience to be tasted – and felt.",
  },
];

const TastingSection = () => {
  const sectionRef = useScrollReveal(0.1);

  return (
    <section
      ref={sectionRef.ref}
      className={`bg-secondary/30 py-16 sm:py-20 transition-all duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] ${
        sectionRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-gold font-cursive text-lg mb-2">tasting menus</p>
          <div className="flex items-center justify-center gap-4">
            <DecorSvg />
            <h2 className="text-xl md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
              Degustacijski Meni // Tasting Menu
            </h2>
            <DecorSvg />
          </div>
        </div>

        <div className="text-center text-foreground/60 font-light text-sm leading-relaxed max-w-2xl mx-auto mb-12">
          <p>We recommend you to try the tasting menu because enjoying food, tastes and colours is our life philosophy and our signature.</p>
          <p className="mt-2">*Tasting menu is prepared only for the whole table, and it cannot be combined with our à la carte offer. Enjoy!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* 5 Courses Menu */}
          <div className="text-center">
            <img
              src={tastingMenus[0].image}
              alt="Tasting menu 1"
              className="w-48 sm:w-56 h-48 sm:h-56 object-contain mx-auto mb-6"
              loading="lazy"
            />
            <p className="text-foreground/50 text-xs uppercase tracking-widest-xl mb-2">per person</p>
            <p className="text-gold text-3xl sm:text-4xl font-light mb-4">{tastingMenus[0].price}</p>
            <p className="text-foreground/60 font-light text-sm leading-relaxed">{tastingMenus[0].descCro}</p>
            <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">{tastingMenus[0].descEng}</p>
          </div>

          {/* Dish image in the middle */}
          <div className="flex items-center justify-center h-full">
            <img
              src="/images/menu-dish.jpg"
              alt="Featured dish"
              className="w-full rounded-lg object-cover"
              loading="lazy"
            />
          </div>

          {/* Experience Menu */}
          <div className="text-center">
            <img
              src={tastingMenus[1].image}
              alt="Tasting menu 2"
              className="w-48 sm:w-56 h-48 sm:h-56 object-contain mx-auto mb-6"
              loading="lazy"
            />
            <p className="text-foreground/50 text-xs uppercase tracking-widest-xl mb-2">per person</p>
            <p className="text-gold text-3xl sm:text-4xl font-light mb-4">{tastingMenus[1].price}</p>
            <p className="text-foreground/60 font-light text-sm leading-relaxed">{tastingMenus[1].descCro}</p>
            <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">{tastingMenus[1].descEng}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TastingSection;
