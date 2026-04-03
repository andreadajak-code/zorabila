import { useState, useEffect } from "react";
import { X, Plus } from "lucide-react";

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
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary w-full";

  return (
    <div className="space-y-5">
      <h3 className="text-primary font-bold tracking-widest uppercase text-sm">Working Hours</h3>
      <p className="text-muted-foreground text-xs">
        Displayed in the footer and on the contact page.
      </p>

      <div className="space-y-3">
        {entries.map((entry, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
            <input
              type="text"
              placeholder="e.g. Tue – Sat"
              className={inputClass}
              value={entry.days}
              onChange={(e) => update(i, "days", e.target.value)}
            />
            <input
              type="text"
              placeholder="e.g. 13:00 – 24:00"
              className={inputClass}
              value={entry.hours}
              onChange={(e) => update(i, "hours", e.target.value)}
            />
            <button
              onClick={() => removeRow(i)}
              className="text-destructive hover:text-destructive/80 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addRow}
        className="flex items-center gap-1.5 text-primary text-sm hover:underline"
      >
        <Plus className="w-3.5 h-3.5" />
        Add row
      </button>

      <div className="border-t border-border pt-5">
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full sm:w-auto px-6 py-2.5 bg-primary text-primary-foreground text-sm font-semibold tracking-wider rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Working Hours"}
        </button>
      </div>
    </div>
  );
};

export default AdminWorkingHours;
