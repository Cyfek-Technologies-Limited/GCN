import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

export default function PrivacyPage() {
  return <SiteFrame pathname="/privacy"><main><section className="bg-neutral-900 u-section-padding-top u-section-padding-bottom"><div className="container bm-container-md"><h1 className="h2 text-neutral-50 vc-h1 mb-3">Privacy</h1><p className="text-neutral-200">Read the Great Conversation Network’s published privacy policy.</p><a className="btn btn-primary" target="_blank" rel="noopener noreferrer" href="https://greatconversationnetwork.com/privacy-policy/">Open the GCN privacy policy (opens in a new tab)</a><p><Link className="cta-link has-underline text-neutral-50" href="/contact">Contact GCN</Link></p></div></section></main></SiteFrame>
}
