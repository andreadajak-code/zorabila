const VideoSection = () => {
  return (
    <section
      className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] bg-cover bg-center md:bg-fixed flex items-center justify-center"
      style={{ backgroundImage: "url(/images/video-bg.png)" }}
    >
      <div className="absolute inset-0 bg-background/40" />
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
