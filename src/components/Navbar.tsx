import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#menus", label: "Our Menu" },
  { href: "#reservations", label: "Reservations" },
  { href: "#contact", label: "Contact Us" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border/30">
      <nav className="flex items-center justify-between md:justify-center h-[60px] md:h-[70px] px-6 md:px-8">
        {/* Mobile logo */}
        <span className="md:hidden text-gold font-cursive text-lg">Zora Bila</span>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10 uppercase tracking-widest-xl text-xs font-light text-foreground/80">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-gold transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground/70 hover:text-gold transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border/20">
          <ul className="flex flex-col items-center py-6 gap-5 uppercase tracking-widest-xl text-xs font-light text-foreground/80">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="hover:text-gold transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
