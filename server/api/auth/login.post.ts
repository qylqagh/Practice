import { randomUUID } from 'node:crypto'
import { prisma } from '../../utils/prisma'
import { verifyPassword } from '../../utils/password'
import { publicUser } from '../../utils/auth'
import { loginSchema } from '../../../shared/utils/schemas'
export default defineEventHandler(async (event) => {
  const parsed = loginSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Введите логин и пароль' })
  const user = await prisma.user.findUnique({ where: { login: parsed.data.login }, include: { customer: true } })
  if (!user || !verifyPassword(parsed.data.password, user.password)) throw createError({ statusCode: 401, message: 'Неверный логин или пароль' })
  if (!user.active) throw createError({ statusCode: 403, message: 'Пользователь деактивирован' })
  const token = randomUUID()
  await prisma.session.create({ data: { token, userId: user.id, expiresAt: new Date(Date.now() + 7 * 86400000) } })
  setCookie(event, 'wf_session', token, { httpOnly: true, path: '/', sameSite: 'lax', maxAge: 7 * 86400 })
  return publicUser(user)
})
