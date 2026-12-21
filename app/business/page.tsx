import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

export default function BusinessPage() {
  return <SiteFrame pathname="/business"><main><section className="bg-neutral-900 u-section-padding-top u-section-padding-bottom"><div className="container bm-container-md"><h1 className="h2 text-neutral-50 vc-h1 mb-3">GCN for Business</h1><p className="text-neutral-200">Explore practical business masterclasses for your team. Contact GCN to discuss group access and pricing.</p><ul className="bm-list rythm-y-2"><li><Link className="cta-link has-underline text-neutral-50" href="/courses">Browse masterclasses</Link></li><li><Link className="cta-link has-underline text-neutral-50" href="/contact">Contact GCN</Link></li></ul></div></section></main></SiteFrame>
}
