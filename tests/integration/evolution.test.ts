import { describe, it, expect, vi, beforeEach } from 'vitest'
const { prisma } = vi.hoisted(() => ({ prisma: { request: { findUnique: vi.fn(), update: vi.fn(), count: vi.fn() }, attachment: { count: vi.fn(), create: vi.fn(), findUnique: vi.fn(), delete: vi.fn() }, customer: { findUnique: vi.fn() }, user: { findMany: vi.fn() }, notification: { createMany: vi.fn() }, slaSetting: { findMany: vi.fn() } } }))
vi.mock('../../server/utils/prisma', () => ({ prisma }))
vi.mock('../../server/utils/auth', () => ({ requireUser: vi.fn(), assertRequestAccess: vi.fn(), publicUser: (u: any) => u }))
import { requireUser } from '../../server/utils/auth'
import patch from '../../server/api/requests/[id].patch'
import attach from '../../server/api/requests/[id]/attachments.post'
const ev = (body: any, id = 'r1') => ({ body, params: { id } })
beforeEach(() => { vi.clearAllMocks(); prisma.slaSetting.findMany.mockResolvedValue([]) })
describe('escalation', () => {
  it('422 without reason', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'op', role: 'operator', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', status: 'in_progress', assigneeId: null, customerId: 'c1' })
    await expect(patch(ev({ status: 'escalated' }))).rejects.toMatchObject({ statusCode: 422 })
  })
  it('ok with reason', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'op', role: 'operator', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', status: 'in_progress', assigneeId: null, customerId: 'c1', circleName: 'X' })
    prisma.request.update.mockResolvedValue({ id: 'r1', status: 'escalated', customerId: 'c1', circleName: 'X' })
    prisma.user.findMany.mockResolvedValue([])
    const res = await patch(ev({ status: 'escalated', escalationReason: 'нет мест' }))
    expect(res.status).toBe('escalated')
  })
})
describe('attachments api', () => {
  it('422 bad mime', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'op', role: 'operator', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', customerId: 'c1' })
    prisma.attachment.count.mockResolvedValue(0)
    await expect(attach(ev({ name: 'a.exe', mime: 'application/x-msdownload', size: 10, data: 'AA==' }))).rejects.toMatchObject({ statusCode: 422 })
  })
  it('409 count overflow', async () => {
    vi.mocked(requireUser).mockResolvedValue({ id: 'op', role: 'operator', customer: [] } as any)
    prisma.request.findUnique.mockResolvedValue({ id: 'r1', customerId: 'c1' })
    prisma.attachment.count.mockResolvedValue(5)
    await expect(attach(ev({ name: 'a.png', mime: 'image/png', size: 10, data: 'AA==' }))).rejects.toMatchObject({ statusCode: 409 })
  })
})
