import { describe, it, expect } from 'vitest'
import { deadlineOf, isApproaching, isBreached } from '../../shared/utils/sla'
describe('sla rules', () => {
  const created = new Date('2026-12-01T00:00:00Z')
  it('deadline = createdAt + hours', () => expect(deadlineOf(created, 24).toISOString()).toBe('2026-12-02T00:00:00.000Z'))
  it('new status is always approaching', () => expect(isApproaching(created, 168, 'new', created.getTime() + 1 * 3600e3)).toBe(true))
  it('non-new: approaching inside last quarter (min 1h)', () => expect(isApproaching(created, 4, undefined, created.getTime() + 3.5 * 3600e3)).toBe(true))
  it('non-new: not approaching early', () => expect(isApproaching(created, 24, 'in_progress', created.getTime() + 1 * 3600e3)).toBe(false))
  it('breached when closed late', () => expect(isBreached(created, 4, new Date(created.getTime() + 5 * 3600e3))).toBe(true))
  it('met when closed in time', () => expect(isBreached(created, 4, new Date(created.getTime() + 3 * 3600e3))).toBe(false))
})
