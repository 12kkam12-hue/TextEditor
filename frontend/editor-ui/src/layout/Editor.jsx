import { editor } from "../data/massages/en.json";
const editorMessages = editor;
export const Editor = () => {
    return (
        <main className="flex-1 w-full flex flex-col px-4 py-6">
            <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col rounded-lg bg-surface/60 backdrop-blur-md border border-border overflow-hidden animate-rise transition-shadow focus-within:shadow-[0_0_40px_color-mix(in_srgb,var(--accent)_25%,transparent)]">
                {/* شريط علوي خفيف جدًا فوق منطقة الكتابة (اختياري للمنظر) */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-border/70 text-xs text-muted">
                    <span>{editorMessages.FileName}</span>
                    <span>Markdown / Plain Text</span>
                </div>

                <textarea
                    placeholder={editorMessages.Placeholder}
                    spellCheck={false}
                    className="flex-1 w-full resize-none bg-transparent text-text placeholder:text-muted/60 p-6 font-mono text-sm leading-7 focus:outline-none"
                />
            </div>
        </main>
    );
};