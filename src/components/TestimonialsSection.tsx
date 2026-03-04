import { useState, useEffect } from "react";

const testimonials = [
  {
    title: "Simply perfect",
    text: "The view, the atmosphere, the lovely staff, and the food speaks for itself, a masterpiece of flavor and presentation. A gastronomical experience that should not be missed",
    author: "Ljiljana-66",
  },
  {
    title: "The best restaurant in Croatia",
    text: "Hands down, by far the best food in whole Croatia. From Zagreb to Dubrovnik, my husband and I went to many places, including top gastro choices in Croatia, but Zora Bila wowed us like no one else before. Romantic setting overlooking the Bacvice beach, lovely host who turned out to be the chef and owner as well.",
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      {/* Left: Testimonials */}
      <div className="bg-secondary py-14 sm:py-20 px-6 sm:px-8 md:px-16 flex flex-col justify-center min-h-[400px] sm:min-h-[500px]">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-gold text-4xl sm:text-5xl font-cursive mb-4 sm:mb-6">"</div>
          <h4 className="text-lg sm:text-xl md:text-2xl font-light text-foreground mb-4 sm:mb-6" key={`t-title-${current}`}>
            {t.title}
          </h4>
          <p className="text-foreground/60 font-light leading-relaxed mb-6 sm:mb-8 text-xs sm:text-sm" key={`t-text-${current}`}>
            {t.text}
          </p>
          <p className="text-gold text-xs sm:text-sm tracking-wider" key={`t-author-${current}`}>
            {t.author}
          </p>
          {/* Dots */}
          <div className="flex gap-3 justify-center mt-6 sm:mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === current ? "bg-gold" : "bg-foreground/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Right: Image */}
      <div
        className="min-h-[300px] sm:min-h-[400px] md:min-h-[500px] bg-cover bg-center"
        style={{ backgroundImage: "url(/images/testimonial-bg.jpg)" }}
      />
    </section>
  );
};

export default TestimonialsSection;
