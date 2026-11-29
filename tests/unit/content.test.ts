import { describe, it, expect } from 'vitest'
import { ARTICLES, FAQ } from '../../shared/content/articles'
describe('content integrity', () => {
  it('unique slugs', () => expect(new Set(ARTICLES.map(a => a.slug)).size).toBe(ARTICLES.length))
  it('unique titles', () => expect(new Set(ARTICLES.map(a => a.title)).size).toBe(ARTICLES.length))
  it('unique descriptions', () => expect(new Set(ARTICLES.map(a => a.description)).size).toBe(ARTICLES.length))
  it('faq non-empty', () => expect(FAQ.length).toBeGreaterThan(5))
})
