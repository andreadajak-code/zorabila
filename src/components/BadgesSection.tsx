const BadgesSection = () => {
  return (
    <section id="contact" className="bg-background py-16">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-12">
        <img
          src="/images/badge-sluurpy.png"
          alt="Sluurpy badge"
          className="w-24 h-24 object-contain"
          loading="lazy"
        />
        <div className="text-center">
          <a href="#" className="text-gold text-sm block mb-1">Zora Bila</a>
          <p className="text-foreground/60 text-xs">Recommended</p>
          <a href="#" className="text-foreground/40 text-xs">Restaurant Guru</a>
          <p className="text-foreground/40 text-xs">2023</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 mt-12 flex flex-col md:flex-row items-center justify-center gap-12">
        <img
          src="/images/hamag.png"
          alt="HAMAG"
          className="h-16 object-contain"
          loading="lazy"
        />
        <img
          src="/images/eu-transparent.png"
          alt="EU"
          className="h-16 object-contain"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default BadgesSection;
