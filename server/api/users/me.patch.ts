import { prisma } from '../../utils/prisma'
import { requireUser, publicUser } from '../../utils/auth'
import { updateMeSchema } from '../../../shared/utils/schemas'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const parsed = updateMeSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Имя должно быть от 2 до 60 символов' })
  const updated = await prisma.user.update({ where: { id: u.id }, data: { name: parsed.data.name }, include: { customer: true } })
  return publicUser(updated)
})
