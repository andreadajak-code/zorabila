import { useState, useEffect, useCallback } from "react";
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
  const [previous, setPrevious] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback((next: number) => {
    if (transitioning) return;
    setPrevious(current);
    setCurrent(next);
    setTransitioning(true);
    setTimeout(() => {
      setPrevious(null);
      setTransitioning(false);
    }, 1200);
  }, [current, transitioning]);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <section id="hero" className="relative h-[100svh] w-full overflow-hidden">
      {/* Previous slide (zooming out) */}
      {previous !== null && (
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${slides[previous].bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            animation: "hero-zoom-out 1.2s ease-in-out forwards",
          }}
        >
          <div className="absolute inset-0 bg-background/60" />
        </div>
      )}

      {/* Current slide (fading in with slow zoom) */}
      <div
        key={current}
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: `url(${slide.bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          animation: "hero-fade-zoom-in 1.2s ease-in-out forwards, hero-ken-burns 12s ease-in-out forwards",
        }}
      >
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6">
        <p
          className="font-cursive text-gold text-base sm:text-lg md:text-xl mb-4 sm:mb-6"
          key={`sub-${current}`}
          style={{ animation: "hero-content-in 0.8s ease-out 0.4s both" }}
        >
          {slide.subtitle}
        </p>

        {slide.showLogo && (
          <img
            src="/images/watermark-white.png"
            alt="Zora Bila"
            className="w-44 sm:w-60 md:w-72"
            style={{ animation: "hero-content-in 0.8s ease-out 0.5s both" }}
          />
        )}

        {slide.title && (
          <div key={`title-${current}`} style={{ animation: "hero-content-in 0.8s ease-out 0.5s both" }}>
            {slide.title.map((line, i) => (
              <h2
                key={i}
                className="text-gold text-3xl sm:text-5xl md:text-7xl lg:text-8xl uppercase tracking-widest-xl font-light font-display"
              >
                {line}
              </h2>
            ))}
          </div>
        )}

        {slide.description && (
          <p
            className="mt-6 sm:mt-8 max-w-md sm:max-w-xl text-foreground/80 font-light text-sm sm:text-base md:text-lg leading-relaxed px-4"
            key={`desc-${current}`}
            style={{ animation: "hero-content-in 0.8s ease-out 0.6s both" }}
          >
            {slide.description}
          </p>
        )}
      </div>

      {/* Arrows */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 text-foreground/50 hover:text-foreground transition-colors"
      >
        <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 text-foreground/50 hover:text-foreground transition-colors"
      >
        <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-6">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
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
