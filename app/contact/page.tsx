import Link from "next/link";
import { SiteFrame } from "../../components/site-frame";

export default function ContactPage() {
  return (
    <SiteFrame pathname="/contact">
      <main className="bg-[#F7F8FA] text-[#101D32]">
        {/* Contact section */}
        <section className="px-6 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Left information */}
            <div className="pt-3">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#B68A00]">
                Get in touch
              </p>

              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Let's make something meaningful happen.
              </h2>

              <p className="mt-6 max-w-md leading-8 text-slate-600">
                Great conversations create opportunities, build relationships
                and inspire action. Tell us what you have in mind, and let's
                explore what's possible together.
              </p>

              <div className="mt-12 border-t border-slate-200 pt-8">
                <p className="text-sm font-semibold text-slate-900">
                  What happens next?
                </p>

                <div className="mt-6 space-y-6">
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4] text-sm font-bold text-[#806000]">
                      01
                    </span>
                    <div>
                      <h3 className="font-semibold">Send us your enquiry</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Share a little about what you're looking for.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4] text-sm font-bold text-[#806000]">
                      02
                    </span>
                    <div>
                      <h3 className="font-semibold">Our team reviews it</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        We'll connect you with the right person.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4] text-sm font-bold text-[#806000]">
                      03
                    </span>
                    <div>
                      <h3 className="font-semibold">Let's talk</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Expect a response within two working days.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:p-10">
              <div className="mb-8">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Send us a message
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Fill in the details below and we'll be in touch.
                </p>
              </div>

              <form
                className="space-y-6"
                action="/api/contact-enquiries"
                method="post"
                data-contact-enquiry
              >
                <div>
                  <label
                    htmlFor="topic"
                    className="mb-2 block text-sm font-semibold"
                  >
                    I would like to <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="topic"
                    name="topic"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#D9A900] focus:bg-white focus:ring-4 focus:ring-[#FFC928]/15"
                  >
                    <option value="" disabled>
                      Choose an enquiry type
                    </option>
                    <option>Partnership</option>
                    <option>Masterclass</option>
                    <option>Advisory</option>
                    <option>Guest enquiry</option>
                    <option>Press</option>
                  </select>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Full name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#D9A900] focus:bg-white focus:ring-4 focus:ring-[#FFC928]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Work email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#D9A900] focus:bg-white focus:ring-4 focus:ring-[#FFC928]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Company and role <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    placeholder="Company name and your position"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#D9A900] focus:bg-white focus:ring-4 focus:ring-[#FFC928]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us more about your enquiry..."
                    required
                    className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#D9A900] focus:bg-white focus:ring-4 focus:ring-[#FFC928]/15"
                  />
                </div>

                <button
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#FFC928] px-8 py-4 text-sm font-bold text-[#07172D] transition hover:bg-[#F0B900] hover:shadow-lg hover:shadow-yellow-500/20 active:scale-[0.99] sm:w-auto"
                  type="submit"
                >
                  Send message
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>

                <p
                  className="text-sm text-slate-500"
                  role="status"
                  data-contact-status
                />
              </form>
            </div>
          </div>
        </section>

        {/* Thank you dialog */}
        <dialog
          className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border-0 p-8 text-center shadow-2xl backdrop:bg-[#07172D]/70"
          data-contact-dialog
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C4] text-3xl">
            ✓
          </div>
          <h2 className="mt-6 text-2xl font-bold">Thank you!</h2>
          <p className="mt-3 leading-7 text-slate-500">
            We have your message and will reply within two working days.
          </p>
          <button
            className="mt-8 rounded-full bg-[#FFC928] px-8 py-3 font-semibold text-[#07172D] transition hover:bg-[#F0B900]"
            type="button"
            data-close-dialog
          >
            Close
          </button>
        </dialog>
      </main>
    </SiteFrame>
  );
}
