import { login } from '../../services/auth.service'
export default defineEventHandler(async (event) => {
  const b = await readBody(event)
  return login(event, String(b?.login || ''), String(b?.password || ''))
})
