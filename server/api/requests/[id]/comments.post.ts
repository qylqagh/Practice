import { prisma } from '../../../utils/prisma'
import { requireUser, assertRequestAccess } from '../../../utils/auth'
import { commentSchema } from '../../../../shared/utils/schemas'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const parsed = commentSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Комментарий не может быть пустым' })
  const req = await prisma.request.findUnique({ where: { id: getRouterParam(event, 'id') } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  const last = await prisma.comment.findFirst({ where: { requestId: req.id, authorId: u.id, text: parsed.data.text }, orderBy: { createdAt: 'desc' } })
  if (last && Date.now() - last.createdAt.getTime() < 10000) {
    return prisma.comment.findUnique({ where: { id: last.id }, include: { author: { select: { id: true, name: true, role: true } } } })
  }
  return prisma.comment.create({ data: { text: parsed.data.text, authorId: u.id, requestId: req.id }, include: { author: { select: { id: true, name: true, role: true } } } })
})
