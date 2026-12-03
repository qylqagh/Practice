import { randomUUID } from 'node:crypto'
import { prisma } from '../utils/prisma'
import { publicUser } from '../utils/auth'
import * as password from '../utils/password'
const verify = (password as any).verifyPassword
export const login = async (event: any, login: string, pass: string) => {
  const user = await prisma.user.findUnique({ where: { login }, include: { customer: true } })
  if (!user || !verify(pass, user.password)) throw createError({ statusCode: 401, message: 'Неверный логин или пароль' })
  if (!user.active) throw createError({ statusCode: 403, message: 'Пользователь деактивирован' })
  const token = randomUUID()
  await prisma.session.create({ data: { token, userId: user.id, expiresAt: new Date(Date.now() + 7 * 864e5) } })
  setCookie(event, 'wf_session', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 7 * 86400 })
  return publicUser(user)
}
export const logout = async (event: any) => {
  const token = getCookie(event, 'wf_session')
  if (token) await prisma.session.deleteMany({ where: { token } })
  deleteCookie(event, 'wf_session', { path: '/' })
  return { ok: true }
}
