import { prisma } from '../utils/prisma'
import { assertRequestAccess } from '../utils/auth'
import { notifyComment } from './notifications.service'
export const addComment = async (u: any, requestId: string, text: string) => {
  const req = await prisma.request.findUnique({ where: { id: requestId } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  const last = await prisma.comment.findFirst({ where: { requestId, authorId: u.id, text }, orderBy: { createdAt: 'desc' } })
  if (last && Date.now() - last.createdAt.getTime() < 10000) {
    return prisma.comment.findUnique({ where: { id: last.id }, include: { author: { select: { id: true, name: true, role: true } } } })
  }
  const created = await prisma.comment.create({ data: { text, authorId: u.id, requestId }, include: { author: { select: { id: true, name: true, role: true } } } })
  await notifyComment(req, u.id, u.name, text)
  return created
}
