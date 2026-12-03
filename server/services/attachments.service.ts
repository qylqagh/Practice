import { prisma } from '../utils/prisma'
import { assertRequestAccess } from '../utils/auth'
import { validateAttachment } from '../../shared/utils/attachments'
export const addAttachment = async (u: any, requestId: string, meta: { name: string; mime: string; size: number; data: string }) => {
  const req = await prisma.request.findUnique({ where: { id: requestId } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  const count = await prisma.attachment.count({ where: { requestId } })
  const v = validateAttachment(meta, count)
  if (!v.ok) throw createError({ statusCode: v.statusCode, message: v.message })
  const buf = Buffer.from(meta.data, 'base64')
  if (buf.length !== meta.size) throw createError({ statusCode: 422, message: 'Размер не совпадает с содержимым' })
  return prisma.attachment.create({ data: { requestId, name: meta.name, mime: meta.mime, size: meta.size, data: buf }, select: { id: true, name: true, mime: true, size: true, createdAt: true } })
}
export const getAttachment = async (u: any, id: string) => {
  const a = await prisma.attachment.findUnique({ where: { id }, include: { request: true } })
  if (!a) throw createError({ statusCode: 404, message: 'Вложение не найдено' })
  await assertRequestAccess(u, a.request)
  return a
}
export const deleteAttachment = async (u: any, id: string) => {
  const a = await prisma.attachment.findUnique({ where: { id }, include: { request: true } })
  if (!a) throw createError({ statusCode: 404, message: 'Вложение не найдено' })
  await assertRequestAccess(u, a.request)
  await prisma.attachment.delete({ where: { id } })
  return { ok: true }
}
