export const useCustomers = () => {
  const list = useFetch('/api/customers', { default: () => [] })
  const add = async (data: { name: string; age: number }) => {
    const c = await $fetch('/api/customers', { method: 'POST', body: data })
    await list.refresh()
    return c
  }
  const remove = async (id: string) => { await $fetch('/api/customers/' + id, { method: 'DELETE' }); await list.refresh() }
  return { ...list, add, remove }
}
