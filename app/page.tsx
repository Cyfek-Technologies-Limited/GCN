import Link from "next/link";
import questions from "../data/ten-questions.json";
import { SiteHeader } from "../components/site-frame";

export default function HomePage() {
  return (
    <div className="gcn-landing-page">
      <SiteHeader pathname="/" />
      <main id="main-content" className="gcn-landing">
        <section
          className="gcn-landing-hero"
          aria-labelledby="gcn-landing-title"
        >
          <img
            className="gcn-landing-hero__photo"
            src="/gcn/hero-podcast-studio.png"
            alt="GCN guest in the podcast studio"
            fetchPriority="high"
          />
          <div className="gcn-landing-hero__shade" />
          <div className="gcn-landing-hero__copy flex  mt-10">
            <h1
              id="gcn-landing-title"
              className="leading-[1.2]  lg:text-[4rem] "
            >
              Africa’s Business
              <br className="" />
              Intelligence Network.
            </h1>
            <p className="gcn-landing-hero__intro py-3">
              What experienced African operators know, shared as conversations,
              masterclasses and advisory you can act on.
            </p>
            <div className="gcn-landing-hero__actions">
              <Link className="gcn-button" href="/episodes">
                Watch the latest episode <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="gcn-button gcn-button--outline"
                href="/?enquiry=partnership#contact"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </section>

        <section className="gcn-watch" aria-labelledby="gcn-watch-title">
          <div className="gcn-watch__heading">
            <h2 id="gcn-watch-title">
              <span>Watch:</span> The 10 Questions Show
            </h2>
            <Link href="/episodes">
              All episodes <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="gcn-watch__row" data-episode-row>
            {questions.map((item) => (
              <Link className="gcn-episode" key={item.id} href={item.link}>
                <img
                  src={item.image}
                  alt={`${item.title} ${item.subtitle.replace(/\n/g, " ")}`}
                  loading="lazy"
                />
                <span className="gcn-episode__play" aria-hidden="true">
                  ▶
                </span>
                <span className="gcn-episode__title">
                  <b>{item.title}</b>
                  {item.subtitle}
                </span>
              </Link>
            ))}
          </div>
          <button
            className="gcn-watch__next"
            type="button"
            aria-label="Scroll to more episodes"
            data-episode-next
          >
            ›
          </button>
        </section>

        <section className="gcn-proof" aria-label="GCN at a glance">
          <div>
            <strong>246,000+</strong>
            <span>
              Views on YouTube
              <br />
              since July 2025
            </span>
          </div>
          <div>
            <strong>15+</strong>
            <span>
              Full episodes
              <br />
              online
            </span>
          </div>
          <div>
            <strong>3</strong>
            <span>
              Show formats: 10 Questions,
              <br />
              Talk Shows and Sideshows
            </span>
          </div>
          <div>
            <strong>5</strong>
            <span>
              Masterclasses taught
              <br />
              by working operators
            </span>
          </div>
        </section>

        <section
          className="gcn-about"
          id="about"
          aria-labelledby="gcn-about-title"
        >
          <div className="gcn-about__copy">
            <h2 id="gcn-about-title">
              About the Great
              <br />
              Conversation Network
            </h2>
            <p>
              Great Conversation Network is Africa’s Business Intelligence
              Network. We sit down with the founders, executives and managers
              who run real businesses and turn what they know into practical
              intelligence for the people building African business.
            </p>
            <Link className="gcn-button" href="/newsroom">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>
          <img
            className="gcn-about__image"
            src="/gcn/media/talk-shows/112.jpg"
            alt="Business leaders sharing ideas in a GCN conversation"
            loading="lazy"
          />
        </section>

        <section
          className="gcn-what"
          id="what"
          aria-labelledby="gcn-what-title"
        >
          <h2 id="gcn-what-title">What we do</h2>
          <p className="gcn-what__intro">
            We collect what operators know, teach it, and help you apply.
          </p>
          <div className="gcn-what__cards">
            <article className="gcn-service-card">
              <span className="gcn-service-card__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="14" />
                  <path d="m13 9 11 7-11 7z" fill="#222" />
                </svg>
              </span>
              <h3>Conversations. Collect.</h3>
              <p>
                10 Questions, Talk Shows and Sideshows about building real
                businesses.
              </p>
              <Link href="/episodes">Explore episodes →</Link>
            </article>
            <article className="gcn-service-card">
              <span className="gcn-service-card__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M2 8 16 2l14 6-14 6L2 8Zm4 5 10 4 10-4v8l-10 6-10-6v-8Z" />
                </svg>
              </span>
              <h3>Masterclasses. Teach.</h3>
              <p>
                Five practical masterclasses taught by operators who know the
                work.
              </p>
              <Link href="/courses">Browse masterclasses →</Link>
            </article>
            <article className="gcn-service-card">
              <span className="gcn-service-card__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="m2 12 6-7 7 5-4 5-4-2-3 4-2-5Zm28 0-6-7-7 5 4 5 4-2 3 4 2-5ZM9 16l7 5 7-5 3 4-10 9L6 20l3-4Zm2-8 5 4 5-4" />
                </svg>
              </span>
              <h3>Advisory. Apply.</h3>
              <p>
                Hands-on support to strengthen your brand, win more customers
                and build for growth.
              </p>
              <Link href="/advisory">Explore advisory →</Link>
            </article>
          </div>
        </section>

        <section
          className="gcn-newsletter"
          aria-labelledby="gcn-newsletter-title"
        >
          <div className="gcn-newsletter__panel">
            <h2 id="gcn-newsletter-title">
              Get new conversations and insights in your inbox
            </h2>
            <p>
              One email when there’s something worth your time. Practical
              intelligence from African operators.
            </p>
            <form className="gcn-newsletter__form" data-gcn-newsletter>
              <label className="visually-hidden" htmlFor="gcn-newsletter-email">
                Enter your email address
              </label>
              <input
                id="gcn-newsletter-email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
            <p
              className="gcn-newsletter__status"
              role="status"
              data-newsletter-status
            />
          </div>
        </section>
      </main>
      <footer className="gcn-site-footer" id="contact">
        <div className="gcn-site-footer__top">
          <Link
            className="gcn-brand gcn-brand--footer"
            href="/"
            aria-label="Great Conversation Network home"
          >
            <img src="/gcn/logo.jpeg" alt="" width="28" height="28" />
            <span>GCN</span>
          </Link>
          <nav aria-label="Legal and contact">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
            <Link href="/cookies">Cookies Policy</Link>
            <Link href="/contact">Contact Us</Link>
          </nav>
        </div>
        <nav className="gcn-socials" aria-label="Social media">
          <a
            href="https://youtube.com/@greatconversationnetwork"
            aria-label="YouTube"
          >
            ▶
          </a>
          <a
            href="https://www.instagram.com/greatconversationnetwork/"
            aria-label="Instagram"
          >
            ◎
          </a>
          <a
            href="https://www.linkedin.com/company/great-conversation-network"
            aria-label="LinkedIn"
          >
            in
          </a>
          <a
            href="https://www.tiktok.com/@greatconversationnetwork"
            aria-label="TikTok"
          >
            ♪
          </a>
        </nav>
        <p className="gcn-copyright">
          © 2026 Great Conversation Network Limited. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
