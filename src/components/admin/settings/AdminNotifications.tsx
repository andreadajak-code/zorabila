import { useState, useEffect } from "react";
import { Info } from "lucide-react";

interface Props {
  getSetting: (key: string, fallback: string) => string;
  getSettingRaw: (key: string, fallback: any) => any;
  saveMultiple: (updates: Record<string, any>) => Promise<void>;
}

const PLACEHOLDERS = ["{name}", "{email}", "{phone}", "{party_size}", "{date}", "{time}", "{restaurant}", "{status}", "{id}"];

interface NotificationBlock {
  enableKey: string;
  subjectKey: string;
  bodyKey: string;
  title: string;
}

const BLOCKS: NotificationBlock[] = [
  {
    enableKey: "notify_admin_new_reservation",
    subjectKey: "notify_admin_new_subject",
    bodyKey: "notify_admin_new_body",
    title: "New Reservation (Admin)",
  },
  {
    enableKey: "notify_customer_new",
    subjectKey: "notify_customer_new_subject",
    bodyKey: "notify_customer_new_body",
    title: "New Reservation (Customer)",
  },
  {
    enableKey: "notify_customer_confirmed",
    subjectKey: "notify_customer_confirmed_subject",
    bodyKey: "notify_customer_confirmed_body",
    title: "Reservation Confirmed (Customer)",
  },
  {
    enableKey: "notify_customer_cancelled",
    subjectKey: "notify_customer_cancelled_subject",
    bodyKey: "notify_customer_cancelled_body",
    title: "Reservation Cancelled (Customer)",
  },
];

const AdminNotifications = ({ getSetting, getSettingRaw, saveMultiple }: Props) => {
  const [adminEmail, setAdminEmail] = useState("");
  const [values, setValues] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setAdminEmail(getSetting("admin_notification_email", ""));
    const v: Record<string, any> = {};
    for (const block of BLOCKS) {
      v[block.enableKey] = getSettingRaw(block.enableKey, true) === true;
      v[block.subjectKey] = getSetting(block.subjectKey, "");
      v[block.bodyKey] = getSetting(block.bodyKey, "");
    }
    setValues(v);
  }, [getSetting, getSettingRaw]);

  const updateValue = (key: string, val: any) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updates: Record<string, any> = { admin_notification_email: adminEmail };
      for (const [k, v] of Object.entries(values)) {
        updates[k] = v;
      }
      await saveMultiple(updates);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <div className="space-y-8">
      <h3 className="text-primary font-bold tracking-widest uppercase text-sm">Notification Settings</h3>

      {/* Available Placeholders */}
      <div className="bg-secondary/50 border border-border rounded-sm p-4">
        <div className="flex items-center gap-2 mb-2">
          <Info className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold text-foreground">Available Placeholders:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PLACEHOLDERS.map((p) => (
            <span key={p} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-sm font-mono">
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Admin email */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/50 pb-4">
        <div>
          <div className="text-foreground font-semibold text-sm">Admin Notification Email</div>
          <div className="text-muted-foreground text-xs mt-0.5">Where admin notifications are sent. Leave empty to disable.</div>
        </div>
        <input
          type="email"
          className={inputClass + " w-full sm:w-72"}
          value={adminEmail}
          onChange={(e) => setAdminEmail(e.target.value)}
          placeholder="admin@example.com"
        />
      </div>

      {/* Notification blocks */}
      {BLOCKS.map((block) => (
        <div key={block.enableKey} className="border-t border-border pt-6 space-y-4">
          <h4 className="text-foreground font-bold text-sm">{block.title}</h4>

          {/* Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Send Notification</span>
            <button
              onClick={() => updateValue(block.enableKey, !values[block.enableKey])}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                values[block.enableKey] ? "bg-primary" : "bg-muted"
              }`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-foreground transition-transform ${
                  values[block.enableKey] ? "left-6" : "left-0.5"
                }`}
              />
            </button>
          </div>

          {values[block.enableKey] && (
            <>
              {/* Subject */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Subject</label>
                <input
                  type="text"
                  className={inputClass + " w-full sm:w-96"}
                  value={values[block.subjectKey] || ""}
                  onChange={(e) => updateValue(block.subjectKey, e.target.value)}
                />
              </div>

              {/* Body */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Email Body</label>
                <textarea
                  className={inputClass + " w-full min-h-[120px]"}
                  value={values[block.bodyKey] || ""}
                  onChange={(e) => updateValue(block.bodyKey, e.target.value)}
                />
              </div>
            </>
          )}
        </div>
      ))}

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

export default AdminNotifications;
