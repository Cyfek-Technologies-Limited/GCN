import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { extname } from 'node:path'
import { assetHosts, compiledStylesheet, stylesheet } from '../../../../lib/site-files.mjs'

const contentTypes: Record<string, string> = {
  '.css': 'text/css; charset=utf-8', '.eot': 'application/vnd.ms-fontobject', '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2',
}

export async function GET(request: Request, { params }: { params: Promise<{ host: string; path: string[] }> }) {
  const { host, path = [] } = await params
  if (!assetHosts.includes(host) || !path.length || !path.every(segment => /^[a-zA-Z0-9_.=+@ -]+$/.test(segment) && !/[. ]$/.test(segment))) {
    return new Response(null, { status: 404 })
  }
  const pathname = path.join('/')
  const type = contentTypes[extname(pathname).toLowerCase()]
  if (!type) return new Response(null, { status: 404 })
  const file = host + '/' + pathname === stylesheet ? compiledStylesheet : host + '/' + pathname
  try {
    return new Response(await readFile(join(process.cwd(), file)), {
      headers: { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' },
    })
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT' && (error as NodeJS.ErrnoException).code !== 'EISDIR') throw error
    const external = new URL('https://' + host + '/' + path.map(encodeURIComponent).join('/'))
    external.search = new URL(request.url).search
    return Response.redirect(external, 302)
  }
}
