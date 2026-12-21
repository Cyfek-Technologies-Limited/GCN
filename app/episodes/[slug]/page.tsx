import Link from 'next/link'
import { notFound } from 'next/navigation'
import episodes from '../../../lib/gcn-episodes.json'
import { SiteFrame } from '../../../components/site-frame'

export default async function EpisodePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const episode = episodes[slug as keyof typeof episodes]
  if (!episode) notFound()
  const sourceHost = new URL(episode.source).hostname
  const watchLabel = sourceHost === 'www.youtube.com' ? 'Watch on YouTube' : 'Watch on GCN'
  return <SiteFrame pathname="/episodes">
    <main><section className="bg-neutral-900 u-section-padding-top u-section-padding-bottom"><div className="container bm-container-md">
      <h1 className="h2 text-neutral-50 vc-h1 mb-3">{episode.title}</h1>
      <p className="text-neutral-200">{episode.group}</p>
      <img className="img-fluid d-block mb-4" src={episode.image} alt=""/>
      <a className="btn btn-primary" target="_blank" rel="noopener noreferrer" href={episode.source}>{watchLabel} (opens in a new tab)</a>
      <ul className="bm-list rythm-y-2"><li><Link className="cta-link has-underline text-neutral-50" href="/episodes">All episodes</Link></li></ul>
    </div></section></main>
  </SiteFrame>
}
