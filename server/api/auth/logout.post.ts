import { prisma } from '../../utils/prisma'
export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'wf_session')
  if (token) await prisma.session.deleteMany({ where: { token } })
  deleteCookie(event, 'wf_session', { path: '/' })
  return { ok: true }
})
