import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    bg: "/images/hero-slide-1.png",
    subtitle: "welcome to our delicious corner",
    showLogo: true,
  },
  {
    bg: "/images/hero-slide-2.jpg",
    subtitle: "take a sip of our innovative drinks",
    title: ["Explore"],
    description: "From the delicious food to our wonderful wine selection, Zora Bila offers the full Dalmatian experience.",
  },
  {
    bg: "/images/hero-slide-1.png",
    subtitle: "the most delicious flavor combos",
    title: ["Modern", "Meets", "Tradition"],
    description: "Experimentation in the kitchen and focus on tradition are among our main driving forces in cooking.",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${slide.bg})` }}
      >
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <p className="font-cursive text-gold text-lg md:text-xl mb-6 animate-fade-in" key={`sub-${current}`}>
          {slide.subtitle}
        </p>

        {slide.showLogo && (
          <img
            src="/images/watermark-white.png"
            alt="Zora Bila"
            className="w-60 md:w-72 animate-fade-in-slow"
          />
        )}

        {slide.title && (
          <div className="animate-fade-in" key={`title-${current}`}>
            {slide.title.map((line, i) => (
              <h2
                key={i}
                className="text-gold text-5xl md:text-7xl lg:text-8xl uppercase tracking-widest-xl font-light"
                style={{ fontFamily: "'Josefin Sans', sans-serif", letterSpacing: "0.15em" }}
              >
                {line}
              </h2>
            ))}
          </div>
        )}

        {slide.description && (
          <p className="mt-8 max-w-xl text-foreground/80 font-light text-base md:text-lg leading-relaxed animate-fade-in" key={`desc-${current}`}>
            {slide.description}
          </p>
        )}
      </div>

      {/* Arrows */}
      <button
        onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-foreground/50 hover:text-foreground transition-colors"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-foreground/50 hover:text-foreground transition-colors"
      >
        <ChevronRight size={32} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-6">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`text-sm font-light transition-colors ${
              i === current ? "text-gold" : "text-foreground/40 hover:text-foreground/60"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
