import './motion.css'

// [selector, jenis gerak]; aturan pertama yang cocok dipakai
const rules = [
  ['.home-header, .builder-header', 'down'],
  ['.home-hero-content > *', 'left'],
  ['.home-hero-visual', 'spin'],
  ['.home-feature-card', 'flip'],
  ['.home-template-mini, .builder-template-card', 'zoom'],
  ['.home-steps-grid > article:nth-child(odd), .builder-form', 'left'],
  ['.home-steps-grid > article:nth-child(even), .builder-preview', 'right'],
  ['.home-pricing-section > *, .home-audience-grid > article', 'zoom'],
  ['footer > *, main h1, main h2, main h3, main p, main article, main [class*="card"]', 'up'],
]

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new WeakSet()

  const observer = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((entry, i) => {
      const el = entry.target
      observer.unobserve(el)
      el.style.animationDelay = `${i * 0.12}s`
      el.dataset.m = 'in'
      el.addEventListener('animationend', function done(event) {
        if (event.target !== el) return
        delete el.dataset.m
        delete el.dataset.kind
        el.style.animationDelay = ''
        el.removeEventListener('animationend', done)
      })
    })
  })

  function scan() {
    for (const [selector, kind] of rules) {
      document.querySelectorAll(selector).forEach(el => {
        if (seen.has(el) || el.closest('.invite, .preview-paper, [data-m]')) return
        seen.add(el)
        el.dataset.m = 'wait'
        el.dataset.kind = kind
        observer.observe(el)
      })
    }
    // kelopak berguguran hanya di Home
    if (document.querySelector('.home-hero') && !document.querySelector('.m-petals')) {
      const layer = document.createElement('div')
      layer.className = 'm-petals'
      layer.setAttribute('aria-hidden', 'true')
      for (let i = 0; i < 16; i++) {
        const petal = document.createElement('i')
        petal.style.cssText = `left:${(i * 41) % 100}%;animation-delay:-${(i * 1.9) % 14}s;animation-duration:${10 + (i % 5) * 2}s`
        layer.append(petal)
      }
      document.body.append(layer)
    }
  }

  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true })
  scan()
}
