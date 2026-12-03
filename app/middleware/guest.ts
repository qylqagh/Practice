export default defineNuxtRouteMiddleware(() => {
  const { user } = useSession()
  if (user.value) return navigateTo('/dashboard')
})
