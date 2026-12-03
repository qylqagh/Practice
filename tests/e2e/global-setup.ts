import { execSync } from 'node:child_process'

const run = (cmd: string) => execSync(cmd, { stdio: 'inherit', cwd: process.cwd() })

async function withRetry<T>(fn: () => T, attempts: number, delay: number): Promise<T> {
  let lastErr: any
  for (let i = 1; i <= attempts; i++) {
    try { return fn() }
    catch (e) {
      lastErr = e
      if (i < attempts) {
        console.log('[global-setup] попытка ' + i + ' не удалась, жду ' + delay + 'мс...')
        await new Promise(r => setTimeout(r, delay))
      }
    }
  }
  throw lastErr
}

export default async function globalSetup() {
  console.log('[global-setup] миграции...')
  await withRetry(() => run('npx prisma migrate deploy'), 2, 3000)
  console.log('[global-setup] seed...')
  await withRetry(() => run('npx prisma db seed'), 2, 3000)
  console.log('[global-setup] готово')
}
