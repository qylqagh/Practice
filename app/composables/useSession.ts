import type { PublicUser } from '../../shared/types'
export const useSession = () => {
  const user = useState<PublicUser | null>('session-user', () => null)
  const fetchMe = async () => {
    const f = useRequestFetch()
    try { user.value = await f('/api/auth/me') } catch { user.value = null }
  }
  const login = async (login: string, password: string) => {
    user.value = await $fetch('/api/auth/login', { method: 'POST', body: { login, password } })
  }
  const logout = async () => {
    try { await $fetch('/api/auth/logout', { method: 'POST' }) } catch {}
    user.value = null
    clearNuxtData()
    navigateTo('/login')
  }
  return { user, fetchMe, login, logout }
}
