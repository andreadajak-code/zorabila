import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import AdminBookings from "@/components/admin/AdminBookings";
import AdminSettings from "@/components/admin/AdminSettings";
import AdminCalendar from "@/components/admin/AdminCalendar";
import AdminStudio from "@/components/admin/studio/AdminStudio";
import AdminLogin from "@/components/admin/AdminLogin";
import AddToHomeScreenPrompt from "@/components/admin/AddToHomeScreenPrompt";
import LoadingScreen from "@/components/LoadingScreen";
import { Calendar, CalendarDays, Settings, LogOut, Clapperboard } from "lucide-react";
import { useRealtimeNotifications } from "@/hooks/useRealtimeNotifications";
import { usePushSubscription } from "@/hooks/usePushSubscription";
import type { Session } from "@supabase/supabase-js";

// Detect installed PWA (standalone display mode)
const isStandalone = () => {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    // iOS Safari
    (window.navigator as any).standalone === true
  );
};

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<"bookings" | "calendar" | "studio" | "settings">("bookings");
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  // Hold the splash longer when launched from the home screen icon so the shine animation is visible
  const [splashHold, setSplashHold] = useState(isStandalone());

  // Realtime notifications for new reservations
  useRealtimeNotifications();

  // Register push subscription for background notifications
  usePushSubscription();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Minimum splash duration when launched as an installed app (~1.6s for one full shine sweep)
  useEffect(() => {
    if (!splashHold) return;
    const t = setTimeout(() => setSplashHold(false), 1600);
    return () => clearTimeout(t);
  }, [splashHold]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  if (loading || splashHold) {
    return <LoadingScreen label="Zora Bila" />;
  }

  if (!session) {
    return <AdminLogin onLogin={() => {}} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AddToHomeScreenPrompt />
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 flex items-center justify-between h-12">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-foreground/70 uppercase">
            Zora Bila Admin
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      <section className="py-6 sm:py-10 px-3 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-sm p-3 sm:p-6 md:p-8">
            {/* Tabs */}
            <div className="flex items-center gap-1 border-b border-border pb-3 mb-5 overflow-x-auto">
              <button
                onClick={() => setActiveTab("bookings")}
                className={`flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium tracking-wider transition-colors px-3 py-2 rounded-t-sm ${
                  activeTab === "bookings"
                    ? "text-primary bg-primary/10 border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Calendar className="w-4 h-4" />
              <span>Bookings</span>
              </button>
              <button
                onClick={() => setActiveTab("calendar")}
                className={`flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium tracking-wider transition-colors px-3 py-2 rounded-t-sm ${
                  activeTab === "calendar"
                    ? "text-primary bg-primary/10 border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <CalendarDays className="w-4 h-4" />
                <span>Calendar</span>
              </button>
              <button
                onClick={() => setActiveTab("studio")}
                className={`flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium tracking-wider transition-colors px-3 py-2 rounded-t-sm ${
                  activeTab === "studio"
                    ? "text-primary bg-primary/10 border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Clapperboard className="w-4 h-4" />
                <span>Studio</span>
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium tracking-wider transition-colors px-3 py-2 rounded-t-sm ${
                  activeTab === "settings"
                    ? "text-primary bg-primary/10 border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>
            </div>

            {activeTab === "bookings" && <AdminBookings />}
            {activeTab === "calendar" && <AdminCalendar />}
            {activeTab === "studio" && <AdminStudio />}
            {activeTab === "settings" && <AdminSettings />}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminPage;
