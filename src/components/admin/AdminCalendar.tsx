import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Calendar } from "@/components/ui/calendar";
import { X, Clock, Users, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { toast } from "sonner";

const AdminCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [modalOpen, setModalOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", time: "19:00", guests: 2, notes: "" });
  const queryClient = useQueryClient();

  const { data: bookings = [] } = useQuery({
    queryKey: ["reservations"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reservations")
        .select("*")
        .order("time", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  const createReservation = useMutation({
    mutationFn: async () => {
      if (!selectedDate) throw new Error("No date");
      const { error } = await supabase.from("reservations").insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        date: format(selectedDate, "yyyy-MM-dd"),
        time: formData.time,
        guests: formData.guests,
        notes: formData.notes || null,
        status: "confirmed",
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
      toast.success("Reservation created.");
      setShowForm(false);
      setFormData({ name: "", email: "", phone: "", time: "19:00", guests: 2, notes: "" });
    },
    onError: () => toast.error("Failed to create reservation."),
  });

  const bookingsByDate = useMemo(() => {
    const map: Record<string, typeof bookings> = {};
    bookings
      .filter((b) => b.status !== "cancelled")
      .forEach((b) => {
        if (!map[b.date]) map[b.date] = [];
        map[b.date].push(b);
      });
    return map;
  }, [bookings]);

  const bookedDates = useMemo(() => {
    return Object.keys(bookingsByDate).map((d) => new Date(d + "T00:00:00"));
  }, [bookingsByDate]);

  const handleDayClick = (day: Date | undefined) => {
    if (!day) return;
    setSelectedDate(day);
    setShowForm(false);
    setModalOpen(true);
  };

  const selectedDateStr = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";
  const selectedBookings = selectedDateStr ? (bookingsByDate[selectedDateStr] || []) : [];

  const formatTime = (timeStr: string) => {
    const [h, m] = timeStr.split(":");
    const hour = parseInt(h);
    const ampm = hour >= 12 ? "pm" : "am";
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${ampm}`;
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-600/20 text-yellow-500 border border-yellow-600/30",
    confirmed: "bg-green-600/20 text-green-500 border border-green-600/30",
    cancelled: "bg-red-600/20 text-red-500 border border-red-600/30",
  };

  const inputClass = "w-full bg-input border border-border/50 text-foreground px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors rounded-sm";

  return (
    <div>
      <div className="flex justify-center">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleDayClick}
          className={cn("p-3 pointer-events-auto")}
          modifiers={{ booked: bookedDates }}
          modifiersClassNames={{ booked: "relative" }}
          components={{
            DayContent: ({ date }) => {
              const dateStr = format(date, "yyyy-MM-dd");
              const count = bookingsByDate[dateStr]?.length || 0;
              return (
                <div className="relative flex flex-col items-center">
                  <span>{date.getDate()}</span>
                  {count > 0 && (
                    <span className="absolute -bottom-1 text-[9px] font-bold text-primary leading-none">
                      {count}
                    </span>
                  )}
                </div>
              );
            },
          }}
        />
      </div>

      <div className="flex items-center justify-center gap-4 mt-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-primary" />
          Has reservations
        </span>
      </div>

      {modalOpen && selectedDate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-card border border-border rounded-sm shadow-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-border shrink-0">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {format(selectedDate, "EEEE, MMMM d, yyyy")}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {selectedBookings.length} reservation{selectedBookings.length !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={() => { setModalOpen(false); setShowForm(false); }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              {selectedBookings.length === 0 && !showForm && (
                <p className="text-center text-muted-foreground text-sm py-4">
                  No reservations for this day.
                </p>
              )}
              {selectedBookings.length > 0 && (
                <div className="space-y-3">
                  {selectedBookings.map((booking) => (
                    <div key={booking.id} className="border border-border rounded-sm p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-foreground text-sm truncate">{booking.name}</span>
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm shrink-0 ${statusColors[booking.status]}`}>
                          {booking.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatTime(booking.time)}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{booking.guests} guest{booking.guests !== 1 ? "s" : ""}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showForm ? (
                <div className="border border-primary/30 rounded-sm p-3 space-y-3">
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">New Reservation</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs text-muted-foreground mb-1">Name *</label>
                      <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs text-muted-foreground mb-1">Email *</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1">Phone</label>
                      <input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1">Guests</label>
                      <input type="number" min={1} max={20} value={formData.guests} onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 1 })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1">Time *</label>
                      <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1">Notes</label>
                      <input value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} className={inputClass} />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => setShowForm(false)}
                      className="px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        if (!formData.name || !formData.email || !formData.time) {
                          toast.error("Name, email, and time are required.");
                          return;
                        }
                        createReservation.mutate();
                      }}
                      disabled={createReservation.isPending}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                      {createReservation.isPending ? "Creating..." : "Create"}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-border rounded-sm text-xs text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Reservation
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCalendar;
