import { PrismaClient } from '@prisma/client'
const p = new PrismaClient()
const LEGACY = ['E2E Кружок', 'Esc Кружок', 'SLA Кружок']
async function main() {
  const ids = (await p.request.findMany({
    where: { OR: [{ circleName: { startsWith: 'test-' } }, { circleName: { in: LEGACY } }] },
    select: { id: true }
  })).map(r => r.id)
  await p.notification.deleteMany({})
  await p.comment.deleteMany({ where: { OR: [{ text: { in: ['dup-test', 'E2E комментарий'] } }, { requestId: { in: ids } }] } })
  await p.attachment.deleteMany({ where: { OR: [{ name: 'doc.png' }, { requestId: { in: ids } }] } })
  await p.request.deleteMany({ where: { id: { in: ids } } })
  console.log('🧹 тестовые данные удалены, заявок: ' + ids.length)
  await p.$disconnect()
}
main()
