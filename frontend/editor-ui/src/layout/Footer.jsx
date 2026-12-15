export const Footer = () => {
  return (
    <footer className="w-full flex flex-wrap items-center justify-between gap-4 px-4 py-2 bg-surface border-t border-border text-xs text-muted select-none">
      {/* يسار الشريط: عدد الكلمات + السطر والعمود */}
      <div className="flex items-center gap-2 font-mono">
        <span>66 words</span>
        <span aria-hidden="true">·</span>
        <span>Ln 1, Col 1</span>
      </div>

      {/* يمين الشريط: عدد الحروف + الترميز */}
      <div className="flex items-center gap-3 font-mono">
        <span>439 chars</span>
        <span className="px-1.5 py-0.5 rounded bg-bg border border-border/70 text-[11px] text-text/80">
          UTF-8
        </span>
      </div>
    </footer>
  );
};