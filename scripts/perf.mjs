import { spawn, execSync } from 'node:child_process'
import http from 'node:http'
import fs from 'node:fs'
const PAGES = [ { path: '/', marker: 'WorkFlow' }, { path: '/faq', marker: 'Частые вопросы' }, { path: '/help', marker: 'Центр помощи' }, { path: '/articles', marker: 'Статьи' }, { path: '/articles/kak-vybrat-kruzhok', marker: 'Как выбрать' } ]
function get(url) { return new Promise((res, rej) => { const t0 = Date.now(); http.get(url, (r) => { const ttfb = Date.now() - t0; let body = ''; r.on('data', c => body += c); r.on('end', () => res({ status: r.statusCode, ttfb, body })); }).on('error', rej) }) }
async function ready(base, ms) { const t = Date.now(); while (Date.now() - t < ms) { try { await get(base + '/'); return true } catch { await new Promise(r => setTimeout(r, 1000)) } } throw new Error('server not ready ' + base) }
async function jsBytes(base, html) { const srcs = [...html.matchAll(/(?:src|href)="(\/_nuxt\/[^"]+\.js)"/g)].map(m => m[1]); let total = 0; for (const s of [...new Set(srcs)]) { try { const r = await get(base + s); total += Buffer.byteLength(r.body) } catch {} } return total }
function kill(proc) { try { if (process.platform === 'win32') execSync('taskkill /F /T /PID ' + proc.pid, { stdio: 'ignore' }); else proc.kill('SIGKILL') } catch {} }
async function measure(base) { const rows = []; for (const p of PAGES) { const r = await get(base + p.path); const js = await jsBytes(base, r.body); rows.push({ path: p.path, status: r.status, ttfb: r.ttfb, html: Buffer.byteLength(r.body), js, content: r.body.includes(p.marker) }) } return rows }
async function main() {
  console.log('Baseline: dev SSR...');
  const dev = spawn('npx nuxt dev --port 3200', { shell: true, stdio: 'ignore' });
  await ready('http://localhost:3200', 120000);
  const before = await measure('http://localhost:3200'); kill(dev);
  console.log('After: prod build...');
  execSync('npm run build', { stdio: 'inherit' });
  const prod = spawn('node .output/server/index.mjs', { shell: true, env: { ...process.env, PORT: '3100' }, stdio: 'ignore' });
  await ready('http://localhost:3100', 60000);
  const after = await measure('http://localhost:3100'); kill(prod);
  const fmt = (rows) => '| Страница | Статус | TTFB мс | HTML байт | Initial JS байт | Контент в HTML |\n|---|---|---|---|---|---|\n' + rows.map(r => '| ' + r.path + ' | ' + r.status + ' | ' + r.ttfb + ' | ' + r.html + ' | ' + r.js + ' | ' + (r.content ? 'да' : 'НЕТ') + ' |').join('\n')
  const table = '### Baseline (до)\n' + fmt(before) + '\n\n### After (после)\n' + fmt(after)
  const md = fs.readFileSync('docs/PERFORMANCE.md', 'utf8').replace(/<!-- PERF:START -->[\s\S]*<!-- PERF:END -->/, '<!-- PERF:START -->\n' + table + '\n<!-- PERF:END -->')
  fs.writeFileSync('docs/PERFORMANCE.md', md)
  fs.writeFileSync('docs/perf-results.json', JSON.stringify({ before, after }, null, 2))
  console.log('✅ PERFORMANCE.md заполнен реальными замерами');
}
main().catch(e => { console.error(e); process.exit(1) })
