const dialogs = new WeakMap()

document.addEventListener('click', event => {
  const card = event.target.closest('a[data-masterclass-card]')
  if (!card || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return

  const dialog = document.getElementById('gcn-masterclass-dialog')
  if (!dialog) return
  event.preventDefault()

  // Turbo navigation can replace the dialog without re-running this script.
  if (!dialogs.has(dialog)) dialogs.set(dialog, bindDialog(dialog))
  dialogs.get(dialog)(card)
})

function bindDialog(dialog) {
  const preview = dialog.querySelector('video')
  const previewButton = dialog.querySelector('[data-masterclass-play]')
  let activeCard

  previewButton.addEventListener('click', () => {
    if (!activeCard) return
    preview.src = activeCard.dataset.preview
    preview.hidden = false
    previewButton.hidden = true
    preview.focus()
    preview.play().catch(() => {
      // Keep native controls available if playback needs another gesture.
    })
  })

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })

  dialog.addEventListener('close', () => {
    preview.pause()
    preview.removeAttribute('src')
    preview.load()
    preview.hidden = true
    previewButton.hidden = false
    activeCard?.focus()
    activeCard = undefined
  })

  return card => {
    activeCard = card
    dialog.querySelector('[data-masterclass-title]').textContent = card.querySelector('.vc-poster__subtitle').textContent
    dialog.querySelector('[data-masterclass-instructor]').textContent = 'With ' + card.querySelector('.vc-poster__title').textContent
    dialog.querySelector('[data-masterclass-description]').textContent = card.dataset.description
    dialog.querySelector('[data-masterclass-portrait]').src = card.querySelector('img').src
    dialog.querySelector('[data-masterclass-original-price]').textContent = card.dataset.originalPrice
    dialog.querySelector('[data-masterclass-price]').textContent = card.dataset.price
    dialog.querySelector('[data-masterclass-sale]').textContent = card.dataset.sale
    dialog.querySelector('[data-masterclass-enroll]').href = card.dataset.enroll
    dialog.showModal()
  }
}
