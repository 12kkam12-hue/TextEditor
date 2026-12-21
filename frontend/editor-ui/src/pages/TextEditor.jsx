import { useState, useEffect } from "react";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import { Header } from "../layout/Header";
import { Editor } from "../layout/Editor";
import { Footer } from "../layout/Footer";

const key = "quill.draft.v1";
const sample = {
  name: "Kyoto Journal",
  cover: true,
  content: `<h1>A quiet morning in Kyoto</h1>
<p>The city was still asleep when I stepped outside. A thin veil of mist hung over the hills, and the first light of day turned the rooftops a soft shade of gold.</p>
<p>I followed the narrow path along the <strong>Kamo River</strong>, past shuttered tea houses and a lone fisherman casting his line. For once, I had <mark>nowhere to be</mark> and no reason to hurry.</p>
<h2>Things I want to remember</h2>
<ul><li>The sound of bicycle bells drifting across the water</li><li>Warm matcha in a small ceramic cup</li><li>The scent of cedar after last night’s rain</li></ul>
<blockquote>The best part of the day was the hour I hadn’t planned.</blockquote>`,
};
function initial() {
  try {
    return JSON.parse(localStorage.getItem(key)) || sample;
  } catch {
    return sample;
  }
}
export function TextEditor({ bgApi }) {
  const [draft] = useState(initial);
  const [name, setName] = useState(draft.name);
  const [cover, setCover] = useState(draft.cover);
  const [saved, setSaved] = useState(true);
  const [focus, setFocus] = useState(false);
  const [zoom, setZoom] = useState(100);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      Highlight,
      TextAlign.configure({ types: ["paragraph", "heading"] }),
    ],
    content: draft.content,
    textDirection: "auto",
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-label": "Document",
        "aria-multiline": "true",
      },
    },
    shouldRerenderOnTransaction: true,
  });
  useEffect(() => {
    if (!editor) return;
    function save() {
      try {
        localStorage.setItem(
          key,
          JSON.stringify({ name, cover, content: editor.getJSON() }),
        );
        setSaved(true);
      } catch {
        setSaved(false);
      }
    }
    save();
    editor.on("update", save);
    return () => {
      editor.off("update", save);
    };
  }, [editor, name, cover]);
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([editor.getText()], { type: "text/plain;charset=utf-8" }),
    );
    a.download = (name.trim() || "Untitled") + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function reset(fresh) {
    if (
      !editor.isEmpty &&
      !confirm(
        "Replace the current local draft? Export first to keep a text copy.",
      )
    )
      return;
    editor.commands.clearContent();
    if (fresh) {
      editor.commands.setParagraph();
      setName("Untitled");
      setCover(false);
    }
    editor.commands.focus();
  }
  if (!editor) return null;
  return (
    <div
      className={focus ? "focused" : ""}
      style={{ "--zoom": zoom / 100 }}
      onKeyDown={(ev) => {
        if (ev.key === "Escape") {
          setFocus(false);
          document.querySelector("#find")?.hidePopover();
        }
        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "s") {
          ev.preventDefault();
          download();
        }
      }}
    >
      <Header
        {...{
          editor,
          name,
          setName,
          saved,
          download,
          cover,
          setCover,
          bgApi,
          reset,
        }}
      />
      <main>
        <Editor {...{ editor, cover, focus, setFocus }} />
      </main>
      <Footer {...{ editor, zoom, setZoom }} />
    </div>
  );
}
