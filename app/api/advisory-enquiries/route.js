import { advisoryServices, businessSizes } from '../../../lib/gcn-advisory-data.js'

const serviceIds = new Set([...advisoryServices.map(service => service.id), 'custom'])
const fields = {
  fullName: 254,
  email: 254,
  company: 254,
  website: 500,
  jobTitle: 254,
  businessSize: 16,
  whatsapp: 40,
  individualServices: 500,
  needs: 4000,
}

export async function POST(request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return reply('Submit the enquiry from the GCN website.', 403)
  }

  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) {
    return reply('Please submit the advisory enquiry form.', 415)
  }

  if (Number(request.headers.get('content-length')) > 50000) {
    return reply('The enquiry is too long.', 413)
  }

  const input = await request.text()
  if (input.length > 50000) return reply('The enquiry is too long.', 413)

  const form = new URLSearchParams(input)
  const enquiry = {}
  for (const [key, maxLength] of Object.entries(fields)) {
    const value = (form.get(key) ?? '').trim()
    const optional = key === 'whatsapp' || key === 'individualServices'
    if ((!optional && !value) || value.length > maxLength) {
      return reply('Check that all required fields are complete and within their limits.', 400)
    }
    enquiry[key] = value
  }

  let website
  try {
    website = new URL(enquiry.website)
  } catch {
    return reply('Enter a complete company website URL.', 400)
  }

  if (!['https:', 'http:'].includes(website.protocol) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email) ||
      !businessSizes.includes(enquiry.businessSize)) {
    return reply('Check your business email, website, and business size.', 400)
  }

  enquiry.services = [...new Set(form.getAll('services'))]
  if (!enquiry.services.length || !enquiry.services.every(service => serviceIds.has(service))) {
    return reply('Select at least one valid service option.', 400)
  }

  const endpoint = process.env.GCN_ADVISORY_CRM_WEBHOOK_URL
  const token = process.env.GCN_ADVISORY_CRM_WEBHOOK_TOKEN
  if (!endpoint || !token) {
    return reply('Online enquiries are unavailable right now. Please use the GCN contact page.', 503)
  }

  try {
    const url = new URL(endpoint)
    if (url.protocol !== 'https:') {
      return reply('Online enquiries are unavailable right now. Please use the GCN contact page.', 503)
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(enquiry),
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (response.ok && (await response.json()).saved === true) {
      return Response.json({ submitted: true }, { status: 201 })
    }
  } catch {
    // Failed or unconfirmed handoff must never show the success message.
  }

  return reply('Your enquiry could not be confirmed. Please use the GCN contact page for help.', 502)
}

function reply(message, status) {
  return Response.json({ submitted: false, message }, { status })
}
