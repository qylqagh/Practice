import { describe, it, expect } from 'vitest'
import { loadPrefs, savePrefs, PREFS_KEY } from '../../shared/utils/prefs'
describe('prefs persistence', () => {
  it('defaults to 6 when empty', () => expect(loadPrefs({ getItem: () => null, setItem: () => {} })).toBe(6))
  it('reads saved value', () => expect(loadPrefs({ getItem: () => '12', setItem: () => {} })).toBe(12))
  it('saves value', () => { const store: Record<string, string> = {}; savePrefs({ getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v } }, 12); expect(store[PREFS_KEY]).toBe('12') })
})
