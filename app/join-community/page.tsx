import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

export default function JoinCommunityPage() {
  return <SiteFrame pathname="/join-community">
    <main className="mock-page community-page">
      <section className="community-hero">
        <div className="community-hero__art" aria-hidden="true"/>
        <img className="community-hero__person object-bottom [clip-path:none]" src="/gcn/community-portrait.png" alt="Woman looking thoughtfully toward the future"/>
        <div className="mock-wrap community-hero__copy">
          <h1>Join the<br/><em>GCN</em> community</h1>
          <h2>Learn how business really works in Africa</h2>
          <p>Most of what African business leaders know has never been written down. GCN membership gives you the practical systems, numbers and decisions from people who run real businesses, so that you can use them in your own.</p>
          <h2 className="community-section-title">Why join</h2>
          <div className="community-benefits">
            <article><b>Information<br/>you can act on.</b><p>Frameworks, case studies and advice from operators.</p></article>
            <article><b>Learn at your<br/>own pace.</b><p>Courses and masterclasses built for busy people.</p></article>
            <article><b>Real examples.</b><p>What went wrong, what worked, and why.</p></article>
            <article><b>A community<br/>of operators.</b><p>Learn alongside people building African business.</p></article>
          </div>
          <div className="community-dots" aria-hidden="true">● ● ●</div>
        </div>
      </section>
      <section className="community-lower mock-wrap">
        <h2>Ways to join</h2>
        <div className="community-ways">
          <article><b>Free masterclass</b><p>Start with a free masterclass for African operators, founders and professionals.</p></article>
          <article><b>Single course</b><p>Pay for the one course you need, at ₦60,000 per course.</p></article>
          <article><b>Monthly membership</b><p>Access to all courses for ₦7,000 a month.</p></article>
        </div>
        <div className="community-details">
          <section><h2>Who it is for</h2><p>Founders who want to build and scale with confidence.</p><p>Executives and managers who want practical knowledge they can apply.</p><p>Professionals preparing to lead.</p></section>
          <section><h2>Questions members ask</h2><p><b>How do I join?</b> Choose a membership option and complete the short sign-up form.</p><p><b>Can I start for free?</b> Yes. Join the free masterclass first, then choose a course or monthly membership when you are ready.</p><p><b>Can I cancel?</b> Monthly membership can be cancelled at any time.</p></section>
        </div>
        <div className="community-actions"><Link className="yellow-pill" href="/courses">Count me in (free masterclass)</Link><Link className="outline-pill" href="/contact">Start membership</Link></div>
        <small>Information, not inspiration. Join the GCN community today.</small>
      </section>
    </main>
  </SiteFrame>
}
