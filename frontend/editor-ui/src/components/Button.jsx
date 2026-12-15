export function Button({
  children,
  onClick,
  variant = "ghost",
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
    primary: "bg-accent text-white border-accent",
    ghost: "bg-surface text-text border-border hover:border-accent/60",
    danger: "bg-surface text-text border-border hover:border-red-500/70",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={`${baseStyles} ${variants[variant] || variants.ghost} ${className}`}
    >
      {/* طبقة الإضاءة اللي بتتحرك مع الماوس */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(90px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--accent) 28%, transparent), transparent 70%)",
        }}
      />

      {/* المحتوى فوق طبقة الإضاءة */}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}