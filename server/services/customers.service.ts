import { prisma } from '../utils/prisma'
export const listCustomers = (u: any) => u.role === 'client'
  ? prisma.customer.findMany({ where: { userId: u.id }, select: { id: true, name: true, age: true }, orderBy: { name: 'asc' } })
  : prisma.customer.findMany({ include: { user: { select: { name: true, login: true } } } })
export const createCustomer = (u: any, data: { name: string; age: number }) =>
  prisma.customer.create({ data: { name: data.name, age: data.age, userId: u.id }, select: { id: true, name: true, age: true } })
export const deleteCustomer = async (u: any, id: string) => {
  const customer = await prisma.customer.findUnique({ where: { id } })
  if (!customer || customer.userId !== u.id) throw createError({ statusCode: 403, message: 'Это не ваш ребенок' })
  const hasRequests = await prisma.request.count({ where: { customerId: id } })
  if (hasRequests > 0) throw createError({ statusCode: 409, message: 'Нельзя удалить: у ребенка есть заявки' })
  await prisma.customer.delete({ where: { id } })
  return { ok: true }
}
