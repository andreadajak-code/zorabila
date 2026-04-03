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

  const { data: settings = [] } = useQuery({
    queryKey: ["reservation_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("reservation_settings").select("*");
      if (error) throw error;
      return data;
    },
  });

  const getSetting = (key: string, fallback: string) => {
    const s = settings.find((s) => s.key === key);
    if (!s) return fallback;
    return typeof s.value === "string" ? s.value : JSON.stringify(s.value);
  };

  const getSettingBool = (key: string, fallback: boolean) => {
    const s = settings.find((s) => s.key === key);
    return s ? s.value === true : fallback;
  };

  const replacePlaceholders = (template: string, booking: any) => {
    return template
      .replace(/\{name\}/g, booking.name)
      .replace(/\{email\}/g, booking.email)
      .replace(/\{phone\}/g, booking.phone || "N/A")
      .replace(/\{party_size\}/g, String(booking.guests))
      .replace(/\{date\}/g, booking.date)
      .replace(/\{time\}/g, booking.time)
      .replace(/\{status\}/g, booking.status)
      .replace(/\{id\}/g, booking.id)
      .replace(/\{restaurant\}/g, "Zora Bila");
  };

  const sendStatusEmail = async (booking: any, newStatus: ReservationStatus) => {
    try {
      const adminEmail = getSetting("admin_notification_email", "");
      const blockKey = newStatus === "confirmed" ? "notify_customer_confirmed" : "notify_customer_cancelled";
      const subjectKey = newStatus === "confirmed" ? "notify_customer_confirmed_subject" : "notify_customer_cancelled_subject";
      const bodyKey = newStatus === "confirmed" ? "notify_customer_confirmed_body" : "notify_customer_cancelled_body";

      const isEnabled = getSettingBool(blockKey, true);
      if (!isEnabled) return;

      const updatedBooking = { ...booking, status: newStatus };
      const subject = replacePlaceholders(
        getSetting(subjectKey, `Your reservation has been ${newStatus}`),
        updatedBooking
      );
      const body = replacePlaceholders(
        getSetting(bodyKey, `Dear {name}, your reservation for {date} at {time} has been ${newStatus}.`),
        updatedBooking
      );

      await supabase.functions.invoke("send-email", {
        body: { to: booking.email, subject, body: body.replace(/\n/g, "<br>") },
      });

      if (adminEmail) {
        await supabase.functions.invoke("send-email", {
          body: {
            to: adminEmail,
            subject: `Reservation ${newStatus}: ${booking.name} - ${booking.date}`,
            body: `<p>Reservation for <strong>${booking.name}</strong> on ${booking.date} at ${booking.time} has been <strong>${newStatus}</strong>.</p>`,
          },
        });
      }
    } catch {
      // Don't block status update if email fails
    }
  };

  const updateStatus = useMutation({
    mutationFn: async ({ id, status, booking }: { id: string; status: ReservationStatus; booking: any }) => {
      const { error } = await supabase.from("reservations").update({ status }).eq("id", id);
      if (error) throw error;
      await sendStatusEmail(booking, status);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
      toast.success(`Reservation ${variables.status} and email sent.`);
    },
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
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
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
      {/* Filter Pills - horizontal scroll on mobile */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 -mx-1 px-1">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`shrink-0 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
              filter === f.key
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label}
            <span
              className={`ml-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] ${
                filter === f.key ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {counts[f.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Booking Cards */}
      <div className="space-y-3">
        {filteredBookings.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">No bookings found.</div>
        )}
        {filteredBookings.map((booking) => (
          <div key={booking.id} className="border border-border rounded-sm p-3 sm:p-5 space-y-3">
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-foreground text-base sm:text-lg truncate">{booking.name}</h3>
                  <span className="text-[10px] sm:text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-sm flex items-center gap-1 shrink-0">
                    <Users className="w-3 h-3" />
                    {booking.guests}
                  </span>
                </div>
              </div>
              <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest px-2 sm:px-3 py-1 rounded-sm shrink-0 ${statusColors[booking.status]}`}>
                {booking.status}
              </span>
            </div>

            {/* Details - stack on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-x-6 sm:gap-y-2 text-xs sm:text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-destructive shrink-0" />
                {formatDate(booking.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                {formatTime(booking.time)}
              </span>
              <span className="flex items-center gap-1.5 truncate">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{booking.email}</span>
              </span>
              {booking.phone && (
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  {booking.phone}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 pt-1">
              {booking.status !== "confirmed" && (
                <button
                  onClick={() => updateStatus.mutate({ id: booking.id, status: "confirmed", booking })}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-green-700/30 text-green-400 text-xs font-medium rounded-sm hover:bg-green-700/50 transition-colors"
                >
                  <CheckSquare className="w-3.5 h-3.5" />
                  Confirm
                </button>
              )}
              {booking.status !== "cancelled" && (
                <button
                  onClick={() => updateStatus.mutate({ id: booking.id, status: "cancelled", booking })}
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
