document.addEventListener('submit', async event => {
  const form = event.target
  if (!form.matches('[data-contact-enquiry]')) return
  event.preventDefault()
  const button = form.querySelector('button[type="submit"]')
  const status = form.querySelector('[data-contact-status]')
  if (button.disabled) return
  button.disabled = true
  status.textContent = 'Sending your enquiry…'
  try {
    const response = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
    const result = await response.json()
    status.textContent = result.message
    if (response.ok && result.submitted) {
      form.reset()
      document.querySelector('[data-contact-dialog]')?.showModal()
    }
  } catch {
    status.textContent = 'We could not confirm your enquiry. Please try again.'
  } finally {
    button.disabled = false
  }
})

document.addEventListener('click', event => {
  if (event.target.closest('[data-close-dialog]')) document.querySelector('[data-contact-dialog]')?.close()
  if (event.target.matches('[data-admin-bell]')) document.querySelector('#admin-feedback').textContent = 'You’re all caught up.'
  if (event.target.matches('[data-create-ad]')) document.querySelector('#admin-feedback').textContent = 'New ad draft is ready.'
  if (event.target.matches('[data-publish-ad]')) document.querySelector('#admin-feedback').textContent = 'Ad draft saved in this session.'
  if (event.target.matches('[data-close-ad]')) document.querySelector('#ad-preview').hidden = true
  if (event.target.matches('[data-admin-upload]')) {
    const input = document.querySelector('#admin-quick-upload')
    input.accept = event.target.dataset.adminUpload === 'image' ? 'image/*' : 'video/*'
    input.click()
  }
})
