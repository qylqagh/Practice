import { z } from 'zod'
export const priorityEnum = z.enum(['critical', 'high', 'medium', 'low'])
export const statusEnum = z.enum(['new', 'in_progress', 'escalated', 'approved', 'rejected'])
export const createRequestSchema = z.object({ customerId: z.string().min(1), circleName: z.string().min(2), categoryId: z.string().min(1) })
export const patchRequestSchema = z.object({
  status: statusEnum.optional(),
  priority: priorityEnum.optional(),
  assigneeId: z.string().nullable().optional(),
  escalationReason: z.string().optional(),
})
export const commentSchema = z.object({ text: z.string().min(1) })
export const customerSchema = z.object({ name: z.string().min(2), age: z.number().int().min(1).max(18) })

export const updateMeSchema = z.object({ name: z.string().min(2).optional(), password: z.string().min(6).optional() })
