import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const ReservationsPage = () => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState("");
  const [partySize, setPartySize] = useState("2");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const checkBlocked = async (d: string) => {
    const { data } = await supabase
      .from("schedule_exceptions")
      .select("id,start_time,end_time")
      .eq("exception_date", d);
    return (data || []).some((e) => !e.start_time && !e.end_time);
  };

  const handleNextFromStep1 = async () => {
    if (!date) {
      toast.error("Please select a date.");
      return;
    }
    if (await checkBlocked(date)) {
      toast.error("This date is unavailable. Please choose another.");
      return;
    }
    setStep(2);
  };

  const handleSubmit = async () => {
    if (!name || !email || !date || !selectedTime) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (await checkBlocked(date)) {
      toast.error("This date is unavailable. Please choose another.");
      setStep(1);
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("reservations").insert({
        name,
        email,
        phone: phone || null,
        guests: parseInt(partySize),
        date,
        time: selectedTime,
        status: "pending",
      });
      if (error) throw error;
      setSubmitted(true);

      // Send notifications (don't block on failure)
      try {
        // Push notification to admin
        supabase.functions.invoke("send-push-notification", {
          body: {
            title: "New Reservation",
            body: `${name} — ${partySize} guest(s) on ${date} at ${selectedTime}`,
            tag: `reservation-new`,
          },
        }).catch(() => {});

        // Email to restaurant
        await supabase.functions.invoke("send-email", {
          body: {
            to: "info@zorabila.com",
            subject: `New Reservation: ${name} - ${date} at ${selectedTime}`,
            body: `
              <h2>New Reservation</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || "N/A"}</p>
              <p><strong>Guests:</strong> ${partySize}</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Time:</strong> ${selectedTime}</p>
            `,
            replyTo: email,
          },
        });

        // Confirmation email to customer
        await supabase.functions.invoke("send-email", {
          body: {
            to: email,
            subject: "Your Reservation at Zora Bila",
            body: `
              <h2>Thank you for your reservation, ${name}!</h2>
              <p>We have received your booking request with the following details:</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Time:</strong> ${selectedTime}</p>
              <p><strong>Guests:</strong> ${partySize}</p>
              <p>We will confirm your reservation shortly. If you have any questions, please don't hesitate to contact us.</p>
              <br>
              <p>Best regards,<br>Zora Bila</p>
            `,
          },
        });
      } catch {
        // Don't block the reservation if email fails
      }
    } catch {
      toast.error("Failed to submit reservation. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      

      <div className="pt-[70px]" />
      <div className="flex items-center justify-between max-w-6xl mx-auto px-6 py-8 sm:py-12">
        <h1 className="text-xl sm:text-2xl uppercase tracking-widest-xl font-light text-foreground">
          Reservations
        </h1>
        <div className="text-foreground/50 text-xs sm:text-sm font-light">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span className="mx-2">»</span>
          <span>Reservations</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 text-center mb-8">
        <p className="text-foreground/70 font-light text-sm">
          For parties over 8 people, please contact us via the{" "}
          <Link to="/contact" className="text-gold hover:underline">contact page</Link>.
        </p>
      </div>

      <div className="max-w-xl mx-auto px-6 pb-16 sm:pb-24">
        {!submitted ? (
          <div className="border border-border/40 bg-card p-8 sm:p-10">
            {step === 1 && (
              <>
                <h2 className="text-lg sm:text-xl uppercase tracking-widest-xl font-light text-gold mb-8">
                  Date & Party Size
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-foreground/70 text-sm font-light mb-2">Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground/70 text-sm font-light mb-2">Party Size</label>
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    >
                      {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => date ? setStep(2) : toast.error("Please select a date.")}
                    className="text-gold text-sm uppercase tracking-widest-xl font-light hover:underline"
                  >
                    Next →
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-lg sm:text-xl uppercase tracking-widest-xl font-light text-gold mb-8">
                  Select Time
                </h2>
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {["13:00", "14:00", "15:00", "18:00", "19:00", "20:00", "21:00", "22:00"].map(
                    (time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`border text-sm font-light py-3 transition-colors ${
                          selectedTime === time
                            ? "border-gold text-gold bg-gold/10"
                            : "border-border/50 text-foreground/70 hover:border-gold hover:text-gold"
                        }`}
                      >
                        {time}
                      </button>
                    )
                  )}
                </div>
                <div className="flex justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="text-foreground/50 text-sm uppercase tracking-widest-xl font-light hover:text-gold transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => selectedTime ? setStep(3) : toast.error("Please select a time.")}
                    className="text-gold text-sm uppercase tracking-widest-xl font-light hover:underline"
                  >
                    Next →
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="text-lg sm:text-xl uppercase tracking-widest-xl font-light text-gold mb-8">
                  Your Details
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-foreground/70 text-sm font-light mb-2">Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground/70 text-sm font-light mb-2">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-foreground/70 text-sm font-light mb-2">Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="+385..."
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => setStep(2)}
                      className="text-foreground/50 text-sm uppercase tracking-widest-xl font-light hover:text-gold transition-colors"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="border border-gold text-gold uppercase tracking-widest-xl text-xs px-8 py-3 hover:bg-gold hover:text-primary-foreground transition-all font-light disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Confirm Booking"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="border border-border/40 bg-card p-10 text-center">
            <div className="text-gold text-4xl mb-4">✅</div>
            <h2 className="text-xl uppercase tracking-widest-xl font-light text-foreground mb-4">
              Booking Submitted!
            </h2>
            <p className="text-foreground/60 font-light text-sm">
              Thank you for your reservation. We will confirm your booking shortly.
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ReservationsPage;
