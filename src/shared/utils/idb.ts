import { get as idbGet, set as idbSet } from "idb-keyval";

type Cached<T> = { ts: number; data: T };

export async function getCache<T>(key: string): Promise<Cached<T> | null> {
  try {
    const r = await idbGet(key) as Cached<T> | undefined;
    return r ?? null;
  } catch (e) {
    console.warn("idb get error", e);
    return null;
  }
}

export async function setCache<T>(key: string, data: T) {
  try {
    await idbSet(key, { ts: Date.now(), data });
  } catch (e) {
    console.warn("idb set error", e);
  }
}