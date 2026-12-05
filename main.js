// Aparición suave de las secciones al hacer scroll. Sin dependencias.
(() => {
  const year = document.getElementById('year')
  if (year) year.textContent = String(new Date().getFullYear())

  const items = document.querySelectorAll('.reveal')
  const showAll = () => items.forEach(item => item.classList.add('in'))

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    showAll()
    return
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('in')
      obs.unobserve(entry.target)
    })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })

  items.forEach(item => observer.observe(item))
})()
