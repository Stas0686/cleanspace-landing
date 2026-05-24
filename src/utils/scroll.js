function getHeaderOffset() {
  const header = document.querySelector('header')
  return header?.offsetHeight ?? 88
}

export function scrollToSection(elementId, behavior = 'smooth') {
  const el = document.getElementById(elementId)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset() - 8
  window.scrollTo({ top, behavior })
}
