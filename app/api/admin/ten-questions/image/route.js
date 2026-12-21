import { randomUUID } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

export const dynamic = 'force-dynamic'

const maxImageBytes = 5 * 1024 * 1024
const imageTypes = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
])

export async function POST(request) {
  const token = process.env.GCN_ADMIN_TOKEN
  if (process.env.NODE_ENV === 'production' && !token) {
    return Response.json({ error: 'Admin editing is disabled until GCN_ADMIN_TOKEN is configured.' }, { status: 503 })
  }
  if (token && request.headers.get('authorization') !== 'Bearer ' + token) {
    return Response.json({ error: 'Enter the admin token to upload images.' }, { status: 401 })
  }
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Use the GCN admin dashboard.' }, { status: 403 })
  }

  let form
  try {
    form = await request.formData()
  } catch {
    return Response.json({ error: 'Choose an image to upload.' }, { status: 400 })
  }

  const file = form.get('image')
  const extension = file && imageTypes.get(file.type)
  if (!file || typeof file.arrayBuffer !== 'function' || !extension) {
    return Response.json({ error: 'Use a JPG, PNG, or WebP image.' }, { status: 400 })
  }
  if (file.size > maxImageBytes) return Response.json({ error: 'Images must be 5 MB or smaller.' }, { status: 413 })

  const filename = randomUUID() + '.' + extension
  const folder = join(/* turbopackIgnore: true */ process.cwd(), 'public/gcn/uploads/ten-questions')
  await mkdir(folder, { recursive: true })
  await writeFile(join(/* turbopackIgnore: true */ folder, filename), new Uint8Array(await file.arrayBuffer()), { flag: 'wx' })

  return Response.json({ image: '/api/admin/ten-questions/image/' + filename }, { status: 201 })
}
