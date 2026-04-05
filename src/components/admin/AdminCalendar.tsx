import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Calendar } from "@/components/ui/calendar";
import { X, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const AdminCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [modalOpen, setModalOpen] = useState(false);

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

  // Group bookings by date (only non-cancelled)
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

  // Dates that have bookings (for calendar styling)
  const bookedDates = useMemo(() => {
    return Object.keys(bookingsByDate).map((d) => new Date(d + "T00:00:00"));
  }, [bookingsByDate]);

  const handleDayClick = (day: Date | undefined) => {
    if (!day) return;
    setSelectedDate(day);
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

  return (
    <div>
      <div className="flex justify-center">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleDayClick}
          className={cn("p-3 pointer-events-auto")}
          modifiers={{ booked: bookedDates }}
          modifiersClassNames={{
            booked: "relative",
          }}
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

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-primary" />
          Has reservations
        </span>
      </div>

      {/* Day Detail Modal */}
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
                onClick={() => setModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto">
              {selectedBookings.length === 0 ? (
                <p className="text-center text-muted-foreground text-sm py-8">
                  No reservations for this day.
                </p>
              ) : (
                <div className="space-y-3">
                  {selectedBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="border border-border rounded-sm p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-foreground text-sm truncate">
                          {booking.name}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm shrink-0 ${statusColors[booking.status]}`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatTime(booking.time)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {booking.guests} guest{booking.guests !== 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCalendar;
