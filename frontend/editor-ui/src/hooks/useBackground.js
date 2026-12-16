import { useEffect, useState } from "react";

const KEY = "editor-bg";
const DEFAULTS = { image: "", dim: 0.75, blur: 0 };

function fileToDataUrl(file, maxW = 1920) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const c = document.createElement("canvas");
      c.width = img.width * scale;
      c.height = img.height * scale;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export function useBackground() {
  const [bg, setBg] = useState(() => {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) };
    } catch {
      return DEFAULTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(bg));
    } catch {
      /* المساحة ممتلئة: الصورة هتفضل لحد ما تقفل الصفحة */
    }
  }, [bg]);

  const setImageFromFile = async (file) => {
    if (!file) return;
    const image = await fileToDataUrl(file);
    setBg((b) => ({ ...b, image }));
  };

  return {
    bg,
    setImageFromFile,
    clearImage: () => setBg((b) => ({ ...b, image: "" })),
    setDim: (dim) => setBg((b) => ({ ...b, dim })),
    setBlur: (blur) => setBg((b) => ({ ...b, blur })),
  };
}