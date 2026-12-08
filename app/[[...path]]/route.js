import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import {
  assetHosts,
  compiledStylesheet,
  documentFile,
  stylesheet,
} from '../../lib/site-files.mjs'
import { renderNavigationPage } from '../../lib/gcn-navigation.js'

export const dynamic = 'force-dynamic'

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.eot': 'application/vnd.ms-fontobject',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

export async function GET(request, { params }) {
  const { path = [] } = await params
  const [host, ...assetPath] = path
  const pathname = path.join('/')
  const url = new URL(request.url)

  if (!pathname || pathname === 'index.html' || pathname === documentFile) {
    return fileResponse(documentFile, 'text/html; charset=utf-8')
  }

  if (pathname === 'site.webmanifest' || pathname === 'www.bbcmaestro.com/site.webmanifest') {
    return fileResponse('www.bbcmaestro.com/site.webmanifest', contentTypes['.webmanifest'])
  }

  if (assetHosts.includes(host) && assetPath.length && assetPath.every(isAssetSegment)) {
    const contentType = contentTypes[extname(pathname).toLowerCase()]
    if (!contentType) return new Response(null, { status: 404 })

    const asset = pathname === stylesheet ? compiledStylesheet : pathname
    const result = await fileResponse(asset, contentType)
    if (result.status !== 404 || asset === compiledStylesheet) return result

    const remotePath = assetPath.map(encodeURIComponent).join('/')
    return Response.redirect('https://' + host + '/' + remotePath + url.search, 302)
  }

  if (pathname === 'plans' || pathname === 'subscribe' || pathname === 'users/sign_up') {
    return Response.redirect(new URL('/courses#section-pricing-options', url), 302)
  }

  const markup = await readFile(join(process.cwd(), 'www.bbcmaestro.com', 'index.html'), 'utf8')
  const page = renderNavigationPage(pathname, markup, url.searchParams.get('category'))
  if (page) {
    return new Response(page, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
    })
  }

  return new Response('Page not found', { status: 404 })
}

function isAssetSegment(segment) {
  return /^[a-zA-Z0-9_.=+@ -]+$/.test(segment) && !/[. ]$/.test(segment)
}

async function fileResponse(file, contentType) {
  try {
    const body = await readFile(join(/* turbopackIgnore: true */ process.cwd(), file))
    return new Response(body, {
      headers: { 'Content-Type': contentType, 'X-Content-Type-Options': 'nosniff' },
    })
  } catch (error) {
    if (error.code !== 'ENOENT' && error.code !== 'EISDIR') throw error
    return new Response(null, { status: 404 })
  }
}

