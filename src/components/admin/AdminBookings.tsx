import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, Clock, Mail, Phone, CheckSquare, X, MessageSquare, Users } from "lucide-react";
import { toast } from "sonner";
import type { Database } from "@/integrations/supabase/types";

type ReservationStatus = Database["public"]["Enums"]["reservation_status"];
type FilterStatus = "all" | ReservationStatus;

const statusColors: Record<ReservationStatus, string> = {
  pending: "bg-yellow-600/20 text-yellow-500 border border-yellow-600/30",
  confirmed: "bg-green-600/20 text-green-500 border border-green-600/30",
  cancelled: "bg-red-600/20 text-red-500 border border-red-600/30",
};

const AdminBookings = () => {
  const [filter, setFilter] = useState<FilterStatus>("all");
  const queryClient = useQueryClient();

  const { data: bookings = [], isLoading } = useQuery({
    queryKey: ["reservations"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reservations")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ReservationStatus }) => {
      const { error } = await supabase.from("reservations").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reservations"] }),
  });

  const filteredBookings = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  const counts = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  const filters: { key: FilterStatus; label: string }[] = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "confirmed", label: "Confirmed" },
    { key: "cancelled", label: "Cancelled" },
  ];

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  };

  const formatTime = (timeStr: string) => {
    const [h, m] = timeStr.split(":");
    const hour = parseInt(h);
    const ampm = hour >= 12 ? "pm" : "am";
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${ampm}`;
  };

  if (isLoading) {
    return <div className="text-center py-12 text-muted-foreground">Loading bookings...</div>;
  }

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f.key
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label}{" "}
            <span
              className={`ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs ${
                filter === f.key ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {counts[f.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Booking Cards */}
      <div className="space-y-4">
        {filteredBookings.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">No bookings found.</div>
        )}
        {filteredBookings.map((booking) => (
          <div key={booking.id} className="border border-border rounded-sm p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-foreground text-lg">{booking.name}</h3>
                <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-sm flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
                </span>
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-sm ${statusColors[booking.status]}`}>
                {booking.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-destructive" />
                {formatDate(booking.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {formatTime(booking.time)}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                {booking.email}
              </span>
              {booking.phone && (
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  {booking.phone}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {booking.status !== "confirmed" && (
                <button
                  onClick={() => updateStatus.mutate({ id: booking.id, status: "confirmed" })}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-green-700/30 text-green-400 text-xs font-medium rounded-sm hover:bg-green-700/50 transition-colors"
                >
                  <CheckSquare className="w-3.5 h-3.5" />
                  Confirm
                </button>
              )}
              {booking.status !== "cancelled" && (
                <button
                  onClick={() => updateStatus.mutate({ id: booking.id, status: "cancelled" })}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-700/30 text-red-400 text-xs font-medium rounded-sm hover:bg-red-700/50 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Cancel
                </button>
              )}
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-muted-foreground text-xs font-medium rounded-sm hover:bg-muted transition-colors">
                <MessageSquare className="w-3.5 h-3.5" />
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBookings;
