import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

export default function ContactPage() {
  return <SiteFrame pathname="/contact">
    <main className="mock-page contact-page">
      <div className="mock-wrap">
        <header>
          <p className="mock-kicker">Contact Great Conversation Network</p>
          <h1>Let’s start a conversation.</h1>
          <p>Tell us how we can help. Our team will get back to you.</p>
        </header>
        <form className="mock-form" action="/api/contact-enquiries" method="post" data-contact-enquiry>
          <label>I would like to<select name="topic" required><option value="">Choose an enquiry type</option><option>Partnership</option><option>Masterclass</option><option>Advisory</option><option>Guest enquiry</option><option>Press</option></select></label>
          <label>Full name<input name="name" autoComplete="name" placeholder="Enter your full name" required/></label>
          <label>Work email<input name="email" type="email" autoComplete="email" placeholder="Enter your work email" required/></label>
          <label>Company and role<input name="company" placeholder="Enter your company and role" required/></label>
          <label>Your message<textarea name="message" rows={5} placeholder="Tell us more about your enquiry..." required/></label>
          <button className="yellow-pill" type="submit">Send message →</button>
          <p className="form-status" role="status" data-contact-status/>
        </form>
      </div>
      <dialog className="mock-thanks" data-contact-dialog>
        <h2>Thank you!</h2><p>We have your message and<br/>will reply within two working days.</p>
        <button className="yellow-pill" type="button" data-close-dialog>Close</button>
      </dialog>
    </main>
  </SiteFrame>
}
