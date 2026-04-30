import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/menu", label: "Our Menu" },
  { to: "/reservations", label: "Reservations" },
  { to: "/contact", label: "Contact Us" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="flex items-center justify-between md:justify-center h-[60px] md:h-[72px] px-6 md:px-8">
        {/* Mobile logo */}
        <Link to="/" className="md:hidden flex items-center">
          <img src="/images/zora-bila-mobile-logo.svg" alt="Zora Bila" className="h-8" />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10 lg:gap-12 uppercase tracking-widest-xl text-[11px] font-light text-foreground/60">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`relative py-1 hover:text-foreground transition-colors duration-500 ${
                  location.pathname === l.to ? "text-gold" : ""
                }`}
              >
                {l.label}
                {location.pathname === l.to && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-gold/50"
                    transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground/50 hover:text-gold transition-colors duration-500"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border/10"
          >
            <ul className="flex flex-col items-center py-8 gap-6 uppercase tracking-widest-xl text-[11px] font-light text-foreground/60">
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <Link
                    to={l.to}
                    className={`hover:text-gold transition-colors duration-500 ${
                      location.pathname === l.to ? "text-gold" : ""
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
