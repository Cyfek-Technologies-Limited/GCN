import episodes from './gcn-episodes.json'
import { advisoryPage, advisoryEnquiryPage } from './gcn-advisory.js'

const contact = '/contact'
const catalog = '/courses'
const pricing = '/#section-pricing-options'

const informationPages = new Map([
  ['business', {
    title: 'GCN for Business',
    description: 'Explore practical business masterclasses for your team. Contact GCN to discuss group access and pricing.',
    links: [['Browse masterclasses', catalog], ['Contact GCN', contact]],
  }],
  ['contact', {
    title: 'Contact GCN',
    description: 'For membership, team learning, and course enquiries, use the Great Conversation Network contact page.',
    external: ['Open the GCN contact page', 'https://greatconversationnetwork.com/contact/'],
  }],
  ['users/identity', {
    title: 'Log In',
    description: 'Sign-in is not available on this site yet. For help accessing a course you purchased, contact GCN.',
    links: [['Contact GCN', contact], ['Browse masterclasses', catalog]],
  }],
  ['privacy', {
    title: 'Privacy',
    description: 'Read the Great Conversation Network’s published privacy policy.',
    external: ['Open the GCN privacy policy', 'https://greatconversationnetwork.com/privacy-policy/'],
  }],
  ['terms', {
    title: 'Terms',
    description: 'Read the Great Conversation Network’s published terms of service.',
    external: ['Open the GCN terms of service', 'https://greatconversationnetwork.com/terms-of-service/'],
  }],
  ['cookies', {
    title: 'Cookies',
    description: 'Read the Great Conversation Network’s published cookies policy.',
    external: ['Open the GCN cookies policy', 'https://greatconversationnetwork.com/cookies-policy/'],
  }],
  ['sitemap', {
    title: 'Sitemap',
    links: [
      ['All Courses', catalog], ['Pricing Options', pricing], ['Episodes', '/episodes'],
      ['Advisory', '/advisory'], ['For Business', '/business'], ['Log In', '/users/identity'],
      ['FAQs', '/#faqs-accordion'], ['Contact', contact],
    ],
  }],
])

export function renderNavigationPage(pathname, document) {
  let title
  let body

  if (pathname === 'advisory' || pathname === 'advisory/enquiry') {
    title = pathname === 'advisory' ? 'Advisory' : 'Advisory Enquiry'
    body = pathname === 'advisory' ? advisoryPage() : advisoryEnquiryPage()
  } else if (pathname === 'courses' || pathname === 'all-courses') {
    title = 'All Courses'
    const courses = document.split('<!-- gcn:course-catalog:start -->')[1]
      .split('<!-- gcn:course-catalog:end -->')[0]
    body = section(title, '<p class="text-neutral-200">Browse GCN’s masterclasses and select a course for details, pricing, and a preview.</p>') +
      '<div class="bg-neutral-900 u-section-padding-bottom"><div class="bm-homepage__content-start">' +
      courses + '</div></div>'
  } else if (pathname === 'episodes') {
    title = 'GCN Episodes'
    body = section(title, linkList(Object.entries(episodes).map(([slug, episode]) => (
      [episode.title, '/episodes/' + slug]
    ))))
  } else if (pathname.startsWith('episodes/')) {
    const slug = pathname.slice('episodes/'.length)
    if (!Object.hasOwn(episodes, slug)) return null
    const episode = episodes[slug]
    title = episode.title
    const source = new URL(episode.source)
    const watchLabel = source.hostname === 'www.youtube.com' ? 'Watch on YouTube' : 'Watch on GCN'
    body = section(title, `
      <p class="text-neutral-200">${escapeHtml(episode.group)}</p>
      <img class="img-fluid d-block mb-4" src="${escapeHtml(episode.image)}" alt="">
      ${externalLink([watchLabel, episode.source])}
      ${linkList([['All episodes', '/episodes']])}
    `)
  } else {
    const page = informationPages.get(pathname)
    if (!page) return null
    title = page.title
    body = section(title, `
      ${page.description ? '<p class="text-neutral-200">' + escapeHtml(page.description) + '</p>' : ''}
      ${page.links ? linkList(page.links) : ''}
      ${page.external ? externalLink(page.external) : ''}
    `)
  }

  return document
    .replace(/<title>[^<]*<\/title>/, () => '<title>' + escapeHtml(title) + ' | GCN</title>')
    .replace(/(<main\b[^>]*>)[\s\S]*?(<\/main>)/, (_, open, close) => open + body + close)
}

function section(title, content) {
  return `<section class="bg-neutral-900 u-section-padding-top u-section-padding-bottom">
    <div class="container bm-container-md">
      <h1 class="h2 text-neutral-50 vc-h1 mb-3">${escapeHtml(title)}</h1>
      ${content}
    </div>
  </section>`
}

function linkList(links) {
  return '<ul class="bm-list rythm-y-2">' + links.map(([label, href]) => (
    '<li><a class="cta-link has-underline text-neutral-50" href="' + escapeHtml(href) + '">' + escapeHtml(label) + '</a></li>'
  )).join('') + '</ul>'
}

function externalLink([label, href]) {
  return '<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="' +
    escapeHtml(href) + '">' + escapeHtml(label) + ' (opens in a new tab)</a>'
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}
