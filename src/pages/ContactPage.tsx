import { useState } from "react";
import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";
import DecorSvg from "@/components/DecorSvg";
import Footer from "@/components/Footer";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ThemeToggle />

      <div className="pt-[70px]" />

      {/* Map Placeholder */}
      <div className="w-full h-[300px] sm:h-[400px] bg-secondary flex items-center justify-center">
        <div className="text-center">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2893.8!2d16.4496584!3d43.5014097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133560a8fe9b666f%3A0xbfcccf3481b7d9ac!2sZora%20Bila!5e0!3m2!1sen!2sus!4f13.1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Zora Bila location"
            className="w-full h-[300px] sm:h-[400px]"
          />
        </div>
      </div>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <div className="mb-10">
              <p className="text-gold font-cursive text-lg mb-2">Write to us</p>
              <div className="flex items-center gap-4">
                <DecorSvg />
                <h2 className="text-2xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
                  Contact Us
                </h2>
                <DecorSvg />
              </div>
            </div>

            <div className="space-y-6">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full bg-transparent border-b border-border/50 text-foreground px-0 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors placeholder:text-foreground/30"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail"
                className="w-full bg-transparent border-b border-border/50 text-foreground px-0 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors placeholder:text-foreground/30"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
                rows={5}
                className="w-full bg-transparent border-b border-border/50 text-foreground px-0 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors placeholder:text-foreground/30 resize-none"
              />
              <button className="border border-gold text-gold uppercase tracking-widest-xl text-xs px-10 py-4 hover:bg-gold hover:text-primary-foreground transition-all font-light">
                Send
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-12">
            <div>
              <h3 className="text-lg sm:text-xl uppercase tracking-widest-xl font-light text-foreground mb-6">
                Zora Bila
              </h3>
              <p className="text-foreground/60 font-light text-sm leading-relaxed">
                Šetalište Petra Preradovića 2
              </p>
              <p className="text-foreground/60 font-light text-sm leading-relaxed">
                Split, Croatia
              </p>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl uppercase tracking-widest-xl font-light text-foreground mb-6">
                Working Hours:
              </h3>
              <div className="text-foreground/60 font-light text-sm leading-relaxed space-y-2">
                <p className="uppercase tracking-wider">Tue – Sat</p>
                <p>13:00 – 24:00</p>
                <p className="uppercase tracking-wider mt-4">Sun</p>
                <p>13:00 – 17:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
