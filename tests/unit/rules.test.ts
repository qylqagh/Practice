import { describe, it, expect } from 'vitest'
import { canTransition } from '../../shared/utils/statuses'
import { canWorkOnRequest, canAssign, canDeleteRequest, validateAssignee } from '../../shared/utils/rules'
describe('status transitions', () => {
  it('new -> in_progress allowed', () => expect(canTransition('new', 'in_progress')).toBe(true))
  it('in_progress -> approved allowed', () => expect(canTransition('in_progress', 'approved')).toBe(true))
  it('approved -> rejected forbidden', () => expect(canTransition('approved', 'rejected')).toBe(false))
  it('new -> approved forbidden', () => expect(canTransition('new', 'approved')).toBe(false))
})
describe('role rules', () => {
  it('agent works only assigned', () => { expect(canWorkOnRequest('agent', true)).toBe(true); expect(canWorkOnRequest('agent', false)).toBe(false) })
  it('operator/admin always work', () => { expect(canWorkOnRequest('operator', false)).toBe(true); expect(canWorkOnRequest('admin', false)).toBe(true) })
  it('only operator/admin assign', () => { expect(canAssign('agent')).toBe(false); expect(canAssign('operator')).toBe(true) })
  it('client cannot delete approved', () => expect(canDeleteRequest('client', 'approved', true).ok).toBe(false))
  it('client can delete own new', () => expect(canDeleteRequest('client', 'new', true).ok).toBe(true))
  it('client cannot delete foreign', () => expect(canDeleteRequest('client', 'new', false).statusCode).toBe(403))
  it('agent cannot delete', () => expect(canDeleteRequest('agent', 'new', false).statusCode).toBe(403))
  it('inactive assignee rejected 409', () => expect(validateAssignee({ active: false, role: 'agent' }).statusCode).toBe(409))
  it('client assignee rejected 422', () => expect(validateAssignee({ active: true, role: 'client' }).statusCode).toBe(422))
})
