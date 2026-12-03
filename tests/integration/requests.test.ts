import { describe, it, expect, vi, beforeEach } from 'vitest'
const { prisma } = vi.hoisted(() => ({ prisma: { request: { findUnique: vi.fn(), update: vi.fn(), delete: vi.fn(), findFirst: vi.fn(), create: vi.fn() }, comment: { findFirst: vi.fn(), findUnique: vi.fn(), create: vi.fn(), deleteMany: vi.fn() }, user: { findUnique: vi.fn(), findMany: vi.fn() }, notification: { createMany: vi.fn(), findMany: vi.fn(), deleteMany: vi.fn() }, slaSetting: { findMany: vi.fn() }, attachment: { count: vi.fn() }, customer: { findUnique: vi.fn() }, category: { findUnique: vi.fn() } } }))
vi.mock('../../server/utils/prisma', () => ({ prisma }))
vi.mock('../../server/utils/auth', () => ({ requireUser: vi.fn(), assertRequestAccess: vi.fn(), publicUser: (u: any) => u }))
import { requireUser } from '../../server/utils/auth'
import patch from '../../server/api/requests/[id].patch'
import del from '../../server/api/requests/[id].delete'
import comment from '../../server/api/requests/[id]/comments.post'
const ev = (body: any, id = 'r1') => ({ body, params: { id } })
beforeEach(() => { vi.clearAllMocks(); prisma.slaSetting.findMany.mockResolvedValue([]) })
describe('patch rules', () => {
  it('409 on approved->rejected', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'op', role: 'operator', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', status: 'approved', assigneeId: null, customerId: 'c1' })
    await expect(patch(ev({ status: 'rejected' }))).rejects.toMatchObject({ statusCode: 409 })
  })
  it('403 agent on foreign request', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'a1', role: 'agent', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', status: 'new', assigneeId: 'other', customerId: 'c1' })
    await expect(patch(ev({ status: 'in_progress' }))).rejects.toMatchObject({ statusCode: 403 })
  })
  it('409 inactive assignee', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'op', role: 'operator', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', status: 'new', assigneeId: null, customerId: 'c1' })
    prisma.user.findUnique.mockResolvedValue({ id: 'x', active: false, role: 'agent' })
    await expect(patch(ev({ assigneeId: 'x' }))).rejects.toMatchObject({ statusCode: 409 })
  })
})
describe('delete rules', () => {
  it('client cannot delete approved', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'c', role: 'client', customer: [{ id: 'c1' }] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', status: 'approved', customerId: 'c1' })
    await expect(del(ev({}))).rejects.toMatchObject({ statusCode: 409 })
  })
})
describe('comment dedup', () => {
  it('returns existing comment on duplicate', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'a1', role: 'agent', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', customerId: 'c1' })
    prisma.comment.findFirst.mockResolvedValue({ id: 'cm1', createdAt: new Date() })
    prisma.comment.findUnique.mockResolvedValue({ id: 'cm1', text: 'hi' })
    const res = await comment(ev({ text: 'hi' }))
    expect(res.id).toBe('cm1')
    expect(prisma.comment.create).not.toHaveBeenCalled()
  })
})
