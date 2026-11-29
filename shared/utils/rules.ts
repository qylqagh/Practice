import type { Role } from '../types'
export const canWorkOnRequest = (role: Role, isAssigned: boolean) =>
  role === 'operator' || role === 'admin' || (role === 'agent' && isAssigned)
export const canAssign = (role: Role) => role === 'operator' || role === 'admin'
export const canDeleteRequest = (role: Role, status: string, isOwner: boolean) => {
  if (role === 'operator' || role === 'admin') return { ok: true as const }
  if (role === 'client') {
    if (!isOwner) return { ok: false as const, statusCode: 403, message: 'Это чужая заявка' }
    if (status === 'approved') return { ok: false as const, statusCode: 409, message: 'Одобренную заявку удалить нельзя' }
    return { ok: true as const }
  }
  return { ok: false as const, statusCode: 403, message: 'Агент не может удалять заявки' }
}
export const validateAssignee = (t: { active: boolean; role: string } | null) => {
  if (!t) return { ok: false as const, statusCode: 404, message: 'Пользователь не найден' }
  if (!t.active) return { ok: false as const, statusCode: 409, message: 'Нельзя назначить деактивированного сотрудника' }
  if (t.role === 'client') return { ok: false as const, statusCode: 422, message: 'Клиент не может быть исполнителем' }
  return { ok: true as const }
}
