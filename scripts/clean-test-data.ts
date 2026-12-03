import { PrismaClient } from '@prisma/client'
const p = new PrismaClient()
const TEST_REQUESTS = ['E2E Кружок', 'Esc Кружок', 'SLA Кружок']
const TEST_COMMENTS = ['dup-test', 'E2E комментарий']
async function main() {
  const testReq = await p.request.findMany({ where: { circleName: { in: TEST_REQUESTS } }, select: { id: true } })
  const ids = testReq.map(r => r.id)
  await p.notification.deleteMany({ where: { OR: [{ requestId: { in: ids } }, {}] } })
  await p.comment.deleteMany({ where: { OR: [{ text: { in: TEST_COMMENTS } }, { requestId: { in: ids } }] } })
  await p.attachment.deleteMany({ where: { OR: [{ name: 'doc.png' }, { requestId: { in: ids } }] } })
  await p.request.deleteMany({ where: { id: { in: ids } } })
  console.log('🧹 тестовые данные удалены: заявок ' + ids.length)
  await p.$disconnect()
}
main()
