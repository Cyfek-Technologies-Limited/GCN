document.addEventListener('click', event => {
  const target = event.target
  if (!(target instanceof Element)) return
  const menuButton = target.closest('.gcn-menu-toggle')
  const siteNav = document.querySelector('#gcn-site-nav')
  if (menuButton) {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true'
    menuButton.setAttribute('aria-expanded', String(!expanded))
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation')
    siteNav?.classList.toggle('is-open', !expanded)
    return
  }
  if (target.closest('#gcn-site-nav a')) {
    document.querySelector('.gcn-menu-toggle')?.setAttribute('aria-expanded', 'false')
    document.querySelector('.gcn-menu-toggle')?.setAttribute('aria-label', 'Open navigation')
    siteNav?.classList.remove('is-open')
  }
  if (target.closest('[data-episode-next]')) {
    document.querySelector('[data-episode-row]')?.scrollBy({ left: 120, behavior: 'smooth' })
  }
})

document.addEventListener('submit', event => {
  const form = event.target
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-gcn-newsletter]')) return
  event.preventDefault()
  const status = document.querySelector('[data-newsletter-status]')
  if (status) status.textContent = 'Newsletter sign-up is coming soon. Please check back.'
})
