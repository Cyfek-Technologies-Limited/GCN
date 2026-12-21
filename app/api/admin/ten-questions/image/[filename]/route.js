import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const dynamic = 'force-dynamic'

const mimeTypes = new Map([
  ['jpg', 'image/jpeg'],
  ['png', 'image/png'],
  ['webp', 'image/webp'],
])

export async function GET(_request, { params }) {
  const { filename } = await params
  const match = /^([a-f0-9-]{36})\.(jpg|png|webp)$/.exec(filename)
  if (!match) return new Response(null, { status: 404 })
  const [, , extension] = match

  try {
    const bytes = await readFile(join(/* turbopackIgnore: true */ process.cwd(), 'public/gcn/uploads/ten-questions', filename))
    return new Response(bytes, {
      headers: {
        'Content-Type': mimeTypes.get(extension),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    if (error.code === 'ENOENT') return new Response(null, { status: 404 })
    throw error
  }
}
