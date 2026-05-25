import { useState } from "react";
import Navbar from "@/components/Navbar";
import DecorSvg from "@/components/DecorSvg";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useWorkingHours } from "@/hooks/useWorkingHours";

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Zora Bila",
  url: "https://zorabila.com/contact",
  telephone: "+385 21 000 000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Šetalište Petra Preradovića 2",
    addressLocality: "Split",
    addressCountry: "HR",
  },
  openingHours: ["Tu-Su 13:00-23:00"],
};

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const { data: workingHours } = useWorkingHours();

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSending(true);
    try {
      const { error } = await supabase.functions.invoke("send-email", {
        body: {
          to: "info@zorabila.com",
          subject: `Contact Form: ${name}`,
          body: `
            <h2>New Contact Form Message</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, "<br>")}</p>
          `,
          replyTo: email,
        },
      });
      if (error) throw error;
      toast.success("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Contact Zora Bila — Split, Croatia"
        description="Visit Zora Bila in Split. Address, working hours, phone and contact form to reach our team for reservations or enquiries."
        path="/contact"
        jsonLd={contactJsonLd}
      />
      <Navbar />
      <h1 className="sr-only">Contact Zora Bila</h1>

      <div className="pt-[70px]" />

      {/* Map */}
      <div className="w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2893.8!2d16.4496584!3d43.5014097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133560a8fe9b666f%3A0xbfcccf3481b7d9ac!2sZora%20Bila!5e0!3m2!1sen!2sus!4f13.1"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Zora Bila location"
          className="w-full h-[350px] sm:h-[450px]"
        />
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
              <button
                onClick={handleSubmit}
                disabled={sending}
                className="border border-gold text-gold uppercase tracking-widest-xl text-xs px-10 py-4 hover:bg-gold hover:text-primary-foreground transition-all font-light disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send"}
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
                {workingHours?.map((entry, i) => (
                  <div key={i}>
                    <p className="uppercase tracking-wider">{entry.days}</p>
                    <p>{entry.hours}</p>
                    {i < workingHours.length - 1 && <div className="mt-4" />}
                  </div>
                ))}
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
