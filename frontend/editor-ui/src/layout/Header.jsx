import {
  Feather,
  CheckCheck,
  Download,
  Search,
  Settings2,
  FilePlus2,
  Image,
  Trash2,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState, useRef } from "react";
import { BackgroundPicker } from "../components/BackgroundPicker";
import { useTheme } from "../hooks/useTheme";

export function Header({
  editor,
  name,
  setName,
  saved,
  download,
  cover,
  setCover,
  bgApi,
  reset,
}) {
  const { theme, setTheme, themes } = useTheme("light");
  const [query, change] = useState("");
  const search = useRef(null);
  function find(back) {
    if (!query) return;
    const hits = [];
    editor.state.doc.descendants((node, pos) => {
      if (!node.isTextblock) return;
      const value = node.textBetween(0, node.content.size, "", "\n");
      const regex = new RegExp(
        query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "gi",
      );
      for (const m of value.matchAll(regex)) hits.push(pos + 1 + m.index);
    });
    const { from, to } = editor.state.selection;
    const start = back
      ? hits.reverse().find((n) => n < from)
      : hits.find((n) => n >= to);
    const at = start ?? hits[0];
    if (!at) return alert("No matches found.");
    editor
      .chain()
      .focus()
      .setTextSelection({ from: at, to: at + query.length })
      .scrollIntoView()
      .run();
  }
  return (
    <header>
      <div className="brand">
        <b>
          <Feather />
        </b>
        Quill
      </div>
      <i />
      <input
        className="name"
        aria-label="Document name"
        value={name}
        placeholder="Untitled"
        onChange={(ev) => setName(ev.target.value)}
      />
      <span className="status" role="status">
        {saved ? (
          <>
            <CheckCheck /> Saved locally
          </>
        ) : (
          "Unsaved"
        )}
      </span>
      <button
        title="New document"
        aria-label="New document"
        onClick={() => reset(true)}
      >
        <FilePlus2 />
      </button>
      <button title="Find" aria-label="Find" popoverTarget="find">
        <Search />
      </button>
      <button title="Settings" aria-label="Settings" popoverTarget="settings">
        <Settings2 />
      </button>
      <button
        aria-label="Export TXT"
        className="save"
        onClick={download}
        title="Download plain text (Ctrl+S)"
      >
        <Download />
        <span>Export TXT</span>
      </button>
      <div
        id="find"
        popover="manual"
        ref={search}
        onToggle={(ev) => {
          if (ev.newState === "open")
            search.current?.querySelector("input").focus();
        }}
      >
        <input
          placeholder="Find in document"
          aria-label="Find in document"
          value={query}
          onChange={(ev) => change(ev.target.value)}
          onKeyDown={(ev) => {
            if (ev.key === "Enter") find(ev.shiftKey);
            if (ev.key === "Escape") search.current.hidePopover();
          }}
        />
        <button aria-label="Previous match" onClick={() => find(true)}>
          <ChevronUp />
        </button>
        <button aria-label="Next match" onClick={() => find(false)}>
          <ChevronDown />
        </button>
        <button aria-label="Close search" popoverTarget="find">
          <X />
        </button>
      </div>
      <div id="settings" popover="auto">
        <label>
          Theme{" "}
          <select value={theme} onChange={(ev) => setTheme(ev.target.value)}>
            {themes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <button onClick={() => setCover(!cover)}>
          <Image />
          {cover ? "Hide" : "Show"} cover
        </button>
        <BackgroundPicker api={bgApi} />
        <button onClick={() => reset(false)}>
          <Trash2 />
          Clear text
        </button>
      </div>
    </header>
  );
}
