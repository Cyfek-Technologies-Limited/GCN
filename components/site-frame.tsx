import Link from 'next/link'
import type { ReactNode } from 'react'

const links = [
  ['about', 'About Us', '/#about'],
  ['advisory', 'Advisory Services', '/advisory'],
  ['contact', 'Contact Us', '/contact'],
  ['membership', 'Membership', '/join-community'],
  ['newsroom', 'Newsroom', '/newsroom'],
  ['episodes', 'The 10 Questions', '/episodes?category=10-questions'],
  ['partner', 'Partner with Us', '/#contact'],
  ['join', 'Join the Community', '/join-community'],
] as const

export function SiteHeader({ pathname }: { pathname: string }) {
  const active = pathname === '/' ? 'about'
    : pathname === '/advisory' ? 'advisory'
    : pathname === '/contact' ? 'contact'
    : pathname === '/join-community' || pathname === '/membership' ? 'membership'
    : pathname === '/newsroom' || pathname.startsWith('/newsroom/') ? 'newsroom'
    : pathname === '/episodes' || pathname.startsWith('/episodes/') ? 'episodes' : ''

  return <header className="mock-header">
    <Link className="mock-brand" href="/" aria-label="GCN home"><img src="/gcn/logo.jpeg" alt=""/><b>GCN</b></Link>
    <nav aria-label="Main navigation">{links.map(([key, label, href]) => <Link key={key} href={href} className={`${active === key ? 'is-active ' : ''}${key === 'join' ? 'mock-join' : ''}`} aria-current={active === key ? 'page' : undefined}>{label}</Link>)}</nav>
    <Link className="mock-hamburger" href="/menu" aria-label="Open navigation"><span/><span/><span/></Link>
  </header>
}

export function SiteFooter() {
  return <footer className="mock-footer">
    <Link href="/" className="mock-brand"><img src="/gcn/logo.jpeg" alt=""/><b>GCN</b></Link>
    <nav aria-label="Legal and contact"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><Link href="/cookies">Cookies Policy</Link><Link href="/contact">Contact Us</Link></nav>
    <p>© 2026 Great Conversation Network Limited. All rights reserved.</p>
  </footer>
}

export function SiteFrame({ pathname, children }: { pathname: string; children: ReactNode }) {
  return <><SiteHeader pathname={pathname}/>{children}<SiteFooter/></>
}
