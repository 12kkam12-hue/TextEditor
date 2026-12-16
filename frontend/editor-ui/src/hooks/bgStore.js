const DB = "editor-media";
const STORE = "files";
const KEY = "bg";

function open() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

async function run(mode, fn) {
  const db = await open();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => res(req.result);
    tx.onerror = () => rej(tx.error);
  });
}

export const saveMedia = (file) => run("readwrite", (s) => s.put(file, KEY));
export const loadMedia = () => run("readonly", (s) => s.get(KEY));
export const clearMedia = () => run("readwrite", (s) => s.delete(KEY)); 