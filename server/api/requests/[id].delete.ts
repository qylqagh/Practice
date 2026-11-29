import { prisma } from '../../utils/prisma'
import { requireUser, assertRequestAccess } from '../../utils/auth'
import { canDeleteRequest } from '../../../shared/utils/rules'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const req = await prisma.request.findUnique({ where: { id: getRouterParam(event, 'id') } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  const children = Array.isArray(u.customer) ? u.customer : []
  const isOwner = children.some(c => c.id === req.customerId)
  const v = canDeleteRequest(u.role, req.status, isOwner)
  if (!v.ok) throw createError({ statusCode: v.statusCode, message: v.message })
  await prisma.comment.deleteMany({ where: { requestId: req.id } })
  await prisma.request.delete({ where: { id: req.id } })
  return { ok: true }
})
