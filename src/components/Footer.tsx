import { Link } from "react-router-dom";
import { useWorkingHours } from "@/hooks/useWorkingHours";
import Logo from "./Logo";

const Footer = () => {
  const { data: workingHours } = useWorkingHours();

  return (
    <footer className="bg-secondary/80 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Logo */}
        <div className="flex justify-center mb-14">
          <Logo variant="wide" imgClassName="h-24 sm:h-32 md:h-36 opacity-40 hover:opacity-70 transition-opacity duration-500" />
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 text-center mb-16">
          {/* Address */}
          <div>
            <p className="text-foreground/25 text-[10px] uppercase tracking-widest-xl mb-3">Address</p>
            <p className="text-foreground/50 font-light text-sm leading-relaxed">
              Šetalište Petra Preradovića 2
            </p>
            <p className="text-foreground/50 font-light text-sm">
              21000 Split, Croatia
            </p>
          </div>

          {/* Working Hours */}
          <div>
            <p className="text-foreground/25 text-[10px] uppercase tracking-widest-xl mb-3">Hours</p>
            {workingHours?.map((entry, i) => (
              <p key={i} className="text-foreground/50 font-light text-sm leading-relaxed">
                <span className="uppercase tracking-wider text-foreground/40">{entry.days}</span>
                {" · "}
                {entry.hours}
              </p>
            ))}
          </div>

          {/* Social */}
          <div>
            <p className="text-foreground/25 text-[10px] uppercase tracking-widest-xl mb-3">Follow</p>
            <div className="flex items-center justify-center gap-5">
              <a
                href="https://www.facebook.com/ZoraBilabySandraiDane"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-foreground/30 hover:text-gold transition-colors duration-500"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/zorabilabysandraidane"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-foreground/30 hover:text-gold transition-colors duration-500"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex flex-wrap items-center justify-center gap-8 sm:gap-10 mb-14">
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
              className="text-foreground/30 hover:text-gold transition-colors duration-500 uppercase tracking-widest-xl text-[10px] font-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-border/15 pt-8">
          <p className="text-foreground/20 text-[10px] font-light text-center tracking-wider">
            © {new Date().getFullYear()} Zora Bila by Sandra & Dane. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
