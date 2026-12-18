import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { areasOf } from '../data/areas'
import { useProjectLabels } from '../hooks/useProjectLabels'
import { CHAMFER, CHAMFER_IN } from './hud'

const MAX_SCALE = 5
const clamp = (v) => Math.min(MAX_SCALE, Math.max(1, v))

const Chip = ({ children, red }) => (
  <span
    className={`border px-2 py-0.5 font-[Genos] text-sm uppercase tracking-[0.15em] ${
      red ? 'border-[var(--color-red)]/70 text-[var(--color-red)]' : 'border-white/20 text-gray-300'
    }`}
  >
    {children}
  </span>
)

const Section = ({ title, children }) => (
  <div className="mt-6">
    <h3 className="mb-2 font-[Genos] text-xs uppercase tracking-[0.3em] text-gray-500">{title}</h3>
    <div className="flex flex-wrap gap-2">{children}</div>
  </div>
)

const ProjectModal = ({ project, onClose }) => {
  const { t, i18n } = useTranslation()
  const labels = useProjectLabels()
  const base = `projects.items.${project.id}`
  const name = t(`${base}.name`, { defaultValue: project.name })
  const pick = (key) => (i18n.exists(key) ? t(key) : null)
  const desc = pick(`${base}.long`) ?? pick(`${base}.desc`) ?? project.desc ?? ''
  const role = pick(`${base}.role`)

  const media = (project.gallery?.length ? project.gallery : [project.image]).filter(Boolean)
  const [idx, setIdx] = useState(0)
  const [scale, setScale] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const drag = useRef(null)
  const viewer = useRef(null)

  const current = media[idx]
  const isVideo = typeof current === 'object'

  const resetView = useCallback(() => { setScale(1); setPos({ x: 0, y: 0 }) }, [])
  const go = useCallback((d) => setIdx((i) => (i + d + media.length) % media.length), [media.length])
  const zoom = useCallback((factor) => {
    const n = clamp(scale * factor)
    setScale(n)
    if (n === 1) setPos({ x: 0, y: 0 })
  }, [scale])

  useEffect(resetView, [idx, resetView])

  // Teclado + bloquear el scroll de la página mientras está abierto
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (!isVideo && (e.key === '+' || e.key === '=')) zoom(1.4)
      if (!isVideo && e.key === '-') zoom(1 / 1.4)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, go, zoom, isVideo])

  // Rueda del mouse = zoom (listener no pasivo para poder bloquear el scroll)
  useEffect(() => {
    const el = viewer.current
    if (!el || isVideo) return
    const onWheel = (e) => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15) }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [zoom, isVideo])

  const onPointerDown = (e) => {
    if (scale <= 1) return
    drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
  }
  const onPointerMove = (e) => {
    if (drag.current) setPos({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y })
  }
  const endDrag = () => { drag.current = null; setDragging(false) }

  const links = [
    project.demo && { href: project.demo, label: t('modal.demo') },
    project.repo && project.repo !== '#' && {
      href: project.repo,
      label: project.categories.includes('software') ? t('modal.code') : t('modal.behance'),
    },
  ].filter(Boolean)

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={name}
      className="fixed inset-0 z-[70] flex justify-center bg-black/90 p-3 backdrop-blur-sm md:p-8"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative flex max-h-full w-full min-w-0 max-w-[1400px] flex-col overflow-hidden border border-[var(--color-red)]/60 bg-[var(--color-black)] shadow-[0_0_30px_rgba(213,24,46,0.35)] md:flex-row">
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center border border-[var(--color-red)]/60 bg-black/70 text-[var(--color-red)] transition hover:bg-[var(--color-red)] hover:text-[var(--color-black)]"
        >
          ✕
        </button>

        {/* Visor */}
        <div className="flex h-[52vh] min-w-0 shrink-0 flex-col bg-black/70 md:h-auto md:flex-1">
          <div ref={viewer} className="relative flex-1 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              {isVideo ? (
                <video
                  key={current.video}
                  src={current.video}
                  poster={current.poster}
                  controls
                  loop
                  playsInline
                  className="max-h-full max-w-full"
                />
              ) : (
                <img
                  src={current}
                  alt={name}
                  draggable={false}
                  onDoubleClick={() => (scale > 1 ? resetView() : setScale(2.5))}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  className="max-h-full max-w-full select-none object-contain"
                  style={{
                    transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
                    transition: dragging ? 'none' : 'transform 160ms ease-out',
                    cursor: scale > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in',
                    touchAction: 'none',
                  }}
                />
              )}
            </div>

            {media.length > 1 && (
              <>
                <button onClick={() => go(-1)} aria-label="Anterior"
                  className="absolute left-2 top-1/2 z-10 grid h-11 w-9 -translate-y-1/2 place-items-center border border-[var(--color-red)]/60 bg-black/70 text-2xl text-[var(--color-red)] transition hover:bg-[var(--color-red)] hover:text-[var(--color-black)]">
                  ‹
                </button>
                <button onClick={() => go(1)} aria-label="Siguiente"
                  className="absolute right-2 top-1/2 z-10 grid h-11 w-9 -translate-y-1/2 place-items-center border border-[var(--color-red)]/60 bg-black/70 text-2xl text-[var(--color-red)] transition hover:bg-[var(--color-red)] hover:text-[var(--color-black)]">
                  ›
                </button>
              </>
            )}
          </div>

          {/* Barra: contador + zoom */}
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-[Genos] text-sm uppercase tracking-[0.2em] text-gray-300">
            <span>{idx + 1} / {media.length}</span>
            {!isVideo && (
              <span className="flex items-center gap-2">
                <button onClick={() => zoom(1 / 1.4)} aria-label="Alejar" className="px-2 hover:text-[var(--color-red)]">−</button>
                <span className="w-12 text-center">{Math.round(scale * 100)}%</span>
                <button onClick={() => zoom(1.4)} aria-label="Acercar" className="px-2 hover:text-[var(--color-red)]">+</button>
                <button onClick={resetView} className="px-2 hover:text-[var(--color-red)]">1:1</button>
              </span>
            )}
          </div>

          {/* Miniaturas */}
          {media.length > 1 && (
            <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-2">
              {media.map((m, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`${i + 1}`}
                  className={`h-14 w-20 shrink-0 overflow-hidden border transition ${
                    i === idx ? 'border-[var(--color-red)]' : 'border-white/15 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={typeof m === 'object' ? m.poster : m} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detalle */}
        <aside className="min-h-0 min-w-0 w-full overflow-y-auto border-t border-[var(--color-red)]/40 p-6 md:w-[380px] md:flex-none md:shrink-0 md:border-l md:border-t-0">
          <h2 className="pr-10 font-[Genos] text-2xl font-bold uppercase tracking-[0.15em] text-[var(--color-red)]">
            {name}
          </h2>

          <div className="mt-3 flex flex-wrap gap-2">
            {project.type.map((k) => <Chip key={k} red>{labels.origin(k)}</Chip>)}
            {project.wip && <Chip red>{t('projects.status.wip')}</Chip>}
          </div>

          {desc && <p className="mt-5 font-[Genos] text-lg leading-relaxed text-gray-300">{desc}</p>}
          {role && (
            <>
              <h3 className="mt-6 font-[Genos] text-xs uppercase tracking-[0.3em] text-gray-500">{t('modal.role')}</h3>
              <p className="mt-2 font-[Genos] text-lg leading-relaxed text-gray-300">{role}</p>
            </>
          )}

          {project.kinds?.length > 0 && (
            <Section title={t('modal.kinds')}>
              {project.kinds.map((k) => <Chip key={k} red>{labels.kind(null, k)}</Chip>)}
            </Section>
          )}
          {areasOf(project).length > 0 && (
            <Section title={t('modal.areas')}>
              {areasOf(project).map((k) => <Chip key={k}>{labels.area(k)}</Chip>)}
            </Section>
          )}
          {project.tags?.length > 0 && (
            <Section title={t('modal.tools')}>
              {project.tags.map((k) => <Chip key={k}>{labels.tech(null, k)}</Chip>)}
            </Section>
          )}

          {links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ clipPath: CHAMFER }}
                  className="group bg-[var(--color-red)]/70 p-px transition hover:bg-[var(--color-red)]"
                >
                  <span
                    style={{ clipPath: CHAMFER_IN }}
                    className="block bg-[var(--color-black)] px-4 py-2 font-[Genos] text-sm font-bold uppercase tracking-[0.25em] text-[var(--color-red)] transition group-hover:bg-[var(--color-red)] group-hover:text-[var(--color-black)]"
                  >
                    {l.label} ↗
                  </span>
                </a>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>,
    document.body
  )
}

export default ProjectModal