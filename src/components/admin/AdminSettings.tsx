import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, Pencil, X, Plus } from "lucide-react";
import { toast } from "sonner";

const AdminSettings = () => {
  const queryClient = useQueryClient();

  // Fetch settings
  const { data: settings = [] } = useQuery({
    queryKey: ["reservation_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("reservation_settings").select("*");
      if (error) throw error;
      return data;
    },
  });

  // Fetch schedule rules
  const { data: scheduleRules = [] } = useQuery({
    queryKey: ["schedule_rules"],
    queryFn: async () => {
      const { data, error } = await supabase.from("schedule_rules").select("*").order("start_time");
      if (error) throw error;
      return data;
    },
  });

  // Fetch exceptions
  const { data: exceptions = [] } = useQuery({
    queryKey: ["schedule_exceptions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("schedule_exceptions").select("*").order("exception_date");
      if (error) throw error;
      return data;
    },
  });

  // Helper to get setting value
  const getSetting = (key: string, fallback: any) => {
    const s = settings.find((s) => s.key === key);
    return s ? (typeof s.value === "string" ? s.value : JSON.stringify(s.value)) : fallback;
  };
  const getSettingRaw = (key: string, fallback: any) => {
    const s = settings.find((s) => s.key === key);
    return s ? s.value : fallback;
  };

  // Local state from DB
  const [earlyBookings, setEarlyBookings] = useState("any");
  const [lateBookings, setLateBookings] = useState("1hour");
  const [datePreSelection, setDatePreSelection] = useState("today_valid");
  const [timeInterval, setTimeInterval] = useState("30");
  const [minParty, setMinParty] = useState(1);
  const [maxParty, setMaxParty] = useState(20);
  const [maxPerSlot, setMaxPerSlot] = useState(0);
  const [requirePhone, setRequirePhone] = useState(false);
  const [enableFee, setEnableFee] = useState(false);
  const [feeAmount, setFeeAmount] = useState(10);
  const [feeCurrency, setFeeCurrency] = useState("€");

  // Sync from DB
  useEffect(() => {
    if (settings.length > 0) {
      setEarlyBookings(getSetting("early_bookings", "any"));
      setLateBookings(getSetting("late_bookings", "1hour"));
      setDatePreSelection(getSetting("date_pre_selection", "today_valid"));
      setTimeInterval(getSetting("time_interval", "30"));
      setMinParty(Number(getSettingRaw("min_party_size", 1)));
      setMaxParty(Number(getSettingRaw("max_party_size", 20)));
      setMaxPerSlot(Number(getSettingRaw("max_per_slot", 0)));
      setRequirePhone(getSettingRaw("require_phone", false) === true);
      setEnableFee(getSettingRaw("enable_fee", false) === true);
      setFeeAmount(Number(getSettingRaw("fee_amount", 10)));
      setFeeCurrency(getSetting("fee_currency", "€"));
    }
  }, [settings]);

  // Save settings mutation
  const saveMutation = useMutation({
    mutationFn: async () => {
      const updates: Record<string, any> = {
        early_bookings: earlyBookings,
        late_bookings: lateBookings,
        date_pre_selection: datePreSelection,
        time_interval: timeInterval,
        min_party_size: minParty,
        max_party_size: maxParty,
        max_per_slot: maxPerSlot,
        require_phone: requirePhone,
        enable_fee: enableFee,
        fee_amount: feeAmount,
        fee_currency: feeCurrency,
      };
      for (const [key, value] of Object.entries(updates)) {
        const { error } = await supabase
          .from("reservation_settings")
          .update({ value: JSON.parse(JSON.stringify(value)) })
          .eq("key", key);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservation_settings"] });
      toast.success("Settings saved successfully!");
    },
    onError: () => toast.error("Failed to save settings."),
  });

  // Schedule rule mutations
  const deleteRule = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("schedule_rules").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["schedule_rules"] }),
  });

  const addRule = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("schedule_rules").insert({
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        start_time: "12:00",
        end_time: "22:00",
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["schedule_rules"] }),
  });

  // Exception mutations
  const addException = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("schedule_exceptions").insert({
        exception_date: new Date().toISOString().split("T")[0],
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["schedule_exceptions"] }),
  });

  const deleteException = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("schedule_exceptions").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["schedule_exceptions"] }),
  });

  const updateException = useMutation({
    mutationFn: async ({ id, field, value }: { id: string; field: string; value: string | null }) => {
      const { error } = await supabase.from("schedule_exceptions").update({ [field]: value || null }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["schedule_exceptions"] }),
  });

  const selectClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary w-full sm:w-64";
  const inputClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <div className="space-y-10">
      {/* SCHEDULE */}
      <div>
        <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-1">Schedule</h3>
        <p className="text-muted-foreground text-xs mb-4">Define the weekly schedule during which you accept bookings.</p>

        <div className="space-y-3 mb-4">
          {scheduleRules.map((rule) => (
            <div key={rule.id} className="flex flex-wrap items-center gap-3 bg-secondary/50 border border-border rounded-sm px-4 py-3">
              <Calendar className="w-4 h-4 text-destructive shrink-0" />
              <span className="text-sm text-foreground font-medium">{(rule.days as string[]).join(", ")}</span>
              <span className="text-muted-foreground text-sm">●</span>
              <span className="text-sm text-muted-foreground">
                {rule.start_time?.slice(0, 5)} – {rule.end_time?.slice(0, 5)}
              </span>
              <div className="ml-auto flex gap-2">
                <button className="text-primary hover:text-primary/80 transition-colors">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => deleteRule.mutate(rule.id)} className="text-destructive hover:text-destructive/80 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => addRule.mutate()}
          className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-xs font-medium rounded-sm hover:bg-muted transition-colors border border-border"
        >
          <Plus className="w-3.5 h-3.5" />
          Add new scheduling rule
        </button>
      </div>

      {/* EXCEPTIONS */}
      <div className="border-t border-border pt-8">
        <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-1">Exceptions</h3>
        <p className="text-muted-foreground text-xs mb-4">
          Define special opening hours for holidays, events or other needs. Leave the time empty if you're closed all day.
        </p>

        <div className="space-y-3 mb-4">
          {exceptions.map((exc) => (
            <div key={exc.id} className="flex flex-wrap items-center gap-3 bg-secondary/50 border border-border rounded-sm px-4 py-3">
              <input
                type="date"
                className={inputClass + " w-40"}
                value={exc.exception_date}
                onChange={(e) => updateException.mutate({ id: exc.id, field: "exception_date", value: e.target.value })}
              />
              <input
                type="time"
                className={inputClass + " w-28"}
                value={exc.start_time?.slice(0, 5) || ""}
                onChange={(e) => updateException.mutate({ id: exc.id, field: "start_time", value: e.target.value })}
              />
              <span className="text-muted-foreground">–</span>
              <input
                type="time"
                className={inputClass + " w-28"}
                value={exc.end_time?.slice(0, 5) || ""}
                onChange={(e) => updateException.mutate({ id: exc.id, field: "end_time", value: e.target.value })}
              />
              <button onClick={() => deleteException.mutate(exc.id)} className="text-destructive hover:text-destructive/80 ml-auto">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => addException.mutate()}
          className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-xs font-medium rounded-sm hover:bg-muted transition-colors border border-border"
        >
          <Plus className="w-3.5 h-3.5" />
          Add exception
        </button>
      </div>

      {/* BOOKING RULES */}
      <div className="border-t border-border pt-8 space-y-6">
        <SettingRow label="Early Bookings" desc="Select how early customers can make their booking.">
          <select className={selectClass} value={earlyBookings} onChange={(e) => setEarlyBookings(e.target.value)}>
            <option value="any">Any time</option>
            <option value="1week">Up to 1 week in advance</option>
            <option value="2weeks">Up to 2 weeks in advance</option>
            <option value="1month">Up to 1 month in advance</option>
            <option value="3months">Up to 3 months in advance</option>
          </select>
        </SettingRow>

        <SettingRow label="Late Bookings" desc="Select how late customers can make their booking.">
          <select className={selectClass} value={lateBookings} onChange={(e) => setLateBookings(e.target.value)}>
            <option value="any">Any time</option>
            <option value="1hour">At least 1 hour in advance</option>
            <option value="4hours">At least 4 hours in advance</option>
            <option value="1day">At least 1 day in advance</option>
          </select>
        </SettingRow>

        <SettingRow label="Date Pre-Selection" desc="When the booking form is loaded, should it automatically attempt to select a date?">
          <select className={selectClass} value={datePreSelection} onChange={(e) => setDatePreSelection(e.target.value)}>
            <option value="today_valid">Select today if valid</option>
            <option value="first_valid">First valid date</option>
            <option value="none">No pre-selection</option>
          </select>
        </SettingRow>

        <SettingRow label="Time Interval" desc="Select the number of minutes between each available time.">
          <select className={selectClass} value={timeInterval} onChange={(e) => setTimeInterval(e.target.value)}>
            <option value="15">Every 15 minutes</option>
            <option value="30">Every 30 minutes</option>
            <option value="60">Every 60 minutes</option>
          </select>
        </SettingRow>
      </div>

      {/* BASIC SETTINGS */}
      <div className="border-t border-border pt-8 space-y-6">
        <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-1">Basic Settings</h3>

        <SettingRow label="Minimum Party Size" desc="Minimum number of guests per reservation.">
          <input type="number" min={1} className={inputClass + " w-20"} value={minParty} onChange={(e) => setMinParty(Number(e.target.value))} />
        </SettingRow>

        <SettingRow label="Maximum Party Size" desc="Maximum number of guests per reservation.">
          <input type="number" min={1} className={inputClass + " w-20"} value={maxParty} onChange={(e) => setMaxParty(Number(e.target.value))} />
        </SettingRow>

        <SettingRow label="Max Reservations Per Time Slot" desc="Set to 0 for unlimited.">
          <input type="number" min={0} className={inputClass + " w-20"} value={maxPerSlot} onChange={(e) => setMaxPerSlot(Number(e.target.value))} />
        </SettingRow>

        <SettingRow label="Require Phone Number" desc="Make the phone field required on the booking form.">
          <button
            onClick={() => setRequirePhone(!requirePhone)}
            className={`w-12 h-6 rounded-full transition-colors relative ${requirePhone ? "bg-primary" : "bg-muted"}`}
          >
            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-foreground transition-transform ${requirePhone ? "left-6" : "left-0.5"}`} />
          </button>
        </SettingRow>
      </div>

      {/* RESERVATION FEE */}
      <div className="border-t border-border pt-8 space-y-6">
        <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-1">Reservation Fee</h3>

        <SettingRow label="Enable Reservation Fee" desc="Charge a fixed fee when a reservation is made.">
          <button
            onClick={() => setEnableFee(!enableFee)}
            className={`w-12 h-6 rounded-full transition-colors relative ${enableFee ? "bg-primary" : "bg-muted"}`}
          >
            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-foreground transition-transform ${enableFee ? "left-6" : "left-0.5"}`} />
          </button>
        </SettingRow>

        {enableFee && (
          <SettingRow label="Fee Amount" desc="Fixed amount charged per reservation.">
            <div className="flex items-center gap-2">
              <input type="number" min={0} className={inputClass + " w-20"} value={feeAmount} onChange={(e) => setFeeAmount(Number(e.target.value))} />
              <select className={inputClass + " w-16"} value={feeCurrency} onChange={(e) => setFeeCurrency(e.target.value)}>
                <option value="€">€</option>
                <option value="$">$</option>
                <option value="£">£</option>
              </select>
            </div>
          </SettingRow>
        )}
      </div>

      {/* SAVE */}
      <div className="border-t border-border pt-8">
        <button
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-semibold tracking-wider rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {saveMutation.isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

const SettingRow = ({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/50 pb-4">
    <div>
      <div className="text-foreground font-semibold text-sm">{label}</div>
      <div className="text-muted-foreground text-xs mt-0.5">{desc}</div>
    </div>
    {children}
  </div>
);

export default AdminSettings;
