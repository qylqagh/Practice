export function createSearchController<T>(fetcher: (q: string, signal: AbortSignal) => Promise<T>) {
  let seq = 0
  let current: AbortController | null = null
  return {
    async run(q: string): Promise<T | null> {
      const id = ++seq
      current?.abort()
      const ctrl = new AbortController()
      current = ctrl
      try {
        const res = await fetcher(q, ctrl.signal)
        if (id !== seq) return null
        return res
      } catch (e) {
        if (id !== seq) return null
        throw e
      }
    },
  }
}
