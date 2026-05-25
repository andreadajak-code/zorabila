import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type ScheduleRule = { id: string; days: string[]; start_time: string; end_time: string };
type ScheduleException = { id: string; exception_date: string; start_time: string | null; end_time: string | null; note: string | null };


const DAY_MAP = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const pad = (n: number) => n.toString().padStart(2, "0");
const toLocalISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseHM = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fmtHM = (mins: number) => `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`;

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

  const [rules, setRules] = useState<ScheduleRule[]>([]);
  const [exceptions, setExceptions] = useState<ScheduleException[]>([]);
  const [settings, setSettings] = useState<Record<string, any>>({});
  

  // Load schedule + settings
  useEffect(() => {
    (async () => {
      const [r, e, s] = await Promise.all([
        supabase.from("schedule_rules").select("*"),
        supabase.from("schedule_exceptions").select("*"),
        supabase.from("reservation_settings").select("key,value"),
      ]);
      setRules((r.data as ScheduleRule[]) || []);
      setExceptions((e.data as ScheduleException[]) || []);
      const map: Record<string, any> = {};
      (s.data || []).forEach((row: any) => (map[row.key] = row.value));
      setSettings(map);
    })();
  }, []);

  // Load slot counts for selected date (aggregated, no PII)
  const [slotCounts, setSlotCounts] = useState<Record<string, number>>({});
  useEffect(() => {
    if (!date) return setSlotCounts({});
    (async () => {
      const { data } = await supabase.rpc("get_slot_counts", { _date: date });
      const map: Record<string, number> = {};
      (data || []).forEach((row: { slot_time: string; slot_count: number }) => {
        map[row.slot_time?.slice(0, 5)] = Number(row.slot_count);
      });
      setSlotCounts(map);
    })();
  }, [date]);

  // Derived settings
  const minParty = Number(settings.min_party_size ?? 1);
  const maxParty = Number(settings.max_party_size ?? 8);
  const timeInterval = Number(settings.time_interval ?? 60);
  const maxPerSlot = Number(settings.max_per_slot ?? 0);
  const requirePhone = settings.require_phone === true;
  const earlyBookings = (settings.early_bookings as string) || "any";
  const lateBookings = (settings.late_bookings as string) || "any";
  const datePreSelection = (settings.date_pre_selection as string) || "today_valid";
  const defaultStatus = (settings.default_reservation_status as string) || "pending";
  const successMessage =
    (settings.success_message as string) ||
    "Your reservation has been received! We will confirm it shortly.";
  const restaurantName = (settings.restaurant_name as string) || "Zora Bila";
  const adminEmail = (settings.admin_notification_email as string) || "info@zorabila.com";

  // Date min/max
  const { minDate, maxDate } = useMemo(() => {
    const now = new Date();
    const min = new Date(now);
    if (lateBookings === "1day") min.setDate(min.getDate() + 1);
    // hour-based limits are checked per-time-slot, but min still today
    const max = new Date(now);
    if (earlyBookings === "1week") max.setDate(max.getDate() + 7);
    else if (earlyBookings === "2weeks") max.setDate(max.getDate() + 14);
    else if (earlyBookings === "1month") max.setMonth(max.getMonth() + 1);
    else if (earlyBookings === "3months") max.setMonth(max.getMonth() + 3);
    else max.setFullYear(max.getFullYear() + 2);
    return { minDate: toLocalISO(min), maxDate: toLocalISO(max) };
  }, [earlyBookings, lateBookings]);

  // Get hours that apply on a specific date (rule or exception override)
  const getHoursForDate = (iso: string): { start: string; end: string } | null => {
    const exc = exceptions.find((e) => e.exception_date === iso);
    if (exc) {
      if (!exc.start_time || !exc.end_time) return null; // blocked
      return { start: exc.start_time, end: exc.end_time };
    }
    const d = new Date(iso + "T00:00:00");
    const dayName = DAY_MAP[d.getDay()];
    const rule = rules.find((r) => r.days?.includes(dayName));
    if (!rule) return null;
    return { start: rule.start_time, end: rule.end_time };
  };

  const isDateValid = (iso: string) => {
    if (iso < minDate || iso > maxDate) return false;
    return getHoursForDate(iso) !== null;
  };

  // Date pre-selection
  useEffect(() => {
    if (date || rules.length === 0 || !settings.time_interval) return;
    if (datePreSelection === "none") return;
    const today = toLocalISO(new Date());
    if (datePreSelection === "today_valid" && isDateValid(today)) {
      setDate(today);
      return;
    }
    // first_valid (or today not valid)
    for (let i = 0; i < 90; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const iso = toLocalISO(d);
      if (isDateValid(iso)) {
        setDate(iso);
        return;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rules, exceptions, settings]);

  // Build time slots for selected date
  const timeSlots = useMemo(() => {
    if (!date) return [];
    const hours = getHoursForDate(date);
    if (!hours) return [];
    const startM = parseHM(hours.start);
    const endM = parseHM(hours.end);
    const slots: string[] = [];
    for (let m = startM; m <= endM - timeInterval; m += timeInterval) {
      slots.push(fmtHM(m));
    }
    return slots;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, rules, exceptions, timeInterval]);

  // Late-booking hour cutoff for today
  const lateCutoffMinutes = useMemo(() => {
    const now = new Date();
    if (lateBookings === "1hour") return now.getHours() * 60 + now.getMinutes() + 60;
    if (lateBookings === "4hours") return now.getHours() * 60 + now.getMinutes() + 240;
    return 0;
  }, [lateBookings]);

  const isSlotDisabled = (slot: string) => {
    // Late booking cutoff (only applies if date is today)
    const today = toLocalISO(new Date());
    if (date === today && parseHM(slot) < lateCutoffMinutes) return true;
    // Max per slot
    if (maxPerSlot > 0) {
      const count = slotCounts[slot] || 0;
      if (count >= maxPerSlot) return true;
    }
    return false;
  };

  const handleNextFromStep1 = () => {
    if (!date) return toast.error("Please select a date.");
    const ps = parseInt(partySize);
    if (ps < minParty) return toast.error(`Minimum party size is ${minParty}.`);
    if (ps > maxParty) return toast.error(`Maximum party size is ${maxParty}.`);
    if (!isDateValid(date)) {
      return toast.error("This date is unavailable. Please choose another.");
    }
    setStep(2);
  };

  const fillTemplate = (tpl: string, vars: Record<string, string>) =>
    tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

  const handleSubmit = async () => {
    if (!name || !email || !date || !selectedTime) {
      return toast.error("Please fill in all required fields.");
    }
    if (requirePhone && !phone) {
      return toast.error("Phone number is required.");
    }
    if (!isDateValid(date)) {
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
        status: defaultStatus as any,
      });
      if (error) throw error;
      setSubmitted(true);

      const vars = {
        name,
        email,
        phone: phone || "N/A",
        party_size: partySize,
        date,
        time: selectedTime,
        restaurant: restaurantName,
        status: defaultStatus,
      };

      try {
        if (settings.notify_admin_new_reservation !== false) {
          const subj = fillTemplate(settings.notify_admin_new_subject || "New Reservation", vars);
          const body = fillTemplate(
            settings.notify_admin_new_body ||
              "Name: {name}\nEmail: {email}\nPhone: {phone}\nParty Size: {party_size}\nDate: {date}\nTime: {time}",
            vars
          );
          supabase.functions.invoke("send-push-notification", {
            body: { title: "New Reservation", body: `${name} — ${partySize} guest(s) on ${date} at ${selectedTime}`, tag: "reservation-new" },
          }).catch(() => {});
          await supabase.functions.invoke("send-email", {
            body: {
              to: adminEmail,
              subject: subj,
              body: `<pre style="font-family:inherit;white-space:pre-wrap;margin:0">${body}</pre>`,
              replyTo: email,
            },
          });
        }
        if (settings.notify_customer_new !== false) {
          const subj = fillTemplate(settings.notify_customer_new_subject || `Your Reservation at ${restaurantName}`, vars);
          const body = fillTemplate(
            settings.notify_customer_new_body ||
              "Dear {name},\n\nThank you for your reservation at {restaurant}.\n\nDate: {date}\nTime: {time}\nParty Size: {party_size}",
            vars
          );
          await supabase.functions.invoke("send-email", {
            body: {
              to: email,
              subject: subj,
              body: `<pre style="font-family:inherit;white-space:pre-wrap;margin:0">${body}</pre>`,
            },
          });
        }
      } catch {
        // non-blocking
      }
    } catch {
      toast.error("Failed to submit reservation. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const partyOptions = useMemo(() => {
    const arr: number[] = [];
    for (let i = minParty; i <= maxParty; i++) arr.push(i);
    return arr;
  }, [minParty, maxParty]);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Book a Table — Zora Bila Reservations"
        description="Reserve a table online at Zora Bila in Split. Pick a date, time and party size for our à la carte or seasonal tasting menus."
        path="/reservations"
      />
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
          For parties over {maxParty} people, please contact us via the{" "}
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
                      min={minDate}
                      max={maxDate}
                      onChange={(e) => {
                        setDate(e.target.value);
                        setSelectedTime("");
                      }}
                      className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    />
                    {date && !isDateValid(date) && (
                      <p className="text-destructive text-xs mt-2 font-light">
                        We are closed on this date. Please choose another.
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-foreground/70 text-sm font-light mb-2">Party Size</label>
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full bg-input border border-border/50 text-foreground px-4 py-3 text-sm font-light focus:outline-none focus:border-gold transition-colors"
                    >
                      {partyOptions.map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={handleNextFromStep1}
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
                {timeSlots.length === 0 ? (
                  <p className="text-foreground/60 text-sm font-light mb-8">
                    No times available for this date.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {timeSlots.map((time) => {
                      const disabled = isSlotDisabled(time);
                      return (
                        <button
                          key={time}
                          disabled={disabled}
                          onClick={() => setSelectedTime(time)}
                          className={`border text-sm font-light py-3 transition-colors ${
                            disabled
                              ? "border-border/30 text-foreground/30 cursor-not-allowed line-through"
                              : selectedTime === time
                              ? "border-gold text-gold bg-gold/10"
                              : "border-border/50 text-foreground/70 hover:border-gold hover:text-gold"
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                )}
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
                    <label className="block text-foreground/70 text-sm font-light mb-2">
                      Phone {requirePhone && <span className="text-gold">*</span>}
                    </label>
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
            <p className="text-foreground/60 font-light text-sm whitespace-pre-line">
              {successMessage}
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ReservationsPage;
