import type { ApiRequest } from '~/types/api'

// Состояние приложения (app state) - Undo история
export const useRequestUiStore = defineStore('requestUi', {
  state: () => ({
    lastChangedRequest: null as ApiRequest | null,
    changeType: null as 'status' | 'priority' | null,
    previousValue: null as string | null,
  }),
  actions: {
    setLastChange(request: ApiRequest, type: 'status' | 'priority', previousValue: string) {
      this.lastChangedRequest = { ...request } // Копия
      this.changeType = type
      this.previousValue = previousValue
    },
    clearLastChange() {
      this.lastChangedRequest = null
      this.changeType = null
      this.previousValue = null
    }
  }
})
