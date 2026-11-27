import { prisma } from '../../utils/prisma'
import { requireUser, assertRequestAccess } from '../../utils/auth'
import { patchRequestSchema } from '../../../shared/utils/schemas'
import { canTransition, STATUS_NAMES } from '../../../shared/utils/statuses'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const parsed = patchRequestSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Неверные данные' })
  const body = parsed.data
  const req = await prisma.request.findUnique({ where: { id: getRouterParam(event, 'id') } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  if (u.role === 'client') throw createError({ statusCode: 403, message: 'Клиент не может изменять заявку' })
  const isAssignedAgent = u.role === 'agent' && req.assigneeId === u.id
  const canWork = ['operator', 'admin'].includes(u.role) || isAssignedAgent
  if (body.status && body.status !== req.status) {
    if (!canWork) throw createError({ statusCode: 403, message: 'Агент работает только со своими назначенными заявками' })
    if (!canTransition(req.status, body.status)) throw createError({ statusCode: 409, message: 'Нельзя перейти из "' + STATUS_NAMES[req.status] + '" в "' + STATUS_NAMES[body.status] + '"' })
  }
  if (body.priority && !canWork) throw createError({ statusCode: 403, message: 'Нет прав на смену приоритета' })
  if (body.assigneeId !== undefined) {
    if (!['operator', 'admin'].includes(u.role)) throw createError({ statusCode: 403, message: 'Назначать исполнителя могут только оператор и админ' })
    if (body.assigneeId) {
      const t = await prisma.user.findUnique({ where: { id: body.assigneeId } })
      if (!t) throw createError({ statusCode: 404, message: 'Пользователь не найден' })
      if (!t.active) throw createError({ statusCode: 409, message: 'Нельзя назначить: ' + (t.inactiveReason || 'сотрудник деактивирован') })
      if (t.role === 'client') throw createError({ statusCode: 422, message: 'Клиент не может быть исполнителем' })
    }
  }
  return prisma.request.update({
    where: { id: req.id }, data: body,
    include: { category: true, assignee: { select: { id: true, name: true } }, customer: { select: { id: true, name: true, age: true } }, comments: { include: { author: { select: { id: true, name: true, role: true } } } } },
  })
})
