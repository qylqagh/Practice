import type { H3Event } from 'h3'
import { prisma } from './prisma'
export const getSessionUser = async (event: H3Event) => {
  const token = getCookie(event, 'wf_session')
  if (!token) return null
  const s = await prisma.session.findUnique({ where: { token }, include: { user: { include: { customer: true } } } })
  if (!s || s.expiresAt < new Date()) return null
  return s.user
}
export const requireUser = async (event: H3Event, roles?: string[]) => {
  const u = event.context.user ?? await getSessionUser(event)
  if (!u) throw createError({ statusCode: 401, message: 'Не авторизован' })
  if (roles && !roles.includes(u.role)) throw createError({ statusCode: 403, message: 'Недостаточно прав' })
  return u
}
export const publicUser = (u: any) => ({
  id: u.id, login: u.login, name: u.name, role: u.role, active: u.active,
  customerId: Array.isArray(u.customer) ? (u.customer[0]?.id ?? null) : (u.customer?.id ?? null),
})
// клиенту доступны только заявки его детей (children — массив Customer[])
export const assertRequestAccess = async (u: any, req: { customerId: string }) => {
  if (u.role === 'client') {
    const children = Array.isArray(u.customer) ? u.customer : (u.customer ? [u.customer] : [])
    if (!children.some(c => c.id === req.customerId)) throw createError({ statusCode: 403, message: 'Это чужая заявка' })
  }
}
