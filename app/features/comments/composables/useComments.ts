export const useComments = (requestId: string) => {
  const sending = ref(false)
  const add = async (text: string) => {
    if (sending.value || !text.trim()) return null
    sending.value = true
    try { return await $fetch('/api/requests/' + requestId + '/comments', { method: 'POST', body: { text } }) }
    finally { sending.value = false }
  }
  return { sending, add }
}
