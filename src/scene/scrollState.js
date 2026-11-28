export const scrollState = { progress: 0 }

const update = () => {
  const p = window.scrollY / window.innerHeight
  scrollState.progress = Math.min(Math.max(p, 0), 1)
}

window.addEventListener('scroll', update, { passive: true })
window.addEventListener('resize', update)
update()