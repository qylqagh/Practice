export default defineNuxtRouteMiddleware(async () => {
  const { user, fetchMe } = useSession()
  if (!user.value) await fetchMe()
  if (!user.value) return navigateTo('/login')
})
