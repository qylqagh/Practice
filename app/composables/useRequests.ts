export type RequestStatus = 'new' | 'in_progress' | 'approved' | 'rejected'
export type RequestPriority = 'low' | 'medium' | 'high'

export interface Request {
  id: string
  childName: string
  childAge: number
  circleName: string
  direction: string
  status: RequestStatus
  priority: RequestPriority
  createdAt: string
  comments: { id: string, author: string, text: string, date: string }[]
}

const mockRequests: Request[] = [
  { id: '1', childName: 'Алексей Иванов', childAge: 8, circleName: 'Футбольная школа', direction: 'Спорт', status: 'approved', priority: 'high', createdAt: '2023-10-01', comments: [{ id: 'c1', author: 'Админ', text: 'Документы приняты', date: '2023-10-02' }] },
  { id: '2', childName: 'Мария Петрова', childAge: 10, circleName: 'Художественная студия', direction: 'Искусство', status: 'in_progress', priority: 'medium', createdAt: '2023-10-05', comments: [] },
  { id: '3', childName: 'Дмитрий Сидоров', childAge: 7, circleName: 'Робототехника LEGO', direction: 'Наука', status: 'new', priority: 'high', createdAt: '2023-10-10', comments: [] },
  { id: '4', childName: 'Анна Смирнова', childAge: 12, circleName: 'Английский язык', direction: 'Языки', status: 'rejected', priority: 'low', createdAt: '2023-10-12', comments: [{ id: 'c2', author: 'Админ', text: 'Нет свободных мест', date: '2023-10-13' }] },
  { id: '5', childName: 'Иван Козлов', childAge: 9, circleName: 'Шахматный клуб', direction: 'Наука', status: 'approved', priority: 'medium', createdAt: '2023-10-15', comments: [] },
  { id: '6', childName: 'Елена Морозова', childAge: 6, circleName: 'Рисование и лепка', direction: 'Искусство', status: 'new', priority: 'low', createdAt: '2023-10-18', comments: [] },
  { id: '7', childName: 'Максим Волков', childAge: 11, circleName: 'Плавание', direction: 'Спорт', status: 'in_progress', priority: 'high', createdAt: '2023-10-20', comments: [] },
  { id: '8', childName: 'Ольга Новикова', childAge: 8, circleName: 'Театральная студия', direction: 'Искусство', status: 'approved', priority: 'medium', createdAt: '2023-10-22', comments: [] },
  { id: '9', childName: 'Артем Лебедев', childAge: 13, circleName: 'Python для детей', direction: 'Наука', status: 'new', priority: 'high', createdAt: '2023-10-25', comments: [] },
  { id: '10', childName: 'София Кузнецова', childAge: 7, circleName: 'Немецкий язык', direction: 'Языки', status: 'in_progress', priority: 'low', createdAt: '2023-10-28', comments: [] },
  { id: '11', childName: 'Никита Попов', childAge: 10, circleName: 'Баскетбол', direction: 'Спорт', status: 'rejected', priority: 'medium', createdAt: '2023-10-30', comments: [{ id: 'c3', author: 'Админ', text: 'Проблемы с мед. справкой', date: '2023-10-31' }] },
  { id: '12', childName: 'Виктория Соколова', childAge: 9, circleName: 'Хореография', direction: 'Искусство', status: 'approved', priority: 'high', createdAt: '2023-11-01', comments: [] },
]

export const useRequests = () => {
  const requests = ref<Request[]>(mockRequests)
  const getRequestById = (id: string) => requests.value.find(r => r.id === id)
  return { requests, getRequestById }
}
