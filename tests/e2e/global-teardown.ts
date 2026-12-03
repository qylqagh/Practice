import { execSync } from 'node:child_process'
export default async function globalTeardown() {
  execSync('npx tsx scripts/clean-test-data.ts', { stdio: 'inherit', cwd: process.cwd() })
}
