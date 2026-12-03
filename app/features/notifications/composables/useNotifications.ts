export const useNotifications = () => useFetch('/api/notifications', { default: () => [] })
