const manager = document.querySelector('[data-questions-manager]')
const list = document.querySelector('[data-question-items]')
const editor = document.querySelector('[data-question-form]')
const status = document.querySelector('[data-question-status]')
const questionForm = editor
const questionsApi = '/api/admin/ten-questions'
let questions = []

async function adminFetch(url, options) {
  const send = token => {
    const headers = new Headers(options.headers || {})
    if (token) headers.set('Authorization', 'Bearer ' + token)
    return fetch(url, { ...options, headers })
  }
  const rememberedToken = sessionStorage.getItem('gcnAdminToken')
  const response = await send(rememberedToken)
  if (response.status !== 401) return response
  const token = window.prompt('Enter the GCN admin token to continue.')
  if (!token) return response
  sessionStorage.setItem('gcnAdminToken', token.trim())
  return send(token.trim())
}

function setQuestionStatus(message, isError = false) {
  if (!status) return
  status.textContent = message
  status.classList.toggle('is-error', isError)
}

function showQuestionsManager() {
  if (!manager) return
  manager.hidden = false
  manager.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

window.openTenQuestionsManager = showQuestionsManager

function renderQuestions() {
  if (!list) return
  list.replaceChildren()
  if (!questions.length) {
    const empty = document.createElement('p')
    empty.className = 'question-items__empty'
    empty.textContent = 'No cards yet. Add an item to show it in the landing page section.'
    list.append(empty)
    return
  }

  for (const item of questions) {
    const card = document.createElement('article')
    card.className = 'question-item'
    const image = document.createElement('img')
    image.src = item.image
    image.alt = ''
    image.loading = 'lazy'
    const copy = document.createElement('div')
    copy.className = 'question-item__copy'
    const title = document.createElement('strong')
    title.textContent = item.title
    const subtitle = document.createElement('span')
    subtitle.textContent = item.subtitle || 'No subtext'
    const link = document.createElement('small')
    link.textContent = item.link
    copy.append(title, subtitle, link)
    const actions = document.createElement('div')
    actions.className = 'question-item__actions'
    const edit = document.createElement('button')
    edit.type = 'button'
    edit.className = 'plain-button'
    edit.textContent = 'Edit'
    edit.addEventListener('click', () => beginEdit(item))
    const remove = document.createElement('button')
    remove.type = 'button'
    remove.className = 'plain-button plain-button--danger'
    remove.textContent = 'Remove'
    remove.addEventListener('click', () => removeQuestion(item.id))
    actions.append(edit, remove)
    card.append(image, copy, actions)
    list.append(card)
  }
}

function beginEdit(item) {
  questionForm.reset()
  questionForm.elements.id.value = item?.id || ''
  questionForm.elements.title.value = item?.title || ''
  questionForm.elements.subtitle.value = item?.subtitle || ''
  questionForm.elements.image.value = item?.image || ''
  questionForm.elements.link.value = item?.link || ''
  questionForm.querySelector('[data-editor-heading]').textContent = item ? 'Edit 10 Questions item' : 'New 10 Questions item'
  questionForm.hidden = false
  questionForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  questionForm.elements.title.focus()
}

async function loadQuestions() {
  try {
    const response = await fetch(questionsApi, { cache: 'no-store' })
    const result = await response.json()
    if (!response.ok) throw new Error(result.error || 'Could not load the 10 Questions cards.')
    questions = result.items
    renderQuestions()
    setQuestionStatus(`${questions.length} items currently appear on the landing page.`)
  } catch (error) {
    setQuestionStatus(error.message, true)
  }
}

async function persistQuestions(nextQuestions) {
  const response = await adminFetch(questionsApi, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: nextQuestions }),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.error || 'Could not save the 10 Questions cards.')
  questions = result.items
  renderQuestions()
  setQuestionStatus('Saved. The landing page will show the updated cards when it is refreshed.')
}

document.querySelector('[data-add-question]')?.addEventListener('click', () => beginEdit(null))
document.querySelector('[data-cancel-question]')?.addEventListener('click', () => {
  questionForm.hidden = true
  questionForm.reset()
  setQuestionStatus('Changes cancelled.')
})

questionForm?.addEventListener('submit', async event => {
  event.preventDefault()
  const saveButton = questionForm.querySelector('[type="submit"]')
  saveButton.disabled = true
  setQuestionStatus('Saving item…')
  try {
    const values = new FormData(questionForm)
    const id = values.get('id') || `question-${crypto.randomUUID()}`
    let image = String(values.get('image') || '').trim()
    const imageFile = values.get('imageFile')
    if (imageFile instanceof File && imageFile.size > 0) {
      const upload = new FormData()
      upload.set('image', imageFile)
      const response = await adminFetch(`${questionsApi}/image`, { method: 'POST', body: upload })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not upload the image.')
      image = result.image
    }

    const item = {
      id,
      title: String(values.get('title') || '').trim(),
      subtitle: String(values.get('subtitle') || '').trim(),
      image,
      link: String(values.get('link') || '').trim(),
    }
    const nextQuestions = [...questions]
    const index = nextQuestions.findIndex(question => question.id === id)
    if (index === -1) nextQuestions.push(item)
    else nextQuestions[index] = item
    await persistQuestions(nextQuestions)
    questionForm.hidden = true
    questionForm.reset()
  } catch (error) {
    setQuestionStatus(error.message, true)
  } finally {
    saveButton.disabled = false
  }
})

async function removeQuestion(id) {
  const item = questions.find(question => question.id === id)
  if (!item || !window.confirm(`Remove “${item.title}” from the landing page?`)) return
  setQuestionStatus('Removing item…')
  try {
    await persistQuestions(questions.filter(question => question.id !== id))
  } catch (error) {
    setQuestionStatus(error.message, true)
  }
}

loadQuestions()
