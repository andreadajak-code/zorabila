import { useScrollReveal } from "@/hooks/useScrollReveal";

const BadgesSection = () => {
  const ref = useScrollReveal(0.2);

  return (
    <section
      ref={ref.ref}
      id="contact"
      className={`bg-background py-16 sm:py-24 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
        ref.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        {/* Badges row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16">
          <div className="flex items-center gap-6">
            <img
              src="/images/badge-sluurpy.png"
              alt="Sluurpy badge"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain opacity-70"
              loading="lazy"
            />
            <div>
              <p className="text-gold/70 text-sm tracking-wider">Zora Bila</p>
              <p className="text-foreground/30 text-xs font-light">Recommended</p>
              <p className="text-foreground/25 text-xs font-light">Restaurant Guru · 2023</p>
            </div>
          </div>
        </div>

        {/* EU / HAMAG — subtle */}
        <div className="mt-12 sm:mt-16 flex items-center justify-center gap-10 opacity-40">
          <img
            src="/images/hamag.png"
            alt="HAMAG-BICRO Agency logo"
            className="h-10 sm:h-12 object-contain"
            loading="lazy"
          />
          <img
            src="/images/eu-transparent.png"
            alt="European Union co-financing logo"
            className="h-10 sm:h-12 object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default BadgesSection;
