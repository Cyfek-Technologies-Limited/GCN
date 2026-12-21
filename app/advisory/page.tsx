import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

const services = [
  'Sales and revenue growth',
  'Brand and market positioning',
  'Marketing and customer acquisition',
  'Business development',
  'Market expansion',
  'AI-powered business development',
]

export default function AdvisoryPage() {
  return <SiteFrame pathname="/advisory">
    <main className="bg-white text-black">
      <section className="bg-[#050505] text-white">
        <div className="mx-auto flex min-h-[25rem] w-[calc(100%-32px)] max-w-[1180px] flex-col justify-center py-12 md:min-h-[27rem]">
          <div className="max-w-4xl">
            <h1 className="text-[clamp(2.4rem,5.5vw,4.7rem)] leading-[.94] font-extrabold tracking-[-.035em] text-white">
              Your business deserves<br />
              more customers.<br />
              <span className="text-yellow-400">We build the systems<br />to get them.</span>
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-snug text-white md:mt-5 md:text-base">
              We help African businesses strengthen their brands, attract the right customers
              and turn marketing into measurable revenue through strategy, execution and AI.
            </p>
            <Link className="mt-4 inline-flex rounded-full bg-yellow-400 px-5 py-2 text-xs font-semibold text-black hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300 md:mt-5" href="/advisory/enquiry">
              Speak with our team
            </Link>
            <div aria-label="Our partner platforms" className="mt-5 flex max-w-3xl flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm font-semibold text-white md:mt-6">
              <span className="max-w-20 font-serif text-[10px] leading-none">McKinsey<br />&amp; Company</span>
              <span className="text-lg font-black tracking-tight">BCG<small className="ml-1 inline-block max-w-10 align-middle text-[6px] leading-tight font-normal">BOSTON<br />CONSULTING<br />GROUP</small></span>
              <span className="text-base font-bold tracking-tight">HubSp<span className="text-yellow-400">o</span>t</span>
              <span className="border-l border-white/60 pl-8 text-base font-bold tracking-tight">salesforce</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="advisory-services-title" className="bg-white text-black">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-5 md:py-6">
          <h2 className="mb-2 text-xl leading-tight font-bold md:text-2xl" id="advisory-services-title">Advisory Services</h2>
          <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:grid-cols-3" id="advisory-services">
            {services.map(service => <li className="flex min-h-12 items-center rounded-md bg-[#f0f0f2] px-4 py-2 text-xs leading-tight font-semibold text-black md:min-h-14 md:px-5 md:text-sm" key={service}>{service}</li>)}
          </ul>
        </div>
      </section>
    </main>
  </SiteFrame>
}
