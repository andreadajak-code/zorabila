import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-secondary py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Logo */}
        <div className="mb-8">
          <img
            src="/images/watermark-white.png"
            alt="Zora Bila"
            className="h-16 sm:h-20 mx-auto opacity-60"
          />
        </div>

        {/* Address */}
        <p className="text-foreground/60 font-light text-sm mb-1">
          Zora Bila, Šetalište Petra Preradovića 2
        </p>
        <p className="text-foreground/60 font-light text-sm mb-8">
          21000 Split, Croatia
        </p>

        {/* Nav Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mb-8">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About Us" },
            { to: "/menu", label: "Our Menu" },
            { to: "/reservations", label: "Reservations" },
            { to: "/contact", label: "Contact Us" },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-foreground/50 hover:text-gold transition-colors uppercase tracking-widest-xl text-xs font-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-border/30 pt-8">
          <p className="text-foreground/30 text-xs font-light">
            © {new Date().getFullYear()} Zora Bila by Sandra & Dane. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
