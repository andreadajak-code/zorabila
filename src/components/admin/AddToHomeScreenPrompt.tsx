import { useState, useEffect } from "react";
import { X, Smartphone } from "lucide-react";

const STORAGE_KEY = "admin_aths_dismissed";

const AddToHomeScreenPrompt = () => {
  const [show, setShow] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "true") return;
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShow(true);
    };
    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleDismiss = () => setShow(false);

  const handleDontAskAgain = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setShow(false);
  };

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        localStorage.setItem(STORAGE_KEY, "true");
      }
      setDeferredPrompt(null);
    }
    setShow(false);
  };

  if (!show || !deferredPrompt) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-card border border-border rounded-sm p-6 space-y-4 shadow-2xl">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground tracking-wide">
                Install Dashboard
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Quick access from your home screen
              </p>
            </div>
          </div>
          <button onClick={handleDismiss} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          Add the dashboard to your home screen for instant access — no app store needed.
        </p>

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleInstall}
            className="flex-1 text-xs font-medium uppercase tracking-widest border border-primary text-primary px-4 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Install
          </button>
          <button
            onClick={handleDontAskAgain}
            className="flex-1 text-xs text-muted-foreground hover:text-foreground transition-colors py-2.5 tracking-wide"
          >
            Don't ask again
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToHomeScreenPrompt;