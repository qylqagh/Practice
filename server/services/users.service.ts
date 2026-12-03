import { prisma } from '../utils/prisma'
const sel = { id: true, login: true, name: true, role: true, active: true, inactiveReason: true }
export const listUsers = (q: any) => q.forAssignee === 'true'
  ? prisma.user.findMany({ where: { role: { in: ['agent', 'operator', 'admin'] } }, select: sel, orderBy: { name: 'asc' } })
  : prisma.user.findMany({ select: sel, orderBy: { name: 'asc' } })
export const patchUser = async (u: any, id: string, body: any) => {
  if (id === u.id && (body.role !== undefined || body.active !== undefined)) throw createError({ statusCode: 409, message: 'Нельзя менять свою роль или статус' })
  if (body.active === false && !String(body.inactiveReason || '').trim()) throw createError({ statusCode: 422, message: 'Укажите причину деактивации' })
  const data: any = {}
  if (body.name !== undefined) data.name = body.name
  if (body.role !== undefined) data.role = body.role
  if (body.active !== undefined) { data.active = body.active; data.inactiveReason = body.active ? null : String(body.inactiveReason).trim() }
  return prisma.user.update({ where: { id }, data, select: sel })
}
