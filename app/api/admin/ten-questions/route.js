import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

export const dynamic = 'force-dynamic'

const dataFile = 'data/ten-questions.json'
const maxItems = 20

export async function GET() {
  const items = await readItems()
  return Response.json({ items }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function PUT(request) {
  const access = checkAdminAccess(request)
  if (access) return access
  if (!isSameOrigin(request)) return Response.json({ error: 'Use the GCN admin dashboard.' }, { status: 403 })
  let body
  try {
    const raw = await request.text()
    if (raw.length > 64_000) return Response.json({ error: 'The episode list is too large.' }, { status: 413 })
    body = JSON.parse(raw)
  } catch {
    return Response.json({ error: 'Send a valid episode list.' }, { status: 400 })
  }

  const items = normalizeItems(body?.items)
  if (!items) return Response.json({ error: 'Check each question card and try again.' }, { status: 400 })

  await writeFile(dataPath(), JSON.stringify(items, null, 2) + '\n', 'utf8')
  return Response.json({ items }, { headers: { 'Cache-Control': 'no-store' } })
}

async function readItems() {
  try {
    return JSON.parse(await readFile(dataPath(), 'utf8'))
  } catch {
    return []
  }
}

function dataPath() {
  return join(/* turbopackIgnore: true */ process.cwd(), dataFile)
}

function isSameOrigin(request) {
  const origin = request.headers.get('origin')
  return !origin || origin === new URL(request.url).origin
}

function checkAdminAccess(request) {
  const token = process.env.GCN_ADMIN_TOKEN
  if (process.env.NODE_ENV === 'production' && !token) {
    return Response.json({ error: 'Admin editing is disabled until GCN_ADMIN_TOKEN is configured.' }, { status: 503 })
  }
  if (token && request.headers.get('authorization') !== 'Bearer ' + token) {
    return Response.json({ error: 'Enter the admin token to save changes.' }, { status: 401 })
  }
  return null
}

function normalizeItems(value) {
  if (!Array.isArray(value) || value.length > maxItems) return null
  const ids = new Set()
  const result = []

  for (const item of value) {
    const id = cleanText(item?.id, 64)
    const title = cleanText(item?.title, 80)
    const subtitle = cleanText(item?.subtitle, 180, true)
    const image = cleanText(item?.image, 500)
    const link = cleanText(item?.link, 500)
    if (!id || !/^[a-zA-Z0-9_-]+$/.test(id) || ids.has(id) || !title || !image || !isSafeImage(image) || !isSafeLink(link)) return null
    ids.add(id)
    result.push({ id, title, subtitle, image, link })
  }

  return result
}

function cleanText(value, maxLength, optional = false) {
  if (typeof value !== 'string') return optional && !value ? '' : null
  const text = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim()
  if (text.length > maxLength || (!optional && !text)) return null
  return text
}

function isSafeImage(value) {
  const localImage = value.startsWith('/gcn/') || value.startsWith('/api/admin/ten-questions/image/')
  return (localImage && !value.startsWith('//') && !value.includes('..')) || isHttps(value)
}

function isSafeLink(value) {
  return (value.startsWith('/') && !value.startsWith('//') && !value.includes('\\')) || isHttps(value)
}

function isHttps(value) {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}
