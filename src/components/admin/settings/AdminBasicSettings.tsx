import { useState, useEffect } from "react";

interface Props {
  getSetting: (key: string, fallback: string) => string;
  getSettingRaw: (key: string, fallback: any) => any;
  saveMultiple: (updates: Record<string, any>) => Promise<void>;
}

const AdminBasicSettings = ({ getSetting, getSettingRaw, saveMultiple }: Props) => {
  const [restaurantName, setRestaurantName] = useState("Zora Bila");
  const [minParty, setMinParty] = useState(1);
  const [maxParty, setMaxParty] = useState(20);
  const [defaultStatus, setDefaultStatus] = useState("pending");
  const [successMessage, setSuccessMessage] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("+385 99 292 0919");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setRestaurantName(getSetting("restaurant_name", "Zora Bila"));
    setMinParty(Number(getSettingRaw("min_party_size", 1)));
    setMaxParty(Number(getSettingRaw("max_party_size", 20)));
    setDefaultStatus(getSetting("default_reservation_status", "pending"));
    setSuccessMessage(getSetting("success_message", "Your reservation has been received! We will confirm it shortly."));
    setWhatsappPhone(getSetting("whatsapp_phone", "+385 99 292 0919"));
  }, [getSetting, getSettingRaw]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveMultiple({
        restaurant_name: restaurantName,
        min_party_size: minParty,
        max_party_size: maxParty,
        default_reservation_status: defaultStatus,
        success_message: successMessage,
        whatsapp_phone: whatsappPhone,
      });
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary";
  const selectClass = inputClass + " w-full sm:w-64";

  return (
    <div className="space-y-6">
      <h3 className="text-primary font-bold tracking-widest uppercase text-sm">Basic Settings</h3>

      <SettingRow label="Restaurant Name" desc="Used in emails and form headings. Defaults to site name.">
        <input
          type="text"
          className={selectClass}
          value={restaurantName}
          onChange={(e) => setRestaurantName(e.target.value)}
        />
      </SettingRow>

      <SettingRow label="Minimum Party Size" desc="Minimum number of guests per reservation.">
        <input type="number" min={1} className={inputClass + " w-20"} value={minParty} onChange={(e) => setMinParty(Number(e.target.value))} />
      </SettingRow>

      <SettingRow label="Maximum Party Size" desc="Maximum number of guests per reservation.">
        <input type="number" min={1} className={inputClass + " w-20"} value={maxParty} onChange={(e) => setMaxParty(Number(e.target.value))} />
      </SettingRow>

      <SettingRow label="Default Reservation Status" desc="Set the initial status when a new reservation is submitted.">
        <select className={selectClass} value={defaultStatus} onChange={(e) => setDefaultStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
        </select>
      </SettingRow>

      <SettingRow label="Success Message" desc="Message shown to the customer after a successful booking.">
        <textarea
          className={inputClass + " w-full sm:w-96 min-h-[80px]"}
          value={successMessage}
          onChange={(e) => setSuccessMessage(e.target.value)}
        />
      </SettingRow>

      <SettingRow label="WhatsApp Phone Number" desc="Phone number for the floating WhatsApp button on the website.">
        <input
          type="text"
          className={selectClass}
          value={whatsappPhone}
          onChange={(e) => setWhatsappPhone(e.target.value)}
          placeholder="+385 99 292 0919"
        />
      </SettingRow>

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

export default AdminBasicSettings;
