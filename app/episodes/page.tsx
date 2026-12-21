import Link from 'next/link'
import episodes from '../../lib/gcn-episodes.json'
import { SiteFrame } from '../../components/site-frame'

const categories = [
  ['all', 'All episodes'],
  ['10-questions', '10 Questions'],
  ['talk-shows', 'Talk Shows'],
  ['pick-a-sideshow', 'Sideshows'],
] as const

export default async function EpisodesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category = 'all' } = await searchParams
  const active = categories.some(([key]) => key === category) ? category : 'all'
  const items = Object.entries(episodes).filter(([, episode]) => active === 'all' || episode.group === categories.find(([key]) => key === active)?.[1])
  return <SiteFrame pathname="/episodes">
    <main>
      <section className="bg-neutral-900 u-section-padding-bottom"><div className="container bm-container-md u-section-padding-top">
        <h1 className="h2 d-inline-block text-neutral-50 mb-0 vc-h1">All Episodes</h1>
        <nav className="vc-courses__filters mb-0 mr-0 mt-0" aria-label="Episode categories"><div className="vc-overflow-shadow vc-overflow-shadow--padded position-relative overflow-auto h-100"><div className="vc-courses__container align-items-center d-flex flex-row">
          {categories.map(([key, label]) => <Link key={key} className={`btn btn-pill mr-2 mr-md-3${active === key ? ' btn-pill--active' : ''}${key === 'all' ? ' vc-courses__button' : ''}`} href={key === 'all' ? '/episodes' : `/episodes?category=${key}`} aria-current={active === key ? 'page' : undefined}>{label}</Link>)}
        </div></div></nav>
        <ul className="vc-courses__gallery mb-0" id="section-episodes-gallery">
          {active === 'all' && <li className="vc-courses__gallery__poster"><Link className="vc-poster position-relative" href="/courses"><div className="vc-poster__background"><picture><img src="/gcn/hero-poster.webp" alt="" loading="lazy"/></picture></div><div className="vc-poster__copy"><h2 className="vc-poster__title mb-0 text-tertiary">GCN Masterclass</h2><p className="vc-poster__subtitle text-neutral-250 font-xs mt-2 mt-md-3 mb-0">Explore practical business courses</p></div></Link></li>}
          {items.map(([slug, episode]) => <li className="vc-courses__gallery__poster" key={slug}><Link className="vc-poster position-relative" href={`/episodes/${slug}`}><div className="vc-poster__background"><picture><img src={episode.image} alt="" loading="lazy"/></picture></div><div className="vc-poster__copy"><h2 className="vc-poster__title mb-0 text-tertiary">{episode.title}</h2><p className="vc-poster__subtitle text-neutral-250 font-xs mt-2 mt-md-3 mb-0">{episode.group}</p></div></Link></li>)}
        </ul>
      </div></section>
    </main>
  </SiteFrame>
}
