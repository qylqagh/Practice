import { PrismaClient } from '@prisma/client'
const p = new PrismaClient()
p.notification.deleteMany().then(() => { console.log('🧹 тестовые уведомления удалены'); return p.$disconnect() })
