import { prisma } from '../utils/prisma'
import { getSlaSettings } from './sla.service'
import { isBreached } from '../../shared/utils/sla'
import { STATUS_NAMES } from '../../shared/utils/statuses'
export const getAnalytics = async () => {
  const [byStatus, byPriority, requests, settings, workload] = await Promise.all([
    prisma.request.groupBy({ by: ['status'], _count: { _all: true } }),
    prisma.request.groupBy({ by: ['priority'], _count: { _all: true } }),
    prisma.request.findMany({ select: { id: true, priority: true, status: true, createdAt: true, closedAt: true } }),
    getSlaSettings(),
    prisma.request.groupBy({ by: ['assigneeId'], where: { status: { in: ['new', 'in_progress', 'escalated'] } } as any, _count: { _all: true } }),
  ])
  let met = 0, breached = 0, openOverdue = 0
  for (const r of requests) {
    const hours = settings.find(x => x.priority === r.priority)?.hours ?? 72
    const closed = r.status === 'approved' || r.status === 'rejected'
    if (closed) {
      if (isBreached(r.createdAt, hours, r.closedAt)) breached++
      else met++
    } else if (isBreached(r.createdAt, hours)) openOverdue++
  }
  const names = await prisma.user.findMany({ where: { id: { in: workload.map(x => x.assigneeId).filter(Boolean) as string[] } }, select: { id: true, name: true } })
  return {
    byStatus: byStatus.map(x => ({ status: x.status, name: STATUS_NAMES[x.status], count: x._count._all })),
    byPriority: byPriority.map(x => ({ priority: x.priority, count: x._count._all })),
    sla: { met, breached, openOverdue },
    workload: workload.map(x => ({ assigneeId: x.assigneeId, name: names.find(nn => nn.id === x.assigneeId)?.name || 'Не назначен', count: x._count._all })),
  }
}
