import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, X, Plus, Check } from "lucide-react";
import { toast } from "sonner";

const ALL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface EditingRule {
  id: string | null;
  days: string[];
  start_time: string;
  end_time: string;
}

const AdminSchedule = () => {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<EditingRule | null>(null);

  const { data: scheduleRules = [] } = useQuery({
    queryKey: ["schedule_rules"],
    queryFn: async () => {
      const { data, error } = await supabase.from("schedule_rules").select("*").order("start_time");
      if (error) throw error;
      return data;
    },
  });

  const { data: exceptions = [] } = useQuery({
    queryKey: ["schedule_exceptions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("schedule_exceptions").select("*").order("exception_date");
      if (error) throw error;
      return data;
    },
  });

  const deleteRule = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("schedule_rules").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedule_rules"] });
      toast.success("Rule deleted");
    },
  });

  const saveRule = useMutation({
    mutationFn: async (rule: EditingRule) => {
      if (rule.days.length === 0) throw new Error("Select at least one day");
      if (!rule.start_time || !rule.end_time) throw new Error("Set start and end times");

      if (rule.id) {
        const { error } = await supabase
          .from("schedule_rules")
          .update({ days: rule.days, start_time: rule.start_time, end_time: rule.end_time })
          .eq("id", rule.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("schedule_rules")
          .insert({ days: rule.days, start_time: rule.start_time, end_time: rule.end_time });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedule_rules"] });
      setEditing(null);
      toast.success("Schedule rule saved");
    },
    onError: (err: Error) => toast.error(err.message),
  });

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

  const toggleDay = (day: string) => {
    if (!editing) return;
    setEditing((prev) => {
      if (!prev) return prev;
      const days = prev.days.includes(day) ? prev.days.filter((d) => d !== day) : [...prev.days, day];
      return { ...prev, days };
    });
  };

  const inputClass =
    "bg-input border border-border text-foreground text-sm px-3 py-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-primary w-full";

  return (
    <div className="space-y-8">
      {/* SCHEDULE RULES */}
      <div>
        <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-1">Schedule</h3>
        <p className="text-muted-foreground text-xs mb-4">
          Define the weekly schedule during which you accept bookings.
        </p>

        <div className="space-y-3 mb-4">
          {scheduleRules.map((rule) => (
            <div
              key={rule.id}
              className="bg-secondary/50 border border-border rounded-sm px-3 sm:px-4 py-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap min-w-0">
                  <Calendar className="w-4 h-4 text-destructive shrink-0" />
                  <span className="text-sm text-foreground font-medium">
                    {(rule.days as string[]).join(", ")}
                  </span>
                  <span className="text-muted-foreground text-sm hidden sm:inline">●</span>
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {rule.start_time?.slice(0, 5)} – {rule.end_time?.slice(0, 5)}
                  </span>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() =>
                      setEditing({
                        id: rule.id,
                        days: rule.days as string[],
                        start_time: rule.start_time?.slice(0, 5) || "12:00",
                        end_time: rule.end_time?.slice(0, 5) || "22:00",
                      })
                    }
                    className="text-primary hover:text-primary/80 transition-colors text-xs font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteRule.mutate(rule.id)}
                    className="text-destructive hover:text-destructive/80 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Editing / Adding form */}
        {editing && (
          <div className="border border-primary/30 bg-primary/5 rounded-sm p-3 sm:p-4 mb-4 space-y-4">
            <h4 className="text-sm font-semibold text-foreground">
              {editing.id ? "Edit Schedule Rule" : "New Schedule Rule"}
            </h4>

            {/* Day selector */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-2 block">Days</label>
              <div className="grid grid-cols-4 sm:flex sm:flex-wrap gap-2">
                {ALL_DAYS.map((day) => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                      editing.days.includes(day)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary text-muted-foreground border-border hover:bg-muted"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Time pickers */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Start</label>
                <input
                  type="time"
                  className={inputClass}
                  value={editing.start_time}
                  onChange={(e) => setEditing({ ...editing, start_time: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">End</label>
                <input
                  type="time"
                  className={inputClass}
                  value={editing.end_time}
                  onChange={(e) => setEditing({ ...editing, end_time: e.target.value })}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => saveRule.mutate(editing)}
                disabled={saveRule.isPending}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Check className="w-3.5 h-3.5" />
                {saveRule.isPending ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 bg-secondary text-muted-foreground text-xs font-medium rounded-sm hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {!editing && (
          <button
            onClick={() => setEditing({ id: null, days: ["Mon", "Tue", "Wed", "Thu", "Fri"], start_time: "12:00", end_time: "22:00" })}
            className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-xs font-medium rounded-sm hover:bg-muted transition-colors border border-border w-full sm:w-auto justify-center sm:justify-start"
          >
            <Plus className="w-3.5 h-3.5" />
            Add new scheduling rule
          </button>
        )}
      </div>

      {/* EXCEPTIONS */}
      <div className="border-t border-border pt-6">
        <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-1">Exceptions</h3>
        <p className="text-muted-foreground text-xs mb-4">
          Define special opening hours for holidays, events or other needs. Leave the time empty if you're closed all day.
        </p>

        <div className="space-y-3 mb-4">
          {exceptions.map((exc) => (
            <div
              key={exc.id}
              className="bg-secondary/50 border border-border rounded-sm p-3 space-y-2"
            >
              {/* Date row */}
              <div className="flex items-center justify-between gap-2">
                <input
                  type="date"
                  className={inputClass + " max-w-[160px]"}
                  value={exc.exception_date}
                  onChange={(e) => updateException.mutate({ id: exc.id, field: "exception_date", value: e.target.value })}
                />
                <button
                  onClick={() => deleteException.mutate(exc.id)}
                  className="text-destructive hover:text-destructive/80 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {/* Time row */}
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="time"
                  className={inputClass}
                  placeholder="Start"
                  value={exc.start_time?.slice(0, 5) || ""}
                  onChange={(e) => updateException.mutate({ id: exc.id, field: "start_time", value: e.target.value })}
                />
                <input
                  type="time"
                  className={inputClass}
                  placeholder="End"
                  value={exc.end_time?.slice(0, 5) || ""}
                  onChange={(e) => updateException.mutate({ id: exc.id, field: "end_time", value: e.target.value })}
                />
              </div>
              {/* Note */}
              <input
                type="text"
                placeholder="Note (optional)"
                className={inputClass}
                value={exc.note || ""}
                onChange={(e) => updateException.mutate({ id: exc.id, field: "note", value: e.target.value })}
              />
            </div>
          ))}
        </div>

        <button
          onClick={() => addException.mutate()}
          className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-xs font-medium rounded-sm hover:bg-muted transition-colors border border-border w-full sm:w-auto justify-center sm:justify-start"
        >
          <Plus className="w-3.5 h-3.5" />
          Add exception
        </button>
      </div>
    </div>
  );
};

export default AdminSchedule;
