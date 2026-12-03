import { useSession } from '~/features/auth/composables/useSession'
import { createSearchController } from '@@/shared/utils/searchRace'
export const useRequestList = (query: any) => {
  const data = ref<any>(null)
  const pending = ref(false)
  const error = ref<any>(null)
  const ctrl = createSearchController((q: any, signal: AbortSignal) => $fetch('/api/requests', { query: q, signal }))
  const run = async () => {
    pending.value = true; error.value = null
    try {
      const res = await ctrl.run(toValue(query))
      if (res !== null) data.value = res
    } catch (e: any) {
      if (e?.name === 'AbortError') return
      error.value = e
      const status = e?.statusCode || e?.response?.status
      if (status === 401) { const { user } = useSession(); user.value = null; navigateTo('/login') }
    } finally { pending.value = false }
  }
  watch(() => toValue(query), run, { deep: true, immediate: true })
  return { data, pending, error, refresh: run }
}
