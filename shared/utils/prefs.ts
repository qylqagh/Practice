export const PREFS_KEY = 'wf_items_per_page'
type StorageLike = { getItem(k: string): string | null; setItem(k: string, v: string): void } | null
export const loadPrefs = (s: StorageLike): number => {
  const v = s?.getItem(PREFS_KEY)
  const n = Number(v)
  return v && n > 0 ? n : 6
}
export const savePrefs = (s: StorageLike, n: number) => { s?.setItem(PREFS_KEY, String(n)) }
