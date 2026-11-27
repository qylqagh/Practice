import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  if (u.role === 'client') {
    return prisma.customer.findMany({ where: { userId: u.id }, select: { id: true, name: true, age: true }, orderBy: { name: 'asc' } })
  }
  await requireUser(event, ['operator', 'admin'])
  return prisma.customer.findMany({ include: { user: { select: { name: true, login: true } } } })
})
