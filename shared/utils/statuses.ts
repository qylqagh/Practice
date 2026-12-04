import type { Status } from '../types'
export const STATUS_NAMES: Record<Status, string> = { new: 'Новая', in_progress: 'На рассмотрении', escalated: 'Эскалирована', approved: 'Одобрена', rejected: 'Отклонена' }
const TRANSITIONS: Record<Status, Status[]> = {
  new: ['in_progress', 'escalated'],
  in_progress: ['approved', 'rejected', 'escalated'],
  escalated: ['in_progress', 'approved', 'rejected'],
  approved: [],
  rejected: [],
}
export const canTransition = (from: Status, to: Status) => TRANSITIONS[from]?.includes(to) ?? false
