import { describe, it, expect } from 'vitest'
import { canTransition } from '../../shared/utils/statuses'
describe('escalated transitions', () => {
  it('in_progress -> escalated', () => expect(canTransition('in_progress', 'escalated')).toBe(true))
  it('new -> escalated forbidden', () => expect(canTransition('new', 'escalated')).toBe(false))
  it('escalated -> approved', () => expect(canTransition('escalated', 'approved')).toBe(true))
  it('escalated -> in_progress', () => expect(canTransition('escalated', 'in_progress')).toBe(true))
  it('approved -> escalated forbidden', () => expect(canTransition('approved', 'escalated')).toBe(false))
})
