import Link from 'next/link'
import { advisoryServices, businessSizes } from '../../../lib/gcn-advisory-data.js'
import { SiteFrame } from '../../../components/site-frame'

export default function AdvisoryEnquiryPage() {
  return <SiteFrame pathname="/advisory">
    <main className="gcn-advisory gcn-advisory--enquiry"><section className="container bm-container-md">
      <Link href="/advisory" className="cta-link has-underline text-neutral-50">Back to Advisory</Link>
      <h1>Advisory Enquiry</h1>
      <p>Tell us about your business and what you’d like to achieve. All fields are required except WhatsApp and individual services.</p>
      <form method="post" action="/api/advisory-enquiries" data-turbo="false" data-advisory-enquiry>
        <div className="gcn-advisory__fields">
          <label>Full name<input name="fullName" type="text" autoComplete="name" maxLength={254} required/></label>
          <label>Business email address<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
          <label>Company name<input name="company" type="text" autoComplete="organization" maxLength={254} required/></label>
          <label>Company website<input name="website" type="url" autoComplete="url" maxLength={500} required/></label>
          <label>Job title<input name="jobTitle" type="text" autoComplete="organization-title" maxLength={254} required/></label>
          <label>Business size<select name="businessSize" required><option value="">Select employee count</option>{businessSizes.map(size => <option key={size} value={size}>{size} employees</option>)}</select></label>
          <label>WhatsApp number (optional)<input name="whatsapp" type="tel" autoComplete="tel" maxLength={40}/></label>
        </div>
        <fieldset aria-describedby="advisory-service-help"><legend>Service of interest</legend><p id="advisory-service-help">Choose one or more options.</p>
          {advisoryServices.map(({ id, title }) => <label key={id}><input type="checkbox" name="services" value={id}/> {title}</label>)}
          <label><input type="checkbox" name="services" value="custom"/> Customised solution</label>
        </fieldset>
        <label>Individual services (optional)<input type="text" name="individualServices" maxLength={500}/></label>
        <label>Description of business needs<textarea name="needs" rows={6} maxLength={4000} required/></label>
        <p>See our <Link href="/privacy">privacy policy</Link> for information about how your details are handled.</p>
        <p role="status" data-advisory-status/>
        <button className="btn btn-primary" type="submit">Send Message</button>
      </form>
      <dialog className="gcn-advisory__confirmation" aria-labelledby="advisory-confirmation-title"><h2 id="advisory-confirmation-title">Your enquiry has been successfully submitted!</h2><p>Thank you for reaching out to GCN Advisory. Our team has received your enquiry and will contact you shortly.</p><form method="dialog" data-turbo="false"><button className="btn btn-primary" autoFocus>Close</button></form></dialog>
    </section></main>
  </SiteFrame>
}
