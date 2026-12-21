import { useRef, useState } from "react";
import { ImageIcon, Upload, Trash2 } from "lucide-react";
import { Button } from "./Button";

export function BackgroundPicker({ api }) {
  const [open, setOpen] = useState(false);
  const fileRef = useRef(null);
  const { bg, setFile, clear, setDim, setBlur, setPanelBlur } = api;
  return (
    <div className="relative">
      <Button onClick={() => setOpen((o) => !o)}>
        <ImageIcon className="w-4 h-4 text-accent" />
        <span>Background</span>
      </Button>

      {open && (
        <div className="mt-2 w-full z-30 rounded-lg border border-border bg-surface/90 backdrop-blur-md p-3 shadow-2xl animate-rise space-y-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/*,video/mp4,video/webm"
            hidden
            onChange={(e) => {
              setFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <label>
            Dim background
            <input
              className="w-full"
              type="range"
              min="0"
              max="1"
              step=".05"
              value={bg.dim}
              onChange={(e) => setDim(+e.target.value)}
            />
          </label>
          <div className="flex gap-2">
            <Button
              onClick={() => fileRef.current?.click()}
              className="flex-1 justify-center"
            >
              <Upload className="w-4 h-4" /> Upload
            </Button>
            {bg.src && (
              <Button variant="danger" onClick={clear}>
                <span className="sr-only">Remove background</span>
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>

          <label className="block text-xs text-muted">
            Editor blur ({bg.panelBlur}px)
            <input
              type="range"
              min="0"
              max="40"
              step="1"
              value={bg.panelBlur}
              onChange={(e) => setPanelBlur(+e.target.value)}
              className="w-full accent-[var(--accent)]"
            />
          </label>

          <label className="block text-xs text-muted">
            Blur ({bg.blur}px)
            <input
              type="range"
              min="0"
              max="20"
              step="1"
              value={bg.blur}
              onChange={(e) => setBlur(+e.target.value)}
              className="w-full accent-[var(--accent)]"
            />
          </label>
        </div>
      )}
    </div>
  );
}
