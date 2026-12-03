export interface NotificationEvent {
  id: string
  type: 'status' | 'comment' | 'assign' | 'create' | 'escalation' | 'sla'
  text: string
  requestId: string
  createdAt: string
}
