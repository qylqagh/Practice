import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  await requireUser(event)
  return prisma.category.findMany()
})
