import { prisma } from '../utils/prisma'
import { SLA_DEFAULTS, isApproaching } from '../../shared/utils/sla'
import { pushNotification } from './notifications.service'
export const getSlaSettings = async () => {
  const rows = await prisma.slaSetting.findMany()
  return SLA_DEFAULTS.map(d => rows.find(r => r.priority === d.priority) || d)
}
export const setSlaHours = async (priority: string, hours: number) => {
  const def = SLA_DEFAULTS.find(d => d.priority === priority)
  if (!def) throw createError({ statusCode: 422, message: 'Неизвестный приоритет' })
  if (!Number.isInteger(hours) || hours < 1 || hours > 720) throw createError({ statusCode: 422, message: 'SLA: целое число часов от 1 до 720' })
  await prisma.slaSetting.upsert({ where: { priority }, update: { hours }, create: { ...def, hours } })
  return getSlaSettings()
}
export const ensureSlaApproaching = async () => {
  const settings = await getSlaSettings()
  const open = await prisma.request.findMany({ where: { status: { in: ['new', 'in_progress', 'escalated'] }, slaNotifiedAt: null }, take: 50, include: { customer: { select: { userId: true } } } })
  for (const r of open) {
    const hours = settings.find(s => s.priority === r.priority)?.hours ?? 72
    if (!isApproaching(r.createdAt, hours, r.status)) continue
    const claimed = await prisma.request.updateMany({ where: { id: r.id, slaNotifiedAt: null }, data: { slaNotifiedAt: new Date() } })
    if (claimed.count === 0) continue
    const staff = await prisma.user.findMany({ where: { role: { in: ['operator', 'admin'] } }, select: { id: true } })
    await pushNotification([r.customer?.userId, r.assigneeId, ...staff.map(s => s.id)], 'sla', '⏰ SLA приближается: «' + r.circleName + '»', r.id)
  }
}
