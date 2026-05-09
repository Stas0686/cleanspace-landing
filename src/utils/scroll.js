export function scrollToSection(elementId, behavior = 'smooth') {
  const el = document.getElementById(elementId)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 80
  window.scrollTo({ top, behavior })
}
