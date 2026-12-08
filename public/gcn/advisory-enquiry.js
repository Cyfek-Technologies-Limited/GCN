document.addEventListener('submit', async event => {
  const form = event.target
  if (!form.matches('form[data-advisory-enquiry]') || event.defaultPrevented) return
  event.preventDefault()

  const status = form.querySelector('[data-advisory-status]')
  const button = form.querySelector('button[type=submit]')
  if (button.disabled) return

  const data = new URLSearchParams(new FormData(form))
  if (!data.has('services')) {
    status.textContent = 'Select at least one service option.'
    form.querySelector('input[name=services]').focus()
    return
  }

  button.disabled = true
  status.textContent = 'Sending your enquiry…'

  try {
    const response = await fetch(form.action, { method: 'POST', body: data })
    const result = await response.json()
    if (!response.ok || result.submitted !== true) {
      status.textContent = result.message || 'Your enquiry could not be submitted.'
      return
    }

    form.reset()
    status.textContent = ''
    form.parentElement.querySelector('dialog').showModal()
  } catch {
    status.textContent = 'Could not connect. Please try again or contact GCN.'
  } finally {
    button.disabled = false
  }
})
