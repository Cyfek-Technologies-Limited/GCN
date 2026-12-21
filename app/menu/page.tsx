import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

const links = [
  ['About Us', '/#about'],
  ['Advisory Services', '/advisory'],
  ['Contact Us', '/contact'],
  ['Membership', '/join-community'],
  ['Newsroom', '/newsroom'],
  ['The 10 Questions', '/episodes?category=10-questions'],
  ['Partner with Us', '/#contact'],
]

export default function MenuPage() {
  return <SiteFrame pathname="/menu">
    <main className="mock-menu">
      <nav aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
      </nav>
      <footer>© 2026 Great Conversation Network Limited. All rights reserved.</footer>
    </main>
  </SiteFrame>
}
