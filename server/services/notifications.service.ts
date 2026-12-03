import { prisma } from '../utils/prisma'
import type { NotificationEvent } from '../../shared/types/notifications'
export const pushNotification = async (userIds: (string | null | undefined)[], type: 'status' | 'comment' | 'assign' | 'create', text: string, requestId: string) => {
  const ids = [...new Set(userIds.filter(Boolean))] as string[]
  if (!ids.length) return
  await prisma.notification.createMany({ data: ids.map(userId => ({ userId, type, text, requestId })) })
}
const recipientsForRequest = async (req: { customerId: string; assigneeId: string | null }, exclude?: string) => {
  const owner = await prisma.customer.findUnique({ where: { id: req.customerId }, select: { userId: true } })
  const staff = (await prisma.user.findMany({ where: { role: { in: ['operator', 'admin'] } }, select: { id: true } })) || []
  return [owner?.userId, req.assigneeId, ...staff.map(s => s.id)].filter(id => id && id !== exclude)
}
export const notifyStatus = async (req: any, statusName: string) => pushNotification(await recipientsForRequest(req), 'status', '«' + req.circleName + '» — ' + statusName, req.id)
export const notifyAssign = async (req: any, assigneeId: string | null, assigneeName: string) => pushNotification([assigneeId, ...(await recipientsForRequest(req))], 'assign', '«' + req.circleName + '» — исполнитель: ' + (assigneeName || 'не назначен'), req.id)
export const notifyComment = async (req: any, authorId: string, authorName: string, text: string) => pushNotification(await recipientsForRequest(req, authorId), 'comment', authorName + ': ' + text, req.id)
export const notifyCreate = async (req: any) => pushNotification(await recipientsForRequest(req), 'create', 'Новая заявка «' + req.circleName + '»', req.id)
export const listNotifications = async (u: any): Promise<NotificationEvent[]> => {
  const rows = await prisma.notification.findMany({ where: { userId: u.id }, orderBy: { createdAt: 'desc' }, take: 30 })
  return rows.map(r => ({ id: r.id, type: r.type as NotificationEvent['type'], text: r.text, requestId: r.requestId, createdAt: r.createdAt.toISOString() }))
}
