export const STATUS_TRANSITIONS: Record<string, string[]> = {
  new: ['in_progress'],
  in_progress: ['approved', 'rejected'],
  approved: [],
  rejected: [],
}
export const canTransition = (from: string, to: string) => (STATUS_TRANSITIONS[from] || []).includes(to)
export const STATUS_NAMES: Record<string, string> = { new: 'Новая', in_progress: 'На рассмотрении', approved: 'Одобрена', rejected: 'Отклонена' }
