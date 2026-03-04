const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border/30">
      <nav className="flex items-center justify-center h-[70px] px-8">
        <ul className="flex items-center gap-10 uppercase tracking-widest-xl text-xs font-light text-foreground/80">
          <li><a href="#hero" className="hover:text-gold transition-colors border-b border-gold pb-1">Home</a></li>
          <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
          <li><a href="#menus" className="hover:text-gold transition-colors">Our Menu</a></li>
          <li><a href="#reservations" className="hover:text-gold transition-colors">Reservations</a></li>
          <li><a href="#contact" className="hover:text-gold transition-colors">Contact Us</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
