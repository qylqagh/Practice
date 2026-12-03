export const useUsers = () => {
  const assignees = useFetch('/api/users?forAssignee=true', { default: () => [] })
  const all = useFetch('/api/users', { default: () => [], immediate: false })
  const patch = async (id: string, body: Record<string, unknown>) => {
    const u = await $fetch('/api/users/' + id, { method: 'PATCH', body })
    await all.refresh()
    return u
  }
  return { assignees, all, patch }
}
