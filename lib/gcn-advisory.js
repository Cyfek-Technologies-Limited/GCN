export const advisoryServices = [
  {
    id: 'positioning',
    title: 'Brand & Market Positioning',
    offerings: [
      'Brand and marketing audit', 'Customer and competitor research', 'Ideal customer profile development',
      'Brand positioning and messaging', 'Marketing strategy', 'Marketing roadmap development',
    ],
  },
  {
    id: 'acquisition',
    title: 'Growth & Customer Acquisition',
    offerings: [
      'Customer acquisition strategy', 'Go-to-market execution', 'Campaign planning and optimisation',
      'Lead capture infrastructure', 'CRM setup', 'Sales funnel optimisation',
      'Customer conversion reporting', 'Performance reviews',
    ],
  },
  {
    id: 'ai-growth',
    title: 'AI-Powered Growth Transformation',
    offerings: [
      'AI-assisted prospect identification', 'Automated lead qualification',
      'CRM and marketing automation integrations', 'Personalised outreach workflows',
      'AI-assisted customer engagement', 'Sales pipeline intelligence',
      'Management reporting dashboard', 'Team training and handover',
    ],
  },
]

export const businessSizes = ['1–10', '11–50', '51–200', '201–500', '501+']

const enquiry = '/advisory/enquiry'
const challenges = [
  'Sales and revenue growth', 'Brand and market positioning', 'Marketing and customer acquisition',
  'Business development', 'Market expansion', 'AI-powered business development',
]

const questions = [
  ['Can I customise the services?', 'Yes. Choose an individual service, combine services, or ask us to tailor the engagement to your business.'],
  ['How is pricing determined?', 'Pricing follows the agreed scope and deliverables. A detailed diagnosis may be a paid assessment, with the fee credited towards implementation where appropriate.'],
  ['How long does an engagement take?', 'Depending on scope, an engagement may take a week, a few weeks, or several months. The proposal sets out the timeline.'],
  ['When do we pay?', 'We agree the scope, fee, and payment terms in the proposal before implementation begins.'],
  ['How is the work delivered?', 'We start with a discovery conversation, select a suitable specialist, agree the deliverables and success measures, and follow up after implementation.'],
]

export function advisoryPage() {
  return `<div class="gcn-advisory gcn-advisory--landing">
    <section class="gcn-advisory__hero">
      <div class="container bm-container-md gcn-advisory__hero-grid">
        <div class="gcn-advisory__hero-copy">
          <h1>GCN Advisory</h1>
          <p class="gcn-advisory__headline">Your business deserves more customers. We build the systems to get them.</p>
          <p class="gcn-advisory__lede">We help African businesses strengthen their brands, attract the right customers and turn marketing into measurable revenue.</p>
          <div class="gcn-advisory__actions">
            <a class="gcn-advisory__button" href="${enquiry}">Speak with our team</a>
            <a class="gcn-advisory__button gcn-advisory__button--secondary" href="#advisory-services">Explore our services</a>
          </div>
        </div>
        <div class="gcn-advisory__gallery" aria-hidden="true">
          <img src="/gcn/hero-poster.webp" alt="" width="1920" height="1080" fetchpriority="high">
          <img src="/gcn/media/masterclass/content-marketing-gift-arku.jpeg" alt="">
          <img src="/gcn/media/masterclass/fundraising-course.jpeg" alt="">
        </div>
      </div>
    </section>
    <section class="gcn-advisory__band gcn-advisory__band--subtle">
      <div class="container bm-container-md gcn-advisory__split">
        <h2>Consultant Affiliations</h2><p>Ask our team about the organisations associated with the specialists suited to your brief.</p>
      </div>
    </section>
    <section class="gcn-advisory__band">
      <div class="container bm-container-md">
        <h2>Business Problems We Address</h2>${list(challenges, 'gcn-advisory__challenges')}
      </div>
    </section>
    <section class="gcn-advisory__band gcn-advisory__band--subtle" id="advisory-services">
      <div class="container bm-container-md">
        <h2>Our Advisory Services</h2>
        <p>Pick an individual service, combine services, or request a solution tailored to your business.</p>
        <div class="gcn-advisory__services">${advisoryServices.map(({ title, offerings }) => `
          <article class="gcn-advisory__panel"><h3>${title.replace('&', '&amp;')}</h3>${list(offerings)}</article>`).join('')}</div>
      </div>
    </section>
    ${contactPanel('Have a business challenge? Let’s discuss how we can help.')}
    <section class="gcn-advisory__band">
      <div class="container bm-container-md gcn-advisory__split">
        <div><h2>Meet Our Consultants</h2><p>We match you with a specialist after the discovery conversation. Ask us about their background, experience, and areas of expertise.</p></div>
        <div><h2>Client Testimonials and Results</h2><p>Ask our team about relevant work and results they have permission to share.</p></div>
      </div>
    </section>
    <section class="gcn-advisory__band gcn-advisory__band--subtle">
      <div class="container bm-container-md gcn-advisory__faq">
        <h2>Frequently Asked Questions</h2>
        ${questions.map(([title, answer]) => `<details><summary>${title}</summary><p>${answer}</p></details>`).join('')}
      </div>
    </section>
    ${contactPanel('Ready to move your business forward? Speak with our team.')}
  </div>`
}

export function advisoryEnquiryPage() {
  return `<div class="gcn-advisory gcn-advisory--enquiry">
    <section class="container bm-container-md">
      <a href="/advisory" class="cta-link has-underline text-neutral-50">Back to Advisory</a>
      <h1>Advisory Enquiry</h1>
      <p>Tell us about your business and what you’d like to achieve. All fields are required except WhatsApp and individual services.</p>
      <form method="post" action="/api/advisory-enquiries" data-turbo="false" data-advisory-enquiry>
        <div class="gcn-advisory__fields">
          ${field('fullName', 'Full name', 'text', 'name')}
          ${field('email', 'Business email address', 'email', 'email')}
          ${field('company', 'Company name', 'text', 'organization')}
          ${field('website', 'Company website', 'url', 'url')}
          ${field('jobTitle', 'Job title', 'text', 'organization-title')}
          <label>Business size<select name="businessSize" required><option value="">Select employee count</option>${businessSizes.map(size => `<option value="${size}">${size} employees</option>`).join('')}</select></label>
          <label>WhatsApp number (optional)<input name="whatsapp" type="tel" autocomplete="tel" maxlength="40"></label>
        </div>
        <fieldset aria-describedby="advisory-service-help">
          <legend>Service of interest</legend>
          <p id="advisory-service-help">Choose one or more options.</p>
          ${advisoryServices.map(({ id, title }) => `<label><input type="checkbox" name="services" value="${id}"> ${title.replace('&', '&amp;')}</label>`).join('')}
          <label><input type="checkbox" name="services" value="custom"> Customised solution</label>
        </fieldset>
        <label>Individual services (optional)<input type="text" name="individualServices" maxlength="500"></label>
        <label>Description of business needs<textarea name="needs" rows="6" maxlength="4000" required></textarea></label>
        <p>See our <a href="/privacy">privacy policy</a> for information about how your details are handled.</p>
        <p role="status" data-advisory-status></p>
        <button class="btn btn-primary" type="submit">Send Message</button>
      </form>
      <dialog class="gcn-advisory__confirmation" aria-labelledby="advisory-confirmation-title">
        <h2 id="advisory-confirmation-title">Your enquiry has been successfully submitted!</h2>
        <p>Thank you for reaching out to GCN Advisory. Our team has received your enquiry and will contact you shortly.</p>
        <form method="dialog" data-turbo="false"><button class="btn btn-primary" autofocus>Close</button></form>
      </dialog>
    </section>
  </div>`
}

function field(name, label, type, autocomplete) {
  return `<label>${label}<input name="${name}" type="${type}" autocomplete="${autocomplete}" maxlength="${type === 'url' ? 500 : 254}" required></label>`
}

function list(items, className = '') {
  return `<ul class="${className}">${items.map(item => `<li>${item}</li>`).join('')}</ul>`
}

function contactPanel(title) {
  return `<section class="gcn-advisory__cta">
    <div class="container bm-container-md gcn-advisory__split">
      <h2>${title}</h2><a class="gcn-advisory__button" href="${enquiry}">Speak with our team</a>
    </div>
  </section>`
}
