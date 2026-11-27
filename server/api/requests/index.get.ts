import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const q = getQuery(event)
  const search = String(q.search || '').toLowerCase()
  const page = Number(q.page) || 1
  const limit = Number(q.limit) || 6
  const where: any = {}
  if (u.role === 'client') {
    const children = Array.isArray(u.customer) ? u.customer : []
    where.customerId = { in: children.map(c => c.id) }
  }
  if (q.status && q.status !== 'all') where.status = q.status
  if (q.priority && q.priority !== 'all') where.priority = q.priority
  if (search) where.OR = [
    { circleName: { contains: search, mode: 'insensitive' } },
    { customer: { name: { contains: search, mode: 'insensitive' } } },
  ]
  const total = await prisma.request.count({ where })
  const data = await prisma.request.findMany({
    where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit,
    include: {
      category: true,
      assignee: { select: { id: true, name: true } },
      customer: { select: { id: true, name: true, age: true } },
      comments: { include: { author: { select: { id: true, name: true, role: true } } }, orderBy: { createdAt: 'asc' } },
    },
  })
  return { data, total, page, limit }
})
