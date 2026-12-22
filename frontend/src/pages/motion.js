import './motion.css'

// [selector, jenis gerak]; aturan pertama yang cocok dipakai
const rules = [
  ['.navbar, .builder-header', 'down'],
  ['.hero-content > *', 'left'],
  ['.hero-visual', 'spin'],
  ['.feature-card', 'flip'],
  ['.template-item, .builder-template-card', 'zoom'],
  ['.steps-grid > div:nth-child(odd), .builder-form', 'left'],
  ['.steps-grid > div:nth-child(even), .builder-preview', 'right'],
  ['.cta-section > *', 'zoom'],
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
    if (document.querySelector('.hero') && !document.querySelector('.m-petals')) {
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
