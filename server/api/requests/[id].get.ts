import { prisma } from '../../utils/prisma'
import { requireUser, assertRequestAccess } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const req = await prisma.request.findUnique({
    where: { id: getRouterParam(event, 'id') },
    include: {
      category: true,
      assignee: { select: { id: true, name: true } },
      customer: { select: { id: true, name: true, age: true } },
      comments: { include: { author: { select: { id: true, name: true, role: true } } }, orderBy: { createdAt: 'asc' } },
    },
  })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  return req
})
