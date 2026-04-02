import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AdminBookings from "@/components/admin/AdminBookings";
import AdminSettings from "@/components/admin/AdminSettings";
import AdminLogin from "@/components/admin/AdminLogin";
import { Calendar, Settings, LogOut } from "lucide-react";
import type { Session } from "@supabase/supabase-js";

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<"bookings" | "settings">("bookings");
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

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

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-foreground/50">Loading...</div>;
  }

  if (!session) {
    return <AdminLogin onLogin={() => {}} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageHero title="Rezervacije Admin" backgroundImage="/images/about-hero.png" />

      <section className="py-12 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-sm p-6 md:p-8">
            {/* Tabs */}
            <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
              <div className="flex gap-6">
                <button
                  onClick={() => setActiveTab("bookings")}
                  className={`flex items-center gap-2 text-sm font-medium tracking-wider transition-colors pb-1 ${
                    activeTab === "bookings"
                      ? "text-primary border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  Bookings
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`flex items-center gap-2 text-sm font-medium tracking-wider transition-colors pb-1 ${
                    activeTab === "settings"
                      ? "text-primary border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>

            {activeTab === "bookings" && <AdminBookings />}
            {activeTab === "settings" && <AdminSettings />}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdminPage;
