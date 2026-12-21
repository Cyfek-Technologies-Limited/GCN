import Link from "next/link";
import questions from "../data/ten-questions.json";
import { SiteHeader } from "../components/site-frame";

const stats = [
  { value: "246,000+", label: "Views on YouTube since July 2025" },
  { value: "15+", label: "Full episodes online" },
  {
    value: "3",
    label: "Show formats: 10 Questions, Talk Shows and Sideshows",
  },
  { value: "5", label: "Masterclasses taught by working operators" },
];

const buttonBase =
  "flex min-h-12 items-center justify-center gap-2 px-5 text-center md:inline-flex";

export default function HomePage() {
  return (
    <div className="gcn-landing-page overflow-x-hidden">
      <SiteHeader pathname="/" />
      <main id="main-content" className="gcn-landing">
        {/* Hero */}
        <section
          className="gcn-landing-hero relative grid min-h-[82svh] items-end overflow-hidden md:min-h-[90svh]"
          aria-labelledby="gcn-landing-title"
        >
          <img
            className="gcn-landing-hero__photo absolute inset-0 h-full w-full object-cover object-[62%_center] md:object-center"
            src="/gcn/hero-podcast-studio.png"
            alt="GCN guest in the podcast studio"
            width="1600"
            height="900"
            fetchPriority="high"
          />
          <div className="gcn-landing-hero__shade absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent md:bg-gradient-to-r md:from-black/70 md:via-black/25" />
          <div className="gcn-landing-hero__copy relative z-10 flex flex-col items-start lg:px-5 pb-10 text-white md:px-12 md:pb-16 lg:px-20">
            <h1
              id="gcn-landing-title"
              className="text-4xl font-bold leading-[1.15] lg:text-[4rem] lg:leading-[1.2]"
            >
              Africa’s Business
              <br className="hidden sm:block" /> Intelligence Network.
            </h1>
            <p className="gcn-landing-hero__intro max-w-[34ch] py-3 text-[1.05rem] leading-normal md:max-w-xl md:text-lg">
              What experienced African operators know, shared as conversations,
              masterclasses and advisory you can act on.
            </p>
            <div className="gcn-landing-hero__actions mt-2 grid w-full gap-3 md:flex md:w-auto">
              <Link className={`gcn-button ${buttonBase}`} href="/episodes">
                Watch the latest episode <span aria-hidden="true">→</span>
              </Link>
              <Link
                className={`gcn-button gcn-button--outline ${buttonBase}`}
                href="/?enquiry=partnership#contact"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </section>

        {/* Episodes carousel */}
        <section
          className="gcn-watch relative py-10 md:py-16"
          aria-labelledby="gcn-watch-title"
        >
          <div className="gcn-watch__heading flex items-baseline justify-between gap-4 px-5 md:px-12">
            <h2
              id="gcn-watch-title"
              className="text-[1.3rem] leading-tight md:text-3xl"
            >
              <span>Watch:</span> The 10 Questions Show
            </h2>
            <Link
              className="shrink-0 py-2 text-sm md:text-base"
              href="/episodes"
            >
              All episodes <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div
            className="gcn-watch__row flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-4 [-webkit-overflow-scrolling:touch] [scroll-padding-inline:1.25rem] [scrollbar-width:none] md:px-12 md:[scroll-padding-inline:3rem] [&::-webkit-scrollbar]:hidden"
            data-episode-row
          >
            {questions.map((item) => (
              <Link
                className="gcn-episode relative block max-w-[280px] shrink-0 basis-[72%] snap-start md:basis-60"
                key={item.id}
                href={item.link}
              >
                <img
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                  src={item.image}
                  alt={`${item.title} ${item.subtitle.replace(/\n/g, " ")}`}
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className="gcn-episode__play absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-black/60 text-xs text-white"
                  aria-hidden="true"
                >
                  ▶
                </span>
                <span className="gcn-episode__title absolute inset-x-0 bottom-0 flex flex-col whitespace-pre-line rounded-b-xl bg-gradient-to-t from-black/85 to-transparent p-3 text-sm leading-snug text-white">
                  <b className="block font-semibold">{item.title}</b>
                  {item.subtitle}
                </span>
              </Link>
            ))}
          </div>
          <button
            className="gcn-watch__next absolute right-4 top-1/2 hidden size-10 place-items-center rounded-full bg-white text-xl text-black shadow md:grid"
            type="button"
            aria-label="Scroll to more episodes"
            data-episode-next
          >
            ›
          </button>
        </section>

        {/* Stats */}
        <section
          className="gcn-proof grid grid-cols-2 gap-x-4 gap-y-6 px-5 py-8 md:grid-cols-4 md:px-12"
          aria-label="GCN at a glance"
        >
          {stats.map((stat) => (
            <div key={stat.value}>
              <strong className="block text-3xl leading-none md:text-4xl">
                {stat.value}
              </strong>
              <span className="mt-2 block text-sm leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </section>

        {/* About */}
        <section
          className="gcn-about grid gap-6 px-5 py-10 md:grid-cols-2 md:items-center md:gap-12 md:px-12 md:py-16"
          id="about"
          aria-labelledby="gcn-about-title"
        >
          <div className="gcn-about__copy">
            <h2
              id="gcn-about-title"
              className="text-[1.75rem] leading-tight md:text-4xl"
            >
              About the Great
              <br className="hidden md:block" /> Conversation Network
            </h2>
            <p className="mb-6 mt-4 leading-relaxed">
              Great Conversation Network is Africa’s Business Intelligence
              Network. We sit down with the founders, executives and managers
              who run real businesses and turn what they know into practical
              intelligence for the people building African business.
            </p>
            <Link className={`gcn-button ${buttonBase}`} href="/newsroom">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>
          <img
            className="gcn-about__image aspect-[16/10] w-full rounded-xl object-cover"
            src="/gcn/media/talk-shows/112.jpg"
            alt="Business leaders sharing ideas in a GCN conversation"
            loading="lazy"
            decoding="async"
          />
        </section>

        {/* What we do */}
        <section
          className="gcn-what px-5 py-10 md:px-12 md:py-16"
          id="what"
          aria-labelledby="gcn-what-title"
        >
          <h2
            id="gcn-what-title"
            className="text-[1.75rem] leading-tight md:text-4xl"
          >
            What we do
          </h2>
          <p className="gcn-what__intro mb-6 mt-2">
            We collect what operators know, teach it, and help you apply.
          </p>
          <div className="gcn-what__cards grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className="gcn-service-card p-5">
              <span
                className="gcn-service-card__icon mb-3 block size-8 [&>svg]:h-full [&>svg]:w-full"
                aria-hidden="true"
              >
                <svg viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="14" />
                  <path d="m13 9 11 7-11 7z" fill="#222" />
                </svg>
              </span>
              <h3 className="mb-2 text-lg font-semibold">
                Conversations. Collect.
              </h3>
              <p>
                10 Questions, Talk Shows and Sideshows about building real
                businesses.
              </p>
              <Link
                className="mt-3 inline-block py-2 font-medium"
                href="/episodes"
              >
                Explore episodes →
              </Link>
            </article>
            <article className="gcn-service-card p-5">
              <span
                className="gcn-service-card__icon mb-3 block size-8 [&>svg]:h-full [&>svg]:w-full"
                aria-hidden="true"
              >
                <svg viewBox="0 0 32 32">
                  <path d="M2 8 16 2l14 6-14 6L2 8Zm4 5 10 4 10-4v8l-10 6-10-6v-8Z" />
                </svg>
              </span>
              <h3 className="mb-2 text-lg font-semibold">
                Masterclasses. Teach.
              </h3>
              <p>
                Five practical masterclasses taught by operators who know the
                work.
              </p>
              <Link
                className="mt-3 inline-block py-2 font-medium"
                href="/courses"
              >
                Browse masterclasses →
              </Link>
            </article>
            <article className="gcn-service-card p-5">
              <span
                className="gcn-service-card__icon mb-3 block size-8 [&>svg]:h-full [&>svg]:w-full"
                aria-hidden="true"
              >
                <svg viewBox="0 0 32 32">
                  <path d="m2 12 6-7 7 5-4 5-4-2-3 4-2-5Zm28 0-6-7-7 5 4 5 4-2 3 4 2-5ZM9 16l7 5 7-5 3 4-10 9L6 20l3-4Zm2-8 5 4 5-4" />
                </svg>
              </span>
              <h3 className="mb-2 text-lg font-semibold">Advisory. Apply.</h3>
              <p>
                Hands-on support to strengthen your brand, win more customers
                and build for growth.
              </p>
              <Link
                className="mt-3 inline-block py-2 font-medium"
                href="/advisory"
              >
                Explore advisory →
              </Link>
            </article>
          </div>
        </section>

        {/* Newsletter */}
        <section
          className="gcn-newsletter px-5 pb-10 md:px-12 md:pb-16"
          aria-labelledby="gcn-newsletter-title"
        >
          <div className="gcn-newsletter__panel rounded-2xl p-6 md:p-10">
            <h2
              id="gcn-newsletter-title"
              className="text-2xl leading-tight md:text-3xl"
            >
              Get new conversations and insights in your inbox
            </h2>
            <p className="mt-2">
              One email when there’s something worth your time. Practical
              intelligence from African operators.
            </p>
            <form
              className="gcn-newsletter__form mt-5 grid gap-3 md:flex"
              data-gcn-newsletter
            >
              <label
                className="visually-hidden sr-only"
                htmlFor="gcn-newsletter-email"
              >
                Enter your email address
              </label>
              <input
                id="gcn-newsletter-email"
                className="min-h-12 w-full rounded-lg px-4 text-base md:flex-1"
                name="email"
                type="email"
                placeholder="Enter your email address"
                required
              />
              <button
                className="min-h-12 w-full rounded-lg px-6 text-base font-semibold md:w-auto"
                type="submit"
              >
                Subscribe
              </button>
            </form>
            <p
              className="gcn-newsletter__status mt-3 min-h-5 text-sm"
              role="status"
              data-newsletter-status
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="gcn-site-footer px-5 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] md:px-12"
        id="contact"
      >
        <div className="gcn-site-footer__top grid gap-5 md:flex md:items-center md:justify-between">
          <Link
            className="gcn-brand gcn-brand--footer inline-flex items-center gap-2 font-semibold"
            href="/"
            aria-label="Great Conversation Network home"
          >
            <img src="/gcn/logo.jpeg" alt="" width="28" height="28" />
            <span>GCN</span>
          </Link>
          <nav
            className="flex flex-wrap gap-x-5 gap-y-1 text-sm"
            aria-label="Legal and contact"
          >
            <Link className="py-2" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="py-2" href="/terms">
              Terms of Use
            </Link>
            <Link className="py-2" href="/cookies">
              Cookies Policy
            </Link>
            <Link className="py-2" href="/contact">
              Contact Us
            </Link>
          </nav>
        </div>
        <nav className="gcn-socials mt-5 flex gap-2" aria-label="Social media">
          <a
            className="grid size-11 place-items-center"
            href="https://youtube.com/@greatconversationnetwork"
            aria-label="YouTube"
          >
            ▶
          </a>
          <a
            className="grid size-11 place-items-center"
            href="https://www.instagram.com/greatconversationnetwork/"
            aria-label="Instagram"
          >
            ◎
          </a>
          <a
            className="grid size-11 place-items-center"
            href="https://www.linkedin.com/company/great-conversation-network"
            aria-label="LinkedIn"
          >
            in
          </a>
          <a
            className="grid size-11 place-items-center"
            href="https://www.tiktok.com/@greatconversationnetwork"
            aria-label="TikTok"
          >
            ♪
          </a>
        </nav>
        <p className="gcn-copyright mt-6 text-sm">
          © 2026 Great Conversation Network Limited. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
