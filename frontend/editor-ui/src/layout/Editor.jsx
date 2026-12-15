import { editor } from "../data/massages/en.json";
import { trackMouse } from "../hooks/mouseGlow";

const editorMessages = editor;

export const Editor = () => {
  return (
    <main className="flex-1 w-full flex flex-col px-4 py-6">
      <div
        onMouseMove={trackMouse}
        className="group relative flex-1 w-full max-w-4xl mx-auto flex flex-col rounded-lg bg-surface/60 backdrop-blur-md border border-border overflow-hidden animate-rise transition-shadow duration-300 focus-within:shadow-[0_0_40px_color-mix(in_srgb,var(--accent)_25%,transparent)]"
      >
        {/* إضاءة تتبع الماوس */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between px-4 py-2 border-b border-border/70 text-xs text-muted">
          <span>{editorMessages.FileName}</span>
          <span>Markdown / Plain Text</span>
        </div>

        <textarea
          placeholder={editorMessages.Placeholder}
          spellCheck={false}
          className="relative z-10 flex-1 w-full resize-none bg-transparent text-text placeholder:text-muted/60 p-6 font-mono text-sm leading-7 focus:outline-none"
        />
      </div>
    </main>
  );
};