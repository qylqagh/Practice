import { prisma } from '../utils/prisma'
export const listCategories = () => prisma.category.findMany({ orderBy: { name: 'asc' } })
