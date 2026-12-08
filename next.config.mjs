import { assetHosts, compiledStylesheet } from './lib/site-files.mjs'

export default {
  outputFileTracingIncludes: {
    '/*': [
      './' + compiledStylesheet,
      './www.bbcmaestro.com/*',
      ...assetHosts.map(host => './' + host + '/**/*'),
    ],
  },
}
