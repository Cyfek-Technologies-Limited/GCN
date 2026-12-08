const bannerDismissalKey = 'gcn.newsletterBannerDismissed'

function hideNewsletterBanner() {
  const banner = document.getElementById('gcn-newsletter-banner')
  if (banner) {
    banner.hidden = true
    banner.style.setProperty('display', 'none', 'important')
  }
}

function restoreNewsletterBannerDismissal() {
  try {
    if (sessionStorage.getItem(bannerDismissalKey) === 'true') hideNewsletterBanner()
  } catch {
    // The close button still works when browser storage is unavailable.
  }
}

document.addEventListener('click', event => {
  if (!event.target.closest('#gcn-newsletter-banner [data-dismiss-newsletter]')) return
  hideNewsletterBanner()
  try {
    sessionStorage.setItem(bannerDismissalKey, 'true')
  } catch {
    // Keep the banner dismissed on the current page even without storage.
  }
})

document.addEventListener('turbo:load', restoreNewsletterBannerDismissal)
restoreNewsletterBannerDismissal()
