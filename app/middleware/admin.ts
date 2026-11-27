export default defineNuxtRouteMiddleware(() => {
  const { user } = useSession()
  if (user.value?.role !== 'admin') return navigateTo('/dashboard')
})
