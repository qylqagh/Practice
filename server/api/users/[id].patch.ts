import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
import { adminUserSchema } from '../../../shared/utils/schemas'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event, ['admin'])
  const parsed = adminUserSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Неверные данные' })
  const id = getRouterParam(event, 'id')
  const body = parsed.data
  if (id === u.id) {
    if (body.active === false) throw createError({ statusCode: 409, message: 'Нельзя деактивировать самого себя' })
    if (body.role && body.role !== u.role) throw createError({ statusCode: 409, message: 'Нельзя менять свою роль' })
  }
  const data: any = {}
  if (body.name !== undefined) data.name = body.name
  if (body.role !== undefined) data.role = body.role
  if (body.active !== undefined) {
    data.active = body.active
    data.inactiveReason = body.active ? null : (body.inactiveReason?.trim() || 'Деактивирован администратором')
  }
  return prisma.user.update({ where: { id }, data, select: { id: true, login: true, name: true, role: true, active: true, inactiveReason: true } })
})
