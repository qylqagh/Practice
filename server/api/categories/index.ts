import type { ApiCategory } from '~/types/api'

const categories: ApiCategory[] = [
  { id: 'sport', name: 'Спорт', icon: '⚽' },
  { id: 'art', name: 'Искусство', icon: '🎨' },
  { id: 'science', name: 'Наука', icon: '🔬' },
  { id: 'languages', name: 'Языки', icon: '🗣️' }
]

export default defineEventHandler(() => categories)