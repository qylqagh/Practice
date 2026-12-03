export interface NotificationEvent {
  id: string
  type: 'status' | 'comment'
  text: string
  requestId: string
  createdAt: string
}
