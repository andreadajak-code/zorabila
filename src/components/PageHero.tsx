import { useEffect, useRef } from "react";
import DecorSvg from "./DecorSvg";

interface PageHeroProps {
  title: string;
  backgroundImage: string;
}

const PageHero = ({ title, backgroundImage }: PageHeroProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrolled = window.scrollY;
      const sectionTop = sectionRef.current.offsetTop;
      const offset = (scrolled - sectionTop) * 0.4;
      sectionRef.current.style.backgroundPosition = `center ${offset}px`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        height: "530px",
        backgroundColor: "rgb(12, 19, 21)",
      }}
    >
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-4">
          <DecorSvg />
          <h1 className="text-3xl sm:text-4xl md:text-5xl uppercase tracking-widest-xl font-light text-white">
            {title}
          </h1>
          <DecorSvg />
        </div>
      </div>
    </section>
  );
};

export default PageHero;
