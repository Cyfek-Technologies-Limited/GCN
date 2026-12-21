import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

const links = [['All Courses', '/courses'], ['Pricing Options', '/courses#section-pricing-options'], ['Episodes', '/episodes'], ['Advisory', '/advisory'], ['For Business', '/business'], ['Log In', '/users/identity'], ['FAQs', '/#faqs-accordion'], ['Contact', '/contact']]

export default function SitemapPage() {
  return <SiteFrame pathname="/sitemap"><main><section className="bg-neutral-900 u-section-padding-top u-section-padding-bottom"><div className="container bm-container-md"><h1 className="h2 text-neutral-50 vc-h1 mb-3">Sitemap</h1><ul className="bm-list rythm-y-2">{links.map(([label, href]) => <li key={label}><Link className="cta-link has-underline text-neutral-50" href={href}>{label}</Link></li>)}</ul></div></section></main></SiteFrame>
}
