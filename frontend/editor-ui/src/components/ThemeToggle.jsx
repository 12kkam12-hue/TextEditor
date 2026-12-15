import { Palette } from "lucide-react";

export function ThemeToggle({ theme, setTheme, themes }) {
  const currentTheme = themes.find((t) => t.id === theme) || themes[0];

  const handleCycleTheme = () => {
    const currentIndex = themes.findIndex((t) => t.id === currentTheme.id);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme.id);
  };

  return (
    <button
      type="button"
      onClick={handleCycleTheme}
      title={`Theme: ${currentTheme.label} (click to switch)`}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm bg-surface text-text border border-border hover:border-accent transition-all duration-200 cursor-pointer active:scale-95"
    >
      <Palette className="w-4 h-4 text-accent" />
      <span
        className="w-2.5 h-2.5 rounded-full border border-border"
        style={{ backgroundColor: currentTheme.color }}
      />
      <span>{currentTheme.label}</span>
    </button>
  );
}   