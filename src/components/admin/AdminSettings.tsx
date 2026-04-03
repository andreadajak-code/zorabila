import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import AdminSchedule from "./settings/AdminSchedule";
import AdminBasicSettings from "./settings/AdminBasicSettings";
import AdminAdvancedSettings from "./settings/AdminAdvancedSettings";
import AdminNotifications from "./settings/AdminNotifications";
import AdminWorkingHours from "./settings/AdminWorkingHours";

type SettingsTab = "schedule" | "basic" | "advanced" | "notifications" | "hours";

const tabs: { key: SettingsTab; label: string; shortLabel: string }[] = [
  { key: "schedule", label: "Booking Schedule", shortLabel: "Schedule" },
  { key: "basic", label: "Basic", shortLabel: "Basic" },
  { key: "advanced", label: "Advanced", shortLabel: "Advanced" },
  { key: "notifications", label: "Notifications", shortLabel: "Notifs" },
  { key: "hours", label: "Working Hours", shortLabel: "Hours" },
];

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>("schedule");
  const queryClient = useQueryClient();

  const { data: settings = [] } = useQuery({
    queryKey: ["reservation_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("reservation_settings").select("*");
      if (error) throw error;
      return data;
    },
  });

  const getSettingRaw = (key: string, fallback: any) => {
    const s = settings.find((s) => s.key === key);
    return s ? s.value : fallback;
  };

  const getSetting = (key: string, fallback: string) => {
    const s = settings.find((s) => s.key === key);
    if (!s) return fallback;
    return typeof s.value === "string" ? s.value : JSON.stringify(s.value);
  };

  const saveSetting = async (key: string, value: any) => {
    const jsonValue = JSON.parse(JSON.stringify(value));
    const { data: existing } = await supabase
      .from("reservation_settings")
      .select("id")
      .eq("key", key)
      .maybeSingle();

    if (existing) {
      const { error } = await supabase
        .from("reservation_settings")
        .update({ value: jsonValue })
        .eq("key", key);
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from("reservation_settings")
        .insert({ key, value: jsonValue });
      if (error) throw error;
    }
  };

  const saveMultiple = async (updates: Record<string, any>) => {
    for (const [key, value] of Object.entries(updates)) {
      await saveSetting(key, value);
    }
    queryClient.invalidateQueries({ queryKey: ["reservation_settings"] });
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="space-y-5">
      {/* Sub-tabs - horizontal scroll on mobile */}
      <div className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`shrink-0 px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-semibold tracking-wider rounded-t-sm transition-colors whitespace-nowrap ${
              activeTab === tab.key
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <span className="sm:hidden">{tab.shortLabel}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === "schedule" && <AdminSchedule />}
      {activeTab === "basic" && (
        <AdminBasicSettings getSetting={getSetting} getSettingRaw={getSettingRaw} saveMultiple={saveMultiple} />
      )}
      {activeTab === "advanced" && (
        <AdminAdvancedSettings getSetting={getSetting} getSettingRaw={getSettingRaw} saveMultiple={saveMultiple} />
      )}
      {activeTab === "notifications" && (
        <AdminNotifications getSetting={getSetting} getSettingRaw={getSettingRaw} saveMultiple={saveMultiple} />
      )}
      {activeTab === "hours" && (
        <AdminWorkingHours getSettingRaw={getSettingRaw} saveMultiple={saveMultiple} />
      )}
    </div>
  );
};

export default AdminSettings;
