import { useEffect, useRef } from "react";

interface ParallaxSectionProps {
  backgroundImage: string;
  height?: string;
  speed?: number;
  overlay?: boolean;
  overlayOpacity?: number;
  children?: React.ReactNode;
}

const ParallaxSection = ({
  backgroundImage,
  height = "500px",
  speed = 0.4,
  overlay = false,
  overlayOpacity = 0.25,
  children,
}: ParallaxSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Only update when section is in viewport
      if (rect.bottom < 0 || rect.top > windowHeight) return;
      
      const scrolled = window.scrollY;
      const sectionTop = sectionRef.current.offsetTop;
      const offset = (scrolled - sectionTop) * speed;
      
      sectionRef.current.style.backgroundPosition = `center ${offset}px`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial position
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        height,
      }}
    >
      {overlay && (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})` }}
        />
      )}
      {children && <div className="relative z-10">{children}</div>}
    </section>
  );
};

export default ParallaxSection;
