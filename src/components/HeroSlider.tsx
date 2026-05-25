import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
    bg: "/images/menu-hero.png",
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
    }, 1400);
  }, [current, transitioning]);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <section id="hero" className="relative h-[100svh] w-full overflow-hidden vignette film-grain">
      {/* Previous slide */}
      {previous !== null && (
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${slides[previous].bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            animation: "hero-zoom-out 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
          }}
        >
          <div className="absolute inset-0 bg-background/65" />
        </div>
      )}

      {/* Current slide */}
      <div
        key={current}
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: `url(${slide.bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          animation: "hero-fade-zoom-in 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards, hero-ken-burns 14s ease-in-out forwards",
        }}
      >
        <div className="absolute inset-0 bg-background/65" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col items-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
              className="font-cursive text-gold text-base sm:text-lg md:text-xl mb-5 sm:mb-7"
            >
              {slide.subtitle}
            </motion.p>

            {slide.showLogo && (
              <motion.span
                className="logo-shine logo-shine-hover inline-block"
                style={{ ["--logo-mask" as string]: "url(/images/zora-bila-logo.svg)" }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: [0.19, 1, 0.22, 1] }}
              >
                <img
                  src="/images/zora-bila-logo.svg"
                  alt="Zora Bila"
                  className="w-44 sm:w-60 md:w-72 block"
                />
              </motion.span>
            )}

            {slide.title && (
              <div className="overflow-hidden">
                {slide.title.map((line, i) => (
                  <motion.h2
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 + i * 0.12, ease: [0.19, 1, 0.22, 1] }}
                    className="text-gold text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] uppercase tracking-widest-xl font-extralight font-display leading-[1.1]"
                  >
                    {line}
                  </motion.h2>
                ))}
              </div>
            )}

            {slide.description && (
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.7, ease: [0.19, 1, 0.22, 1] }}
                className="mt-7 sm:mt-10 max-w-md sm:max-w-lg text-foreground/60 font-light text-sm sm:text-base leading-[1.8] px-4"
              >
                {slide.description}
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators — minimal line style */}
      <div className="absolute bottom-10 sm:bottom-14 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current}
            className="group relative h-[2px] transition-all duration-700"
            style={{ width: i === current ? 48 : 24 }}
          >
            <span className={`absolute inset-0 transition-colors duration-700 ${
              i === current ? "bg-gold" : "bg-foreground/20 group-hover:bg-foreground/40"
            }`} />
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-foreground/30 text-[10px] uppercase tracking-[0.3em] font-light">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-6 bg-gradient-to-b from-foreground/30 to-transparent"
        />
      </div>

      {/* Side navigation arrows — refined */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
        className="absolute left-6 sm:left-10 top-1/2 -translate-y-1/2 z-10 text-foreground/20 hover:text-foreground/60 transition-colors duration-500"
      >
        <svg width="20" height="36" viewBox="0 0 20 36" fill="none" stroke="currentColor" strokeWidth="1">
          <polyline points="18,2 2,18 18,34" />
        </svg>
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        aria-label="Next slide"
        className="absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 z-10 text-foreground/20 hover:text-foreground/60 transition-colors duration-500"
      >
        <svg width="20" height="36" viewBox="0 0 20 36" fill="none" stroke="currentColor" strokeWidth="1">
          <polyline points="2,2 18,18 2,34" />
        </svg>
      </button>
    </section>
  );
};

export default HeroSlider;
