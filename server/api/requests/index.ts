import type { ApiRequest } from '~/types/api'

const mockRequests: ApiRequest[] = [
  { id: '1', childName: 'Алексей Иванов', childAge: 8, circleName: 'Футбольная школа', direction: 'sport', status: 'approved', priority: 'high', createdAt: '2023-10-01', comments: [{ id: 'c1', author: 'Админ', text: 'Документы приняты', date: '2023-10-02' }] },
  { id: '2', childName: 'Мария Петрова', childAge: 10, circleName: 'Художественная студия', direction: 'art', status: 'in_progress', priority: 'medium', createdAt: '2023-10-05', comments: [] },
  { id: '3', childName: 'Дмитрий Сидоров', childAge: 7, circleName: 'Робототехника LEGO', direction: 'science', status: 'new', priority: 'high', createdAt: '2023-10-10', comments: [] },
  { id: '4', childName: 'Анна Смирнова', childAge: 12, circleName: 'Английский язык', direction: 'languages', status: 'rejected', priority: 'low', createdAt: '2023-10-12', comments: [{ id: 'c2', author: 'Админ', text: 'Нет свободных мест', date: '2023-10-13' }] },
  { id: '5', childName: 'Иван Козлов', childAge: 9, circleName: 'Шахматный клуб', direction: 'science', status: 'approved', priority: 'medium', createdAt: '2023-10-15', comments: [] },
  { id: '6', childName: 'Елена Морозова', childAge: 6, circleName: 'Рисование и лепка', direction: 'art', status: 'new', priority: 'low', createdAt: '2023-10-18', comments: [] },
  { id: '7', childName: 'Максим Волков', childAge: 11, circleName: 'Плавание', direction: 'sport', status: 'in_progress', priority: 'high', createdAt: '2023-10-20', comments: [] },
  { id: '8', childName: 'Ольга Новикова', childAge: 8, circleName: 'Театральная студия', direction: 'art', status: 'approved', priority: 'medium', createdAt: '2023-10-22', comments: [] },
  { id: '9', childName: 'Артем Лебедев', childAge: 13, circleName: 'Python для детей', direction: 'science', status: 'new', priority: 'high', createdAt: '2023-10-25', comments: [] },
  { id: '10', childName: 'София Кузнецова', childAge: 7, circleName: 'Немецкий язык', direction: 'languages', status: 'in_progress', priority: 'low', createdAt: '2023-10-28', comments: [] },
  { id: '11', childName: 'Никита Попов', childAge: 10, circleName: 'Баскетбол', direction: 'sport', status: 'rejected', priority: 'medium', createdAt: '2023-10-30', comments: [{ id: 'c3', author: 'Админ', text: 'Проблемы с мед. справкой', date: '2023-10-31' }] },
  { id: '12', childName: 'Виктория Соколова', childAge: 9, circleName: 'Хореография', direction: 'art', status: 'approved', priority: 'high', createdAt: '2023-11-01', comments: [] },
]

export default defineEventHandler((event) => {
  const query = getQuery(event)
  
  const search = (query.search as string)?.toLowerCase() || ''
  const status = query.status as string || 'all'
  const priority = query.priority as string || 'all'
  const page = Number(query.page) || 1
  const limit = Number(query.limit) || 6
  
  let filtered = mockRequests.filter(req => {
    const matchSearch = !search || 
      req.circleName.toLowerCase().includes(search) || 
      req.childName.toLowerCase().includes(search)
    
    const matchStatus = status === 'all' || req.status === status
    const matchPriority = priority === 'all' || req.priority === priority
    
    return matchSearch && matchStatus && matchPriority
  })
  
  const total = filtered.length
  const start = (page - 1) * limit
  const end = start + limit
  const data = filtered.slice(start, end)
  
  return {
    data,
    total,
    page,
    limit
  }
})
