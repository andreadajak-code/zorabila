import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export function useRealtimeNotifications() {
  const permissionGranted = useRef(false);

  useEffect(() => {
    // Request notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then((perm) => {
        permissionGranted.current = perm === "granted";
      });
    } else if ("Notification" in window) {
      permissionGranted.current = Notification.permission === "granted";
    }

    const channel = supabase
      .channel("admin-reservations")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "reservations",
        },
        (payload) => {
          const r = payload.new as any;
          const title = "New Reservation";
          const body = `${r.name} — ${r.guests} guest${r.guests > 1 ? "s" : ""} on ${r.date} at ${r.time}`;

          // In-app toast
          toast.info(title, { description: body, duration: 8000 });

          // Browser notification (works even if tab is in background)
          if (permissionGranted.current && "Notification" in window) {
            try {
              new Notification(title, {
                body,
                icon: "/placeholder.svg",
                tag: `reservation-${r.id}`,
              });
            } catch {
              // Silent fail on environments that don't support it
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
}
