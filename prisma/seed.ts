import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../server/utils/password'
const prisma = new PrismaClient()
async function main() {
  await prisma.comment.deleteMany(); await prisma.session.deleteMany(); await prisma.request.deleteMany()
  await prisma.customer.deleteMany(); await prisma.category.deleteMany(); await prisma.user.deleteMany()
  const [sport, art, science, lang] = await Promise.all([
    prisma.category.create({ data: { name: 'Спорт', icon: '⚽' } }),
    prisma.category.create({ data: { name: 'Искусство', icon: '🎨' } }),
    prisma.category.create({ data: { name: 'Наука', icon: '🔬' } }),
    prisma.category.create({ data: { name: 'Языки', icon: '🗣️' } }),
  ])
  const mk = (login: string, name: string, role: any, extra: any = {}) => prisma.user.create({ data: { login, name, role, password: hashPassword(login + '123'), ...extra } })
  const client1 = await mk('ivanov', 'Иван Иванов', 'client')
  const client2 = await mk('petrova', 'Мария Петрова', 'client')
  const client3 = await mk('sidorov', 'Дмитрий Сидоров', 'client')
  const operator = await mk('operator', 'Олег Смирнов', 'operator')
  const agent1 = await mk('agent1', 'Анна Петрова', 'agent')
  const agent2 = await mk('agent2', 'Борис Сидоров', 'agent')
  await mk('agent3', 'Пётр Уволин', 'agent', { active: false, inactiveReason: 'уволен 01.10.2026' })
  await mk('admin', 'Админ Системы', 'admin')
  const c1 = await prisma.customer.create({ data: { name: 'Алексей Иванов', age: 8, userId: client1.id } })
  const c2 = await prisma.customer.create({ data: { name: 'Елена Иванова', age: 6, userId: client1.id } })
  const c3 = await prisma.customer.create({ data: { name: 'Дмитрий Петров', age: 7, userId: client2.id } })
  const c4 = await prisma.customer.create({ data: { name: 'София Петрова', age: 9, userId: client2.id } })
  const c5 = await prisma.customer.create({ data: { name: 'Максим Сидоров', age: 10, userId: client3.id } })
  const c6 = await prisma.customer.create({ data: { name: 'Виктория Сидорова', age: 8, userId: client3.id } })
  const rows: any[] = [
    ['Футбольная школа', sport, 'approved', 'high', c1, agent1],
    ['Шахматный клуб', science, 'in_progress', 'medium', c1, agent2],
    ['Плавание', sport, 'new', 'high', c1, null],
    ['Рисование и лепка', art, 'new', 'low', c2, null],
    ['Хореография', art, 'approved', 'medium', c2, agent1],
    ['Английский язык', lang, 'rejected', 'low', c2, null],
    ['Робототехника LEGO', science, 'new', 'high', c3, null],
    ['Python для детей', science, 'in_progress', 'high', c3, agent2],
    ['Баскетбол', sport, 'rejected', 'medium', c3, null],
    ['Театральная студия', art, 'approved', 'medium', c4, agent1],
    ['Немецкий язык', lang, 'in_progress', 'low', c4, agent2],
    ['Художественная студия', art, 'new', 'low', c4, null],
    ['Карате', sport, 'new', 'high', c5, null],
    ['Программирование', science, 'in_progress', 'medium', c5, agent1],
    ['Танцы', art, 'approved', 'low', c6, agent2],
    ['Французский язык', lang, 'new', 'medium', c6, null],
  ]
  for (const [circleName, cat, status, priority, cust, asg] of rows) {
    const r = await prisma.request.create({ data: { circleName, categoryId: cat.id, status, priority, customerId: cust.id, assigneeId: asg ? asg.id : null } })
    if (status === 'approved') await prisma.comment.create({ data: { text: 'Место в группе подтверждено, ждём вас!', authorId: agent1.id, requestId: r.id } })
    if (status === 'rejected') await prisma.comment.create({ data: { text: 'К сожалению, нет свободных мест.', authorId: operator.id, requestId: r.id } })
  }
  for (const s of [{ priority: 'critical', label: 'Critical', hours: 4 }, { priority: 'high', label: 'High', hours: 24 }, { priority: 'medium', label: 'Normal', hours: 72 }, { priority: 'low', label: 'Low', hours: 168 }]) {
    await prisma.slaSetting.upsert({ where: { priority: s.priority }, update: {}, create: s })
  }
  await prisma.request.updateMany({ where: { status: { in: ['approved', 'rejected'] }, closedAt: null }, data: { closedAt: new Date() } })
  console.log('🌱 Seed готов!')
}
main().finally(() => prisma.$disconnect())
