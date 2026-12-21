import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

const stories = [
  ['the-10-questions-returns-with-a-new-season', 'The 10 Questions Returns with a New Season', '10 Sep 2026'],
  ['gcn-launches-membership-committee-for-changemakers', 'GCN Launches Membership Committee for Changemakers', '05 Sep 2026'],
  ['strategic-partnership-to-expand-gcns-reach', 'Strategic Partnership to Expand GCN’s Reach', '28 Aug 2026'],
  ['gcn-hosts-landmark-collaboration-on-africas-digital-future', 'GCN Hosts Landmark Collaboration on Africa’s Digital Future', '20 Aug 2026'],
  ['new-initiatives-to-drive-innovation-across-the-continent', 'New Initiatives to Drive Innovation Across the Continent', '12 Aug 2026'],
]

export default function NewsroomPage() {
  return <SiteFrame pathname="/newsroom">
    <main className="mock-page newsroom">
      <section className="news-hero">
        <div className="news-hero__swoosh" aria-hidden="true"/>
        <div className="mock-wrap news-hero__inner">
          <p className="mock-kicker">Newsroom</p>
          <p className="news-hero__intro">Stay informed about GCN’s latest partnerships, events and initiatives.</p>
          <article>
            <span className="yellow-pill">Latest news</span>
            <h1>GCN Partners with African Innovation Summit 2026</h1>
            <small>17 Sep 2026</small>
            <Link href="/newsroom/gcn-partners-with-african-innovation-summit-2026">Read Article <b>⟶</b></Link>
          </article>
        </div>
      </section>
      <section className="news-list">
        {stories.map(([slug, title, date]) => <Link key={slug} href={`/newsroom/${slug}`} className="news-row"><span><b>{title}</b><small>{date}</small></span><strong aria-hidden="true">›</strong></Link>)}
        <Link className="mock-text-link" href="/newsroom">Find More Articles ⟶</Link>
      </section>
    </main>
  </SiteFrame>
}
