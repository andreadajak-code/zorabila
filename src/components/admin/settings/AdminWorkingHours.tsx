import { useState, useEffect } from "react";

interface WorkingHoursEntry {
  days: string;
  hours: string;
}

interface Props {
  getSettingRaw: (key: string, fallback: any) => any;
  saveMultiple: (updates: Record<string, any>) => Promise<void>;
}

const DEFAULT: WorkingHoursEntry[] = [
  { days: "Tue – Sat", hours: "13:00 – 24:00" },
  { days: "Sun", hours: "13:00 – 17:00" },
];

const AdminWorkingHours = ({ getSettingRaw, saveMultiple }: Props) => {
  const [entries, setEntries] = useState<WorkingHoursEntry[]>(DEFAULT);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const raw = getSettingRaw("working_hours", null);
    if (Array.isArray(raw) && raw.length > 0) {
      setEntries(raw);
    }
  }, [getSettingRaw]);

  const update = (i: number, field: keyof WorkingHoursEntry, value: string) => {
    setEntries((prev) => prev.map((e, idx) => (idx === i ? { ...e, [field]: value } : e)));
  };

  const addRow = () => setEntries((prev) => [...prev, { days: "", hours: "" }]);
  const removeRow = (i: number) => setEntries((prev) => prev.filter((_, idx) => idx !== i));

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveMultiple({ working_hours: entries.filter((e) => e.days && e.hours) });
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <div className="space-y-6">
      <h3 className="text-primary font-bold tracking-widest uppercase text-sm">Working Hours</h3>
      <p className="text-muted-foreground text-xs">
        Displayed in the footer and on the contact page.
      </p>

      <div className="space-y-3">
        {entries.map((entry, i) => (
          <div key={i} className="flex items-center gap-3">
            <input
              type="text"
              placeholder="e.g. Tue – Sat"
              className={inputClass + " w-40"}
              value={entry.days}
              onChange={(e) => update(i, "days", e.target.value)}
            />
            <input
              type="text"
              placeholder="e.g. 13:00 – 24:00"
              className={inputClass + " w-44"}
              value={entry.hours}
              onChange={(e) => update(i, "hours", e.target.value)}
            />
            <button
              onClick={() => removeRow(i)}
              className="text-destructive hover:text-destructive/80 text-sm"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addRow}
        className="text-primary text-sm hover:underline"
      >
        + Add row
      </button>

      <div className="border-t border-border pt-6">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-semibold tracking-wider rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Working Hours"}
        </button>
      </div>
    </div>
  );
};

export default AdminWorkingHours;
