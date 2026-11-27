import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'
import { createRequestSchema } from '../../../shared/utils/schemas'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event, ['client'])
  const parsed = createRequestSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Проверьте поля заявки' })
  const customer = await prisma.customer.findUnique({ where: { id: parsed.data.customerId } })
  if (!customer || customer.userId !== u.id) throw createError({ statusCode: 403, message: 'Это не ваш ребенок' })
  // жёсткий анти-дубль: нельзя вторую заявку того же ребёнка на тот же кружок
  const dup = await prisma.request.findFirst({ where: { customerId: customer.id, circleName: parsed.data.circleName } })
  if (dup) throw createError({ statusCode: 409, message: 'Заявка «' + parsed.data.circleName + '» уже есть у этого ребёнка' })
  const cat = await prisma.category.findUnique({ where: { id: parsed.data.categoryId } })
  if (!cat) throw createError({ statusCode: 404, message: 'Категория не найдена' })
  return prisma.request.create({
    data: { circleName: parsed.data.circleName, categoryId: cat.id, customerId: customer.id },
    include: { category: true, customer: { select: { id: true, name: true, age: true } } },
  })
})
