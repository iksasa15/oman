#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const fail = []
const pass = []
const started = Date.now()

function ok(name, detail = '') {
  pass.push(`${name}${detail ? ` — ${detail}` : ''}`)
}
function bad(name, detail) {
  fail.push(`${name} — ${detail}`)
}

const data = readFileSync(path.join(root, 'src/data.ts'), 'utf8')
for (const id of ['2026-1620', '2026-630', '2026-3-khasab', '17-2024-GSTB', '2026-286']) {
  if (data.includes(`id: '${id}'`)) ok(`مناقصة ${id}`)
  else bad(`مناقصة ${id}`, 'غير موجودة في data.ts')
}

for (const file of [
  'public/invoices/INV-SEED-01-cement-ok.pdf',
  'public/invoices/INV-SEED-02-steel-plus5.pdf',
  'public/invoices/INV-SEED-03-icv-expired.pdf',
]) {
  const full = path.join(root, file)
  if (existsSync(full)) ok(file, `${readFileSync(full).length} بايت`)
  else bad(file, 'الملف مفقود')
}

if (data.includes("kind: 'ok'") && data.includes("kind: 'price'") && data.includes("kind: 'icv'")) {
  ok('أنواع الفواتير الثلاث')
} else bad('أنواع الفواتير', 'ناقص ok/price/icv')

if (data.includes("icvExpiresOn: '2025-12-31'")) ok('شهادة ICV منتهية')
else bad('شهادة ICV', 'تاريخ الانتهاء غير موجود')

const pages = ['Dashboard', 'Tenders', 'Guardian', 'ICV', 'Extract', 'Rehearsal', 'Nda']
for (const page of pages) {
  const file = path.join(root, 'src/pages', `${page}.tsx`)
  if (existsSync(file)) ok(`صفحة ${page}`)
  else bad(`صفحة ${page}`, 'مفقودة')
}

const elapsed = Date.now() - started
console.log(`فحوصات الملفات: ${pass.length} ناجح / ${fail.length} فاشل — ${elapsed}ms`)
for (const line of pass) console.log(`  OK  ${line}`)
for (const line of fail) console.log(`  FAIL ${line}`)

const port = process.env.DRY_RUN_PORT || '5173'
const base = `http://127.0.0.1:${port}`

async function curl(pathname) {
  const t0 = Date.now()
  const response = await fetch(base + pathname, { signal: AbortSignal.timeout(8000) })
  const text = await response.text()
  return { status: response.status, ms: Date.now() - t0, html: text.includes('id="root"') || text.includes('مجـان') }
}

function startVite() {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', ['run', 'dev', '--', '--host', '127.0.0.1', '--port', port], {
      cwd: root,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    const timer = setTimeout(() => reject(new Error('vite startup timeout')), 20000)
    child.stdout.on('data', (buf) => {
      if (String(buf).includes('Local:')) {
        clearTimeout(timer)
        resolve(child)
      }
    })
    child.on('error', reject)
  })
}

let server
try {
  await curl('/')
} catch {
  console.log('تشغيل خادم التطوير للبروفة...')
  server = await startVite()
}

const routes = ['/', '/tenders', '/guardian', '/icv', '/extract', '/rehearsal', '/nda', '/invoices/INV-SEED-01-cement-ok.pdf']
for (const route of routes) {
  try {
    const result = await curl(route)
    if (result.status === 200 && result.ms < 4000) ok(`HTTP ${route}`, `${result.ms}ms`)
    else bad(`HTTP ${route}`, `status ${result.status} في ${result.ms}ms`)
  } catch (error) {
    bad(`HTTP ${route}`, error instanceof Error ? error.message : 'فشل')
  }
}

if (server) server.kill()

console.log('\nالنتيجة النهائية')
console.log(`نجح: ${pass.length}`)
console.log(`فشل: ${fail.length}`)
if (fail.length) {
  process.exitCode = 1
}
