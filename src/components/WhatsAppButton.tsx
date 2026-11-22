import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";

const WhatsAppButton = () => {
  const { pathname } = useLocation();
  const { data: phoneNumber } = useQuery({
    queryKey: ["reservation_settings", "whatsapp_phone"],
    queryFn: async () => {
      const { data } = await supabase
        .from("reservation_settings")
        .select("value")
        .eq("key", "whatsapp_phone")
        .maybeSingle();
      const val = data?.value;
      return typeof val === "string" ? val : "+385992920919";
    },
  });

  const phone = (phoneNumber || "+385992920919").replace(/[\s\-\(\)]/g, "");
  const url = `https://wa.me/${phone.replace("+", "")}`;

  // Public pages only — it would cover the dashboard controls
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.924 15.924 0 0016.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.35 22.616c-.392 1.104-1.942 2.02-3.178 2.288-.846.18-1.95.324-5.67-1.218-4.762-1.972-7.826-6.81-8.064-7.126-.23-.316-1.886-2.512-1.886-4.792s1.194-3.4 1.618-3.866c.424-.466.924-.582 1.232-.582.308 0 .616.002.886.016.284.014.666-.108 1.042.794.392.94 1.328 3.244 1.444 3.478.116.234.194.508.038.816-.154.316-.232.512-.462.79-.23.278-.486.62-.694.832-.23.234-.47.488-.202.958.27.466 1.198 1.974 2.572 3.196 1.766 1.572 3.254 2.058 3.718 2.29.466.232.736.194 1.006-.116.278-.316 1.178-1.372 1.492-1.844.308-.466.622-.39 1.05-.234.424.154 2.726 1.286 3.192 1.52.466.234.776.348.892.542.116.194.116 1.124-.276 2.228z"/>
      </svg>
    </a>
  );
};

export default WhatsAppButton;
