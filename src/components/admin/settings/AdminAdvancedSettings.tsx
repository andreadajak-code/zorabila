import { useState, useEffect } from "react";

interface Props {
  getSetting: (key: string, fallback: string) => string;
  getSettingRaw: (key: string, fallback: any) => any;
  saveMultiple: (updates: Record<string, any>) => Promise<void>;
}

const AdminAdvancedSettings = ({ getSetting, getSettingRaw, saveMultiple }: Props) => {
  const [earlyBookings, setEarlyBookings] = useState("any");
  const [lateBookings, setLateBookings] = useState("1hour");
  const [datePreSelection, setDatePreSelection] = useState("today_valid");
  const [timeInterval, setTimeInterval] = useState("30");
  const [maxPerSlot, setMaxPerSlot] = useState(0);
  const [requirePhone, setRequirePhone] = useState(false);
  const [enableFee, setEnableFee] = useState(false);
  const [feeAmount, setFeeAmount] = useState(10);
  const [feeCurrency, setFeeCurrency] = useState("€");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setEarlyBookings(getSetting("early_bookings", "any"));
    setLateBookings(getSetting("late_bookings", "1hour"));
    setDatePreSelection(getSetting("date_pre_selection", "today_valid"));
    setTimeInterval(getSetting("time_interval", "30"));
    setMaxPerSlot(Number(getSettingRaw("max_per_slot", 0)));
    setRequirePhone(getSettingRaw("require_phone", false) === true);
    setEnableFee(getSettingRaw("enable_fee", false) === true);
    setFeeAmount(Number(getSettingRaw("fee_amount", 10)));
    setFeeCurrency(getSetting("fee_currency", "€"));
  }, [getSetting, getSettingRaw]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveMultiple({
        early_bookings: earlyBookings,
        late_bookings: lateBookings,
        date_pre_selection: datePreSelection,
        time_interval: timeInterval,
        max_per_slot: maxPerSlot,
        require_phone: requirePhone,
        enable_fee: enableFee,
        fee_amount: feeAmount,
        fee_currency: feeCurrency,
      });
    } finally {
      setSaving(false);
    }
  };

  const selectClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary w-full sm:w-64";
  const inputClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <div className="space-y-6">
      <h3 className="text-primary font-bold tracking-widest uppercase text-sm">Advanced Settings</h3>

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

      {/* RESERVATION FEE */}
      <div className="border-t border-border pt-6 space-y-6">
        <h3 className="text-primary font-bold tracking-widest uppercase text-sm">Reservation Fee</h3>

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

      <div className="border-t border-border pt-6">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-semibold tracking-wider rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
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

export default AdminAdvancedSettings;
