import { prisma } from '../../utils/prisma'
import { requireUser, assertRequestAccess } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const req = await prisma.request.findUnique({ where: { id: getRouterParam(event, 'id') } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  if (u.role === 'client' && req.status === 'approved') throw createError({ statusCode: 409, message: 'Одобренную заявку удалить нельзя' })
  if (u.role === 'agent') throw createError({ statusCode: 403, message: 'Агент не может удалять заявки' })
  await prisma.comment.deleteMany({ where: { requestId: req.id } })
  await prisma.request.delete({ where: { id: req.id } })
  return { ok: true }
})
