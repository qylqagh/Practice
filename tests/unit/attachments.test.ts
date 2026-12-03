import { describe, it, expect } from 'vitest'
import { validateAttachment, ATTACH_LIMITS } from '../../shared/utils/attachments'
describe('attachment limits', () => {
  it('rejects bad mime 422', () => expect(validateAttachment({ name: 'a.exe', mime: 'application/x-msdownload', size: 10 }, 0).statusCode).toBe(422))
  it('rejects oversize 413', () => expect(validateAttachment({ name: 'a.png', mime: 'image/png', size: ATTACH_LIMITS.maxBytes + 1 }, 0).statusCode).toBe(413))
  it('rejects count overflow 409', () => expect(validateAttachment({ name: 'a.png', mime: 'image/png', size: 10 }, ATTACH_LIMITS.maxCount).statusCode).toBe(409))
  it('accepts valid png', () => expect(validateAttachment({ name: 'a.png', mime: 'image/png', size: 1024 }, 2).ok).toBe(true))
})
