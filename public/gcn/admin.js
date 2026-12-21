const toast = document.querySelector('#admin-toast')
let toastTimer

function notify(message) {
  if (!toast) return
  toast.textContent = message
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800)
}

const adCopy = document.querySelector('#ad-copy')
const previewTitle = document.querySelector('#preview-title')
const previewDescription = document.querySelector('#preview-description')
const adStatus = document.querySelector('#ad-status')
const mediaInput = document.querySelector('#ad-media')
const previewImage = document.querySelector('#ad-preview-image')

document.querySelector('.create-ad')?.addEventListener('click', () => {
  document.querySelector('#ad-form')?.reset()
  if (adCopy) adCopy.innerHTML = ''
  if (previewTitle) previewTitle.textContent = 'GCN Event'
  if (previewDescription) previewDescription.textContent = "Don't Miss Out!"
  if (adStatus) adStatus.textContent = ''
  notify('New ad draft is ready.')
  adCopy?.focus()
})

adCopy?.addEventListener('input', () => {
  const text = adCopy.innerText.trim().split('\n').filter(Boolean)
  if (previewTitle) previewTitle.textContent = text[0] || 'GCN Event'
  if (previewDescription) previewDescription.textContent = text.slice(1).join(' ') || "Don't Miss Out!"
})

document.querySelectorAll('.editor-tools button').forEach(button => {
  button.addEventListener('click', () => {
    const command = button.dataset.command
    if (command === 'createLink') {
      const url = window.prompt('Enter the link URL')
      if (url) document.execCommand(command, false, url)
    } else document.execCommand(command, false)
    adCopy?.focus()
  })
})

mediaInput?.addEventListener('change', () => {
  const file = mediaInput.files?.[0]
  if (!file) return
  if (file.type.startsWith('image/') && previewImage) {
    previewImage.src = URL.createObjectURL(file)
    previewImage.onload = () => URL.revokeObjectURL(previewImage.src)
  }
  notify(`${file.name} added to the ad preview.`)
})

const uploadBox = document.querySelector('.upload-box')
uploadBox?.addEventListener('dragover', event => {
  event.preventDefault()
  uploadBox.classList.add('dragging')
})
uploadBox?.addEventListener('dragleave', () => uploadBox.classList.remove('dragging'))
uploadBox?.addEventListener('drop', event => {
  event.preventDefault()
  uploadBox.classList.remove('dragging')
  const file = event.dataTransfer?.files?.[0]
  if (!file || !mediaInput) return
  const transfer = new DataTransfer()
  transfer.items.add(file)
  mediaInput.files = transfer.files
  mediaInput.dispatchEvent(new Event('change', { bubbles: true }))
})

document.querySelector('#ad-form')?.addEventListener('submit', event => {
  event.preventDefault()
  if (adStatus) adStatus.textContent = 'Ad draft saved in this session.'
})

document.querySelector('.preview-close')?.addEventListener('click', () => {
  document.querySelector('#ad-preview')?.classList.toggle('preview-hidden')
})

document.querySelector('.admin-bell')?.addEventListener('click', () => notify('You’re all caught up.'))
document.querySelector('.admin-user')?.addEventListener('click', () => notify('Signed in as Admin.'))

const quickUpload = document.querySelector('#quick-upload')
document.querySelectorAll('[data-open-upload]').forEach(button => {
  button.addEventListener('click', () => {
    const kind = button.dataset.openUpload
    if (quickUpload) {
      quickUpload.accept = kind === 'image' ? 'image/*' : 'video/*'
      quickUpload.click()
    }
  })
})
quickUpload?.addEventListener('change', () => {
  const file = quickUpload.files?.[0]
  if (file) notify(`${file.name} selected. Upload storage is not connected yet.`)
})
document.querySelectorAll('[data-open-section]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.openSection === 'questions') window.openTenQuestionsManager?.()
    else notify(`${button.textContent.trim()} workspace is ready to connect.`)
  })
})

document.querySelectorAll('.admin-nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault()
    document.querySelectorAll('.admin-nav a').forEach(item => item.classList.remove('active'))
    link.classList.add('active')
    if (link.dataset.openSection === 'questions') window.openTenQuestionsManager?.()
    else notify(`${link.innerText.trim()} workspace is ready to connect.`)
  })
})
