import type { Prisma } from '@prisma/client'
import { prisma } from '../utils/prisma'
import { assertRequestAccess } from '../utils/auth'
import { canTransition, STATUS_NAMES } from '../../shared/utils/statuses'
import { canWorkOnRequest, canAssign, validateAssignee, canDeleteRequest } from '../../shared/utils/rules'
import { notifyStatus, notifyAssign, notifyCreate, pushNotification } from './notifications.service'
import { ensureSlaApproaching } from './sla.service'
const childrenOf = (u: any) => (Array.isArray(u.customer) ? u.customer : [])
const full: Prisma.RequestInclude = { category: true, assignee: { select: { id: true, name: true } }, customer: { select: { id: true, name: true, age: true } }, attachments: { select: { id: true, name: true, mime: true, size: true, createdAt: true }, orderBy: { createdAt: 'asc' } }, comments: { include: { author: { select: { id: true, name: true, role: true } } }, orderBy: { createdAt: 'asc' } } }
export const listRequests = async (u: any, q: any) => {
  try { await ensureSlaApproaching() } catch (e) { console.error('[sla]', e) }
  const search = String(q.search || '').toLowerCase()
  const page = Number(q.page) || 1
  const limit = Number(q.limit) || 6
  const where: any = {}
  if (u.role === 'client') where.customerId = { in: childrenOf(u).map((c: any) => c.id) }
  if (q.status && q.status !== 'all') where.status = q.status
  if (q.priority && q.priority !== 'all') where.priority = q.priority
  if (search) where.OR = [{ circleName: { contains: search, mode: 'insensitive' } }, { customer: { name: { contains: search, mode: 'insensitive' } } }]
  const total = await prisma.request.count({ where })
  const data = await prisma.request.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit, include: full })
  return { data, total, page, limit }
}
export const getRequest = async (u: any, id: string) => {
  const req = await prisma.request.findUnique({ where: { id }, include: full })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  return req
}
export const createRequest = async (u: any, data: { customerId: string; circleName: string; categoryId: string }) => {
  const customer = await prisma.customer.findUnique({ where: { id: data.customerId } })
  if (!customer || customer.userId !== u.id) throw createError({ statusCode: 403, message: 'Это не ваш ребенок' })
  const dup = await prisma.request.findFirst({ where: { customerId: customer.id, circleName: data.circleName } })
  if (dup) throw createError({ statusCode: 409, message: 'Заявка «' + data.circleName + '» уже есть у этого ребёнка' })
  const cat = await prisma.category.findUnique({ where: { id: data.categoryId } })
  if (!cat) throw createError({ statusCode: 404, message: 'Категория не найдена' })
  const created = await prisma.request.create({ data: { circleName: data.circleName, categoryId: cat.id, customerId: customer.id }, include: { category: true, customer: { select: { id: true, name: true, age: true } } } })
  await notifyCreate(created)
  return created
}
export const patchRequest = async (u: any, id: string, body: any) => {
  const req = await prisma.request.findUnique({ where: { id } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  if (u.role === 'client') throw createError({ statusCode: 403, message: 'Клиент не может изменять заявку' })
  const canWork = canWorkOnRequest(u.role, req.assigneeId === u.id)
  if (body.status && body.status !== req.status) {
    if (!canWork) throw createError({ statusCode: 403, message: 'Агент работает только со своими назначенными заявками' })
    if (!canTransition(req.status, body.status)) throw createError({ statusCode: 409, message: 'Нельзя перейти из "' + STATUS_NAMES[req.status] + '" в "' + STATUS_NAMES[body.status] + '"' })
    if (body.status === 'escalated' && !String(body.escalationReason || '').trim()) throw createError({ statusCode: 422, message: 'Укажите причину эскалации' })
  }
  if (body.priority && !canWork) throw createError({ statusCode: 403, message: 'Нет прав на смену приоритета' })
  let assigneeName = ''
  if (body.assigneeId !== undefined) {
    if (!canAssign(u.role)) throw createError({ statusCode: 403, message: 'Назначать исполнителя могут только оператор и админ' })
    if (body.assigneeId) {
      const t = await prisma.user.findUnique({ where: { id: body.assigneeId } })
      const v = validateAssignee(t)
      if (!v.ok) throw createError({ statusCode: v.statusCode, message: v.message })
      assigneeName = t!.name
    }
  }
  const data: any = { ...body }
  delete data.escalationReason
  if (body.status === 'escalated') { data.escalatedAt = new Date(); data.escalationReason = String(body.escalationReason).trim() }
  if (body.status === 'approved' || body.status === 'rejected') data.closedAt = new Date()
  const updated = await prisma.request.update({ where: { id }, data, include: full })
  if (body.status && body.status !== req.status) {
    await notifyStatus(updated, STATUS_NAMES[body.status])
    if (body.status === 'escalated') {
      const staff = await prisma.user.findMany({ where: { role: { in: ['operator', 'admin'] } }, select: { id: true } })
      const owner = await prisma.customer.findUnique({ where: { id: req.customerId }, select: { userId: true } })
      await pushNotification([owner?.userId, req.assigneeId, ...staff.map(s => s.id)], 'escalation', '⚠️ Эскалация «' + req.circleName + '»: ' + data.escalationReason, req.id)
    }
  }
  if (body.assigneeId !== undefined && body.assigneeId !== req.assigneeId) await notifyAssign(updated, body.assigneeId, assigneeName)
  return updated
}
export const deleteRequest = async (u: any, id: string) => {
  const req = await prisma.request.findUnique({ where: { id } })
  if (!req) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  await assertRequestAccess(u, req)
  const isOwner = childrenOf(u).some((c: any) => c.id === req.customerId)
  const v = canDeleteRequest(u.role, req.status, isOwner)
  if (!v.ok) throw createError({ statusCode: v.statusCode, message: v.message })
  await prisma.comment.deleteMany({ where: { requestId: id } })
  await prisma.notification.deleteMany({ where: { requestId: id } })
  await prisma.request.delete({ where: { id } })
  return { ok: true }
}
