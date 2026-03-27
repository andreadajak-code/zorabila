import { useEffect, useRef } from "react";

const VideoSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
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
      className="relative bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: "url(/images/video-bg.png)",
        height: "500px",
      }}
    >
      <div className="absolute inset-0 bg-black/20" />
      <a
        href="#"
        className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-gold/50 flex items-center justify-center text-gold hover:border-gold hover:bg-gold/10 transition-all"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="sm:w-6 sm:h-6">
          <polygon points="8,4 20,12 8,20" />
        </svg>
      </a>
    </section>
  );
};

export default VideoSection;
