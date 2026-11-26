// Сохранение UI-настроек (local state)
export const usePreferencesStore = defineStore('preferences', {
  state: () => ({
    theme: 'light',
    itemsPerPage: 6,
  }),
  actions: {
    setItemsPerPage(count: number) {
      this.itemsPerPage = count
      // Сохраняем в localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('wf_items_per_page', String(count))
      }
    },
    loadFromStorage() {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('wf_items_per_page')
        if (saved) this.itemsPerPage = Number(saved)
      }
    }
  }
})
