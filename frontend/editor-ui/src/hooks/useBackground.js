import { useEffect, useState } from "react";
import { saveMedia, loadMedia, clearMedia } from "./bgStore";

const KEY = "editor-bg";

const DEFAULTS = { dim: 0.55, blur: 0, panelBlur: 12 };

const kindOf = (file) => (file.type.startsWith("video") ? "video" : "image");

export function useBackground() {
  const [settings, setSettings] = useState(() => {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) };
    } catch {
      return DEFAULTS;
    }
  });
  const [media, setMedia] = useState({ src: "", kind: "" });

  // تحميل الملف المحفوظ أول ما الصفحة تفتح
  useEffect(() => {
    let cancelled = false;
    let url = "";
    loadMedia()
      .then((file) => {
        if (cancelled || !file) return;
        url = URL.createObjectURL(file);
        setMedia({ src: url, kind: kindOf(file) });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {
      /* session only */
    }
    document.documentElement.style.setProperty(
      "--panel-blur",
      `${settings.panelBlur}px`,
    );
  }, [settings]);

  const setFile = async (file) => {
    if (!file) return;
    await saveMedia(file).catch(() => {});
    if (media.src) URL.revokeObjectURL(media.src);
    setMedia({ src: URL.createObjectURL(file), kind: kindOf(file) });
  };

  const clear = async () => {
    await clearMedia().catch(() => {});
    if (media.src) URL.revokeObjectURL(media.src);
    setMedia({ src: "", kind: "" });
  };

  return {
    bg: { ...settings, ...media },
    setFile,
    clear,
    setDim: (dim) => setSettings((s) => ({ ...s, dim })),
    setBlur: (blur) => setSettings((s) => ({ ...s, blur })),
    setPanelBlur: (panelBlur) => setSettings((s) => ({ ...s, panelBlur })),
  };
}
