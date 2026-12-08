const topics = {
  'partner-deck': ['Partnership', 'Partner deck'],
  partnership: ['Partnership', 'Partnership conversation'],
  masterclass: ['Masterclass', 'Masterclass enquiry'],
}

function applyContactTopic() {
  const form = document.querySelector('[data-gcn-contact]')
  const key = new URLSearchParams(location.search).get('enquiry')
  if (form && Object.hasOwn(topics, key)) form.elements.topic.value = topics[key][0]
}

document.addEventListener('turbo:load', applyContactTopic)
applyContactTopic()

document.addEventListener('submit', async event => {
  const form = event.target
  if (!form.matches('[data-gcn-contact]')) return
  event.preventDefault()
  const button = form.querySelector('button[type=submit]')
  if (button.disabled) return
  const status = form.querySelector('[data-gcn-contact-status]')
  const data = new URLSearchParams(new FormData(form))
  const key = new URLSearchParams(location.search).get('enquiry')
  if (Object.hasOwn(topics, key) && topics[key][0] === data.get('topic')) {
    data.set('intent', topics[key][1])
  }
  button.disabled = true
  status.textContent = 'Sending your enquiry...'
  try {
    const response = await fetch(form.action, { method: 'POST', body: data })
    const result = await response.json()
    status.textContent = result.message
    if (response.ok && result.submitted) form.reset()
  } catch {
    status.textContent = 'We could not confirm your enquiry. Please use the GCN contact page.'
  } finally {
    button.disabled = false
  }
})
