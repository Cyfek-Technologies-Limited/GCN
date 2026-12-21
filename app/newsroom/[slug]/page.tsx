import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteFrame } from '../../../components/site-frame'

const stories = [
  ['gcn-partners-with-african-innovation-summit-2026', 'GCN Partners with African Innovation Summit 2026', '17 Sep 2026'],
  ['the-10-questions-returns-with-a-new-season', 'The 10 Questions Returns with a New Season', '10 Sep 2026'],
  ['gcn-launches-membership-committee-for-changemakers', 'GCN Launches Membership Committee for Changemakers', '05 Sep 2026'],
  ['strategic-partnership-to-expand-gcns-reach', 'Strategic Partnership to Expand GCN’s Reach', '28 Aug 2026'],
  ['gcn-hosts-landmark-collaboration-on-africas-digital-future', 'GCN Hosts Landmark Collaboration on Africa’s Digital Future', '20 Aug 2026'],
  ['new-initiatives-to-drive-innovation-across-the-continent', 'New Initiatives to Drive Innovation Across the Continent', '12 Aug 2026'],
]

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const story = stories.find(([id]) => id === slug)
  if (!story) notFound()
  const moreStories = stories.filter(([id]) => id !== slug)

  return <SiteFrame pathname="/newsroom">
    <main className="mock-page newsroom newsroom-detail">
      <div className="mock-wrap news-detail-grid">
        <article className="news-article">
          <p className="mock-kicker">Newsroom</p>
          <h1>{story[1]}</h1>
          <p className="news-byline">By Chinedu Okafor&nbsp;&nbsp; | &nbsp;&nbsp;{story[2]}</p>
          <div className="news-banner" role="img" aria-label="GCN and African Innovation Summit partnership">
            <img src="/gcn/media/newsroom-feature.png" alt=""/>
            <span className="news-banner__swoosh"/>
            <b className="news-banner__brand"><img src="/gcn/logo.jpeg" alt=""/> GCN</b>
          </div>
          <p>Great Conversations Network (GCN) is proud to announce its strategic partnership with the African Innovation Summit 2026, reaffirming its commitment to advancing ideas, fostering collaboration, and driving impact across the continent.</p>
          <p>This partnership will bring together industry leaders, innovators and changemakers to explore new opportunities for growth, investment and sustainable development in Africa.</p>
          <p>Stay tuned for more updates on this landmark collaboration.</p>
          <Link className="mock-text-link" href="/newsroom">← Back to Newsroom</Link>
        </article>
        <aside className="news-more">
          <header><h2>More Articles</h2><Link href="/newsroom">Find More Articles ⟶</Link></header>
          {moreStories.map(([id, title, date]) => <Link key={id} href={`/newsroom/${id}`} className="news-row"><span><b>{title}</b><small>{date}</small></span><strong aria-hidden="true">›</strong></Link>)}
        </aside>
      </div>
    </main>
  </SiteFrame>
}
