import { trackMouse } from "../hooks/mouseGlow";
export function Button({
  children,
  onClick,
  variant = "ghost",
  shortcut = "",
  iconClassName = "",
  className = "",
}) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  const baseStyles =
    "group relative overflow-hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm border transition-all duration-200 cursor-pointer active:scale-95";

  const variants = {
    primary:
      "bg-accent text-white border-accent hover:shadow-[0_0_16px_color-mix(in_srgb,var(--accent)_35%,transparent)]",
    ghost:
      "bg-surface text-text border-border hover:border-accent/60 hover:-translate-y-0.5 hover:shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_20%,transparent)]",
    danger:
      "bg-surface text-text border-border hover:border-red-500/70 hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(239,68,68,0.22)]",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={trackMouse}
      className={`${baseStyles} ${variants[variant] || variants.ghost} ${className}`}
    >
      {/* إضاءة تتبع حركة الماوس */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(90px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--accent) 28%, transparent), transparent 70%)",
        }}
      />

      <span className="relative z-10 inline-flex items-center gap-2">
        <span className={`inline-flex items-center transition-transform duration-200 ${iconClassName}`}>
          {children}
        </span>

        {shortcut && (
          <kbd className="hidden sm:inline-block text-[11px] px-1.5 py-0.5 rounded bg-bg/60 text-muted border border-border/70 opacity-75 group-hover:opacity-100 transition-opacity">
            {shortcut}
          </kbd>
        )}
      </span>
    </button>
  );
}