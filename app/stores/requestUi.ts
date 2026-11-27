import type { RequestDTO } from '../../shared/types'
export const useRequestUiStore = defineStore('requestUi', {
  state: () => ({ lastChangedRequest: null as RequestDTO | null, changeType: null as 'status' | 'priority' | null, previousValue: null as string | null }),
  actions: {
    setLastChange(request: RequestDTO, type: 'status' | 'priority', previousValue: string) { this.lastChangedRequest = { ...request }; this.changeType = type; this.previousValue = previousValue },
    clearLastChange() { this.lastChangedRequest = null; this.changeType = null; this.previousValue = null },
  },
})
