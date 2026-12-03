export const useAttachments = (requestId: string) => {
  const uploading = ref(false)
  const upload = async (file: File) => {
    uploading.value = true
    try {
      const data = await new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = rej; r.readAsDataURL(file) })
      return await $fetch('/api/requests/' + requestId + '/attachments', { method: 'POST', body: { name: file.name, mime: file.type, size: file.size, data } })
    } finally { uploading.value = false }
  }
  const remove = async (id: string) => { await $fetch('/api/attachments/' + id, { method: 'DELETE' }) }
  return { uploading, upload, remove }
}
