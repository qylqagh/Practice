import { getArticle } from '../../../shared/content/articles'
export default defineEventHandler((event) => {
  const a = getArticle(getRouterParam(event, 'slug') || '')
  if (!a) throw createError({ statusCode: 404, statusMessage: 'Статья не найдена' })
  return a
})
