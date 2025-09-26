import { useState, useEffect } from "react";
import { Palette, Sun, Moon } from "lucide-react";

const ColorTheme = () => {
  const [currentTheme, setCurrentTheme] = useState("blue");
  
  const themes = [
    {
      name: "blue",
      label: "آبی",
      primary: "221.2 83.2% 53.3%",
      primaryGlow: "221.2 83.2% 63.3%",
      primarySoft: "221.2 83.2% 97%"
    },
    {
      name: "purple",
      label: "بنفش",
      primary: "262.1 83.3% 57.8%",
      primaryGlow: "262.1 83.3% 67.8%",
      primarySoft: "262.1 83.3% 97%"
    },
    {
      name: "green",
      label: "سبز",
      primary: "142.1 76.2% 36.3%",
      primaryGlow: "142.1 76.2% 46.3%",
      primarySoft: "142.1 76.2% 97%"
    },
    {
      name: "orange",
      label: "نارنجی",
      primary: "25 95% 53%",
      primaryGlow: "25 95% 63%",
      primarySoft: "25 95% 97%"
    }
  ];

  const applyTheme = (theme: typeof themes[0]) => {
    const root = document.documentElement;
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--primary-glow', theme.primaryGlow);
    root.style.setProperty('--primary-soft', theme.primarySoft);
    root.style.setProperty('--ring', theme.primary);
    setCurrentTheme(theme.name);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-background/80 backdrop-blur-sm border border-border rounded-2xl p-4 shadow-beautiful">
        <div className="flex items-center gap-3 mb-3">
          <Palette className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold">تم رنگی</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {themes.map((theme) => (
            <button
              key={theme.name}
              onClick={() => applyTheme(theme)}
              className={`p-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                currentTheme === theme.name
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorTheme;