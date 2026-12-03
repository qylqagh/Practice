import { execSync } from 'node:child_process'
export default async function globalTeardown() {
  execSync('npx tsx scripts/clean-notifications.ts', { stdio: 'inherit', cwd: process.cwd() })
}
