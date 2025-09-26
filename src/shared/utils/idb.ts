import { get as idbGet, set as idbSet, createStore } from "idb-keyval";

type Cached<T> = { ts: number; data: T };

// Lazily create a dedicated store so SSR/module eval order doesn't break it
let store: ReturnType<typeof createStore> | null = null;
function getStore() {
  if (store) return store;
  if (typeof window !== "undefined" && "indexedDB" in window) {
    store = createStore("app-cache", "crypto");
  }
  return store;
}

export async function getCache<T>(key: string): Promise<Cached<T> | null> {
  try {
    const s = getStore();
    if (!s) return null;
    const r = await idbGet(key, s) as Cached<T> | undefined;
    return r ?? null;
  } catch (e) {
    console.warn("idb get error", e);
    return null;
  }
}

export async function setCache<T>(key: string, data: T) {
  try {
    const s = getStore();
    if (!s) return;
    await idbSet(key, { ts: Date.now(), data }, s);
  } catch (e) {
    console.warn("idb set error", e);
  }
}