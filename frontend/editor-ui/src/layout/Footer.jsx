import { Clock3, Minus, Plus } from "lucide-react";
export function Footer({ editor, zoom, setZoom }) {
  const text = editor.getText({ blockSeparator: "\n" });
  const words = text.match(/\S+/g)?.length || 0;
  return (
    <footer>
      <span>{words} words</span>·
      <span>{Array.from(text).length} characters</span>
      <span className="time">
        <Clock3 />
        {Math.ceil(words / 200)} min read
      </span>
      <div className="zoom">
        <button
          aria-label="Zoom out"
          disabled={zoom <= 70}
          onClick={() => setZoom(zoom - 10)}
        >
          <Minus />
        </button>
        <button title="Reset zoom" onClick={() => setZoom(100)}>
          {zoom}%
        </button>
        <button
          aria-label="Zoom in"
          disabled={zoom >= 160}
          onClick={() => setZoom(zoom + 10)}
        >
          <Plus />
        </button>
      </div>
    </footer>
  );
}
