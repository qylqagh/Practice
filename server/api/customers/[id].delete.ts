import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event, ['client'])
  const id = getRouterParam(event, 'id')
  const customer = await prisma.customer.findUnique({ where: { id } })
  if (!customer || customer.userId !== u.id) throw createError({ statusCode: 403, message: 'Это не ваш ребенок' })
  const hasRequests = await prisma.request.count({ where: { customerId: id } })
  if (hasRequests > 0) throw createError({ statusCode: 409, message: 'Нельзя удалить: у ребенка есть заявки' })
  await prisma.customer.delete({ where: { id } })
  return { ok: true }
})
