import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    title: "Simply perfect",
    text: "The view, the atmosphere, the lovely staff, and the food speaks for itself, a masterpiece of flavor and presentation. A gastronomical experience that should not be missed",
    author: "Ljiljana-66",
  },
  {
    title: "The best restaurant in Croatia",
    text: "Hands down, by far the best food in whole Croatia. From Zagreb to Dubrovnik, my husband and I went to many places, including top gastro choices in Croatia, but Zora Bila wowed us like no one else before.",
    author: "andrianaandluke",
  },
  {
    title: "Best dining experience in Split",
    text: "We spent a wonderful evening at Zora Bila. Fish-based tasting menu was amazing and every dish was so well thought and well executed that we were stunned. The waitress was great and we felt really comfortable.",
    author: "blagi_i",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const sectionRef = useScrollReveal(0.1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section
      ref={sectionRef.ref}
      className={`grid grid-cols-1 md:grid-cols-2 transition-opacity duration-1000 ${
        sectionRef.isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Left: Testimonials */}
      <div className="bg-secondary py-20 sm:py-28 px-8 sm:px-12 md:px-20 flex flex-col justify-center min-h-[450px] sm:min-h-[550px]">
        <div className="max-w-lg mx-auto">
          {/* Decorative quote */}
          <div className="text-gold/30 text-6xl sm:text-7xl font-cursive mb-6 leading-none">"</div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extralight text-foreground mb-6 tracking-wide">
                {t.title}
              </h3>
              <p className="text-foreground/45 font-light leading-[2] mb-8 text-sm">
                {t.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-8 h-[1px] bg-gold/40" />
                <p className="text-gold/70 text-xs tracking-widest-xl uppercase">
                  {t.author}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex gap-3 mt-10 sm:mt-14">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === current}
                className={`h-[2px] transition-all duration-700 ${
                  i === current ? "w-10 bg-gold" : "w-5 bg-foreground/15 hover:bg-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right: Image */}
      <div
        className="min-h-[350px] sm:min-h-[450px] md:min-h-[550px] bg-cover bg-center"
        style={{ backgroundImage: "url(/images/testimonial-bg.jpg)" }}
      />
    </section>
  );
};

export default TestimonialsSection;
