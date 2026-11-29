import { describe, it, expect } from 'vitest'
import { createSearchController } from '../../shared/utils/searchRace'
describe('stale search guard', () => {
  it('ignores out-of-order older response', async () => {
    let resolveFirst: (v: string) => void
    const ctrl = createSearchController<string>((q) => q === 'old' ? new Promise(r => { resolveFirst = r }) : Promise.resolve('new'))
    const p1 = ctrl.run('old')
    const p2 = ctrl.run('new')
    resolveFirst!('old-result')
    expect(await p1).toBeNull()
    expect(await p2).toBe('new')
  })
})
