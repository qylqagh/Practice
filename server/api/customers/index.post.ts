import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
import { customerSchema } from '../../../shared/utils/schemas'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event, ['client'])
  const parsed = customerSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Имя и возраст обязательны' })
  return prisma.customer.create({ data: { name: parsed.data.name, age: parsed.data.age, userId: u.id }, select: { id: true, name: true, age: true } })
})
