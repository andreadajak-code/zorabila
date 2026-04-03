import { useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/ZoraBilabySandraiDane",
    label: "Facebook",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    href: "https://www.instagram.com/zorabilabysandraidane",
    label: "Instagram",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
];

const VideoSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useScrollReveal(0.2);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const scrolled = window.scrollY;
      const sectionTop = sectionRef.current.offsetTop;
      const offset = (scrolled - sectionTop) * 0.3;
      sectionRef.current.style.backgroundPosition = `center ${offset}px`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-cover bg-center flex flex-col items-center justify-center film-grain"
      style={{
        backgroundImage: "url(/images/video-bg.png)",
        height: "500px",
      }}
    >
      <div className="absolute inset-0 bg-black/45" />
      <div
        ref={contentRef.ref}
        className={`relative z-10 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          contentRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-8">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="w-14 h-14 rounded-full border-2 border-gold/40 flex items-center justify-center text-gold/70 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-500"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
