import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
export const hashPassword = (p: string) => {
  const salt = randomBytes(16).toString('hex')
  return salt + ':' + scryptSync(p, salt, 64).toString('hex')
}
export const verifyPassword = (p: string, stored: string) => {
  const [salt, hash] = stored.split(':')
  return timingSafeEqual(Buffer.from(hash, 'hex'), scryptSync(p, salt, 64))
}
