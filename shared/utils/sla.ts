export const SLA_DEFAULTS = [
  { priority: 'critical', label: 'Critical', hours: 4 },
  { priority: 'high', label: 'High', hours: 24 },
  { priority: 'medium', label: 'Normal', hours: 72 },
  { priority: 'low', label: 'Low', hours: 168 },
]
export const deadlineOf = (createdAt: Date | string, hours: number) => new Date(new Date(createdAt).getTime() + hours * 3600e3)
export const isApproaching = (createdAt: Date | string, hours: number, status?: string, now = Date.now()) => {
  if (status === 'new') return true
  const rem = deadlineOf(createdAt, hours).getTime() - now
  return rem > 0 && rem <= Math.max(hours * 0.25, 1) * 3600e3
}
export const isBreached = (createdAt: Date | string, hours: number, closedAt?: Date | string | null, now = Date.now()) =>
  (closedAt ? new Date(closedAt).getTime() : now) > deadlineOf(createdAt, hours).getTime()
