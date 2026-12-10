const topics = new Set(['Partnership', 'Masterclass', 'Advisory', 'Guest enquiry', 'Press'])
const limits = { name: 160, company: 180, email: 254, topic: 40, message: 4000, intent: 100 }

export async function POST(request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return reply('Submit from the GCN website.', 403)
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) {
    return reply('Please use the GCN enquiry form.', 415)
  }
  if (Number(request.headers.get('content-length')) > 8192) return reply('This enquiry is too long.', 413)
  const input = await request.text()
  if (input.length > 8192) return reply('This enquiry is too long.', 413)
  const form = new URLSearchParams(input)
  const enquiry = {}
  for (const [field, limit] of Object.entries(limits)) {
    const value = (form.get(field) ?? '').trim()
    if ((!value && field !== 'intent' && field !== 'message') || value.length > limit) return reply('Please check the form fields.', 400)
    enquiry[field] = value
  }
  if (!topics.has(enquiry.topic) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return reply('Enter a valid email address and select an enquiry topic.', 400)
  }

  const endpoint = process.env.GCN_CONTACT_WEBHOOK_URL
  const token = process.env.GCN_CONTACT_WEBHOOK_TOKEN
  const unavailable = 'Online enquiries are unavailable right now. Please use the GCN contact page.'
  if (!endpoint || !token) return reply(unavailable, 503)
  try {
    const url = new URL(endpoint)
    if (url.protocol !== 'https:') return reply(unavailable, 503)
    const result = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(enquiry),
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (result.ok && (await result.json()).saved === true) return reply('Thank you. GCN has received your enquiry.', 201)
  } catch {
    // The receiving service must acknowledge the enquiry before success is shown.
  }
  return reply('We could not confirm your enquiry. Please use the GCN contact page.', 502)
}

function reply(message, status) {
  return Response.json({ submitted: status === 201, message }, { status })
}
