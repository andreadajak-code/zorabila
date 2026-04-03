import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface WorkingHoursEntry {
  days: string;
  hours: string;
}

const DEFAULT_HOURS: WorkingHoursEntry[] = [
  { days: "Tue – Sat", hours: "13:00 – 24:00" },
  { days: "Sun", hours: "13:00 – 17:00" },
];

export function useWorkingHours() {
  return useQuery({
    queryKey: ["working-hours"],
    queryFn: async () => {
      const { data } = await supabase
        .from("reservation_settings")
        .select("value")
        .eq("key", "working_hours")
        .maybeSingle();
      if (data?.value && Array.isArray(data.value)) {
        return data.value as unknown as WorkingHoursEntry[];
      }
      return DEFAULT_HOURS;
    },
  });
}
