import { assetHosts } from './lib/site-files.mjs'

const nextConfig = {
  outputFileTracingIncludes: {
    '/*': [
      './.generated/site.css',
      './www.bbcmaestro.com/*',
      './data/*',
      ...assetHosts.map(host => './' + host + '/**/*'),
    ],
  },
  async rewrites() {
    return assetHosts.map(host => ({
      source: '/' + host + '/:path*',
      destination: '/asset-proxy/' + host + '/:path*',
    }))
  },
}

export default nextConfig
