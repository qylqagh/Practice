import { defineStore } from 'pinia'
import { loadPrefs, savePrefs } from '../../shared/utils/prefs'
const storage = () => (typeof window !== 'undefined' ? window.localStorage : null)
export const usePreferencesStore = defineStore('preferences', {
  state: () => ({ itemsPerPage: loadPrefs(storage()) }),
  actions: {
    setItemsPerPage(n: number) { this.itemsPerPage = n; savePrefs(storage(), n) },
    loadFromStorage() { this.itemsPerPage = loadPrefs(storage()) },
  },
})
