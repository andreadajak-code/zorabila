import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AdminBookings from "@/components/admin/AdminBookings";
import AdminSettings from "@/components/admin/AdminSettings";
import { Calendar, Settings } from "lucide-react";

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<"bookings" | "settings">("bookings");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageHero title="Rezervacije Admin" backgroundImage="/images/about-hero.png" />

      <section className="py-12 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-sm p-6 md:p-8">
            {/* Tabs */}
            <div className="flex gap-6 border-b border-border pb-4 mb-6">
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
