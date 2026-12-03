export const ATTACH_LIMITS = { maxBytes: 2 * 1024 * 1024, maxCount: 5, mimes: ['image/png', 'image/jpeg', 'application/pdf'] }
export const validateAttachment = (meta: { name: string; mime: string; size: number }, currentCount: number) => {
  if (!ATTACH_LIMITS.mimes.includes(meta.mime)) return { ok: false as const, statusCode: 422, message: 'Недопустимый тип файла (png, jpg, pdf)' }
  if (!meta.size || meta.size <= 0) return { ok: false as const, statusCode: 422, message: 'Пустой файл' }
  if (meta.size > ATTACH_LIMITS.maxBytes) return { ok: false as const, statusCode: 413, message: 'Файл больше 2 МБ' }
  if (currentCount >= ATTACH_LIMITS.maxCount) return { ok: false as const, statusCode: 409, message: 'Не больше 5 вложений на заявку' }
  return { ok: true as const }
}
