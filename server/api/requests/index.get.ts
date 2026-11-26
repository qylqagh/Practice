import { mockRequests } from '../../../app/server/utils/db'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const search = (query.search as string)?.toLowerCase() || ''
  const status = query.status as string || 'all'
  const priority = query.priority as string || 'all'
  const page = Number(query.page) || 1
  const limit = Number(query.limit) || 6

  let filtered = mockRequests.filter(req => {
    const matchSearch = !search || req.circleName.toLowerCase().includes(search) || req.childName.toLowerCase().includes(search)
    const matchStatus = status === 'all' || req.status === status
    const matchPriority = priority === 'all' || req.priority === priority
    return matchSearch && matchStatus && matchPriority
  })

  const total = filtered.length
  const start = (page - 1) * limit
  return { data: filtered.slice(start, start + limit), total, page, limit }
})