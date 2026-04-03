import { Link } from "react-router-dom";
import { useWorkingHours } from "@/hooks/useWorkingHours";

const Footer = () => {
  const { data: workingHours } = useWorkingHours();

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

        {/* Address & Working Hours */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 mb-8">
          <div>
            <p className="text-foreground/60 font-light text-sm mb-1">
              Zora Bila, Šetalište Petra Preradovića 2
            </p>
            <p className="text-foreground/60 font-light text-sm">
              21000 Split, Croatia
            </p>
          </div>
          {workingHours && workingHours.length > 0 && (
            <div className="text-foreground/60 font-light text-sm">
              {workingHours.map((entry, i) => (
                <p key={i}>
                  <span className="uppercase tracking-wider">{entry.days}</span>
                  {" · "}
                  {entry.hours}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 mb-8">
          <a
            href="https://www.facebook.com/ZoraBilabySandraiDane"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-foreground/40 hover:text-gold transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/zorabilabysandraidane"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-foreground/40 hover:text-gold transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>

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
