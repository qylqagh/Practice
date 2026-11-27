import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event, ['operator', 'admin'])
  const q = getQuery(event)
  const excludeClients = q.forAssignee === 'true'
  return prisma.user.findMany({
    where: excludeClients ? { role: { not: 'client' } } : {},
    select: { id: true, login: true, name: true, role: true, active: true, inactiveReason: true },
    orderBy: { name: 'asc' }
  })
})
