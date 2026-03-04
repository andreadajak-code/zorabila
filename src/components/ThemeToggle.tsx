import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    if (isLight) {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [isLight]);

  return (
    <button
      onClick={() => setIsLight(!isLight)}
      className="fixed top-[72px] md:top-6 right-4 md:right-6 z-50 p-2 rounded-full border border-gold/30 bg-background/80 backdrop-blur-sm text-gold hover:bg-gold/10 transition-colors"
      aria-label="Toggle theme"
    >
      {isLight ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
};

export default ThemeToggle;
