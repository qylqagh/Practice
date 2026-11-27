import { z } from 'zod'
export const loginSchema = z.object({ login: z.string().min(1), password: z.string().min(1) })
export const createRequestSchema = z.object({ circleName: z.string().min(2), categoryId: z.string().min(1), customerId: z.string().min(1) })
export const patchRequestSchema = z.object({ status: z.enum(['new','in_progress','approved','rejected']).optional(), priority: z.enum(['low','medium','high']).optional(), assigneeId: z.string().nullable().optional() })
export const commentSchema = z.object({ text: z.string().min(1).max(1000) })
export const updateMeSchema = z.object({ name: z.string().min(2).max(60) })
export const adminUserSchema = z.object({ name: z.string().min(2).max(60).optional(), role: z.enum(['client','operator','agent','admin']).optional(), active: z.boolean().optional(), inactiveReason: z.string().max(120).nullable().optional() })
export const customerSchema = z.object({ name: z.string().min(2).max(60), age: z.number().int().min(1).max(18) })
