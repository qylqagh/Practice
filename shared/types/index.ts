export type Role = 'client' | 'operator' | 'agent' | 'admin'
export type Status = 'new' | 'in_progress' | 'approved' | 'rejected'
export type Priority = 'low' | 'medium' | 'high'
export interface PublicUser { id: string; login: string; name: string; role: Role; active: boolean; customerId: string | null }
export interface CommentDTO { id: string; text: string; createdAt: string; author: { id: string; name: string; role: Role } }
export interface CustomerDTO { id: string; name: string; age: number }
export interface RequestDTO {
  id: string; circleName: string; status: Status; priority: Priority; createdAt: string; customerId: string
  category: { id: string; name: string; icon: string }
  assignee: { id: string; name: string } | null
  customer: { id: string; name: string; age: number }
  comments: CommentDTO[]
}
export interface Paginated<T> { data: T[]; total: number; page: number; limit: number }
