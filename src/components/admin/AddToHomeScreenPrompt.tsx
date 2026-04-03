import { useState, useEffect } from "react";
import { X, Smartphone } from "lucide-react";

const STORAGE_KEY = "admin_aths_dismissed";

const AddToHomeScreenPrompt = () => {
  const [show, setShow] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Don't show if already dismissed permanently
    if (localStorage.getItem(STORAGE_KEY) === "true") return;

    // Don't show if already in standalone mode
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    // Listen for the native install prompt (Chrome/Android)
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);

    // Show the prompt after a short delay
    const timer = setTimeout(() => setShow(true), 1500);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      clearTimeout(timer);
    };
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

  if (!show) return null;

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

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
                Add Dashboard Shortcut
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Quick access from your phone
              </p>
            </div>
          </div>
          <button onClick={handleDismiss} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {isIOS ? (
          <div className="text-xs text-muted-foreground space-y-1.5 bg-muted/30 border border-border/50 rounded-sm p-3">
            <p>To add this dashboard to your home screen:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Tap the <strong>Share</strong> button in Safari</li>
              <li>Scroll down and tap <strong>Add to Home Screen</strong></li>
              <li>Tap <strong>Add</strong></li>
            </ol>
          </div>
        ) : deferredPrompt ? (
          <p className="text-xs text-muted-foreground">
            Install the dashboard as an app for instant access — no app store needed.
          </p>
        ) : (
          <div className="text-xs text-muted-foreground space-y-1.5 bg-muted/30 border border-border/50 rounded-sm p-3">
            <p>To add this dashboard to your home screen:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Tap the <strong>menu (⋮)</strong> in your browser</li>
              <li>Select <strong>Add to Home Screen</strong> or <strong>Install App</strong></li>
            </ol>
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          {deferredPrompt && !isIOS && (
            <button
              onClick={handleInstall}
              className="flex-1 text-xs font-medium uppercase tracking-widest border border-primary text-primary px-4 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Install
            </button>
          )}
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
