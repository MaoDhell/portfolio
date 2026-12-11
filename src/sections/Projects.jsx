import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useInView } from '../hooks/useInView'
import { PROJECTS } from '../data/projects'
import { CHAMFER, CHAMFER_IN } from '../components/hud'
import ProjectCard from '../components/ProjectCard'
import FrameFilter from '../assets/frames/F7.svg?react'

const usePerPage = () => {
  const [n, setN] = useState(3)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const f = () => setN(mq.matches ? 3 : 1)
    f()
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return n
}

const PortalButton = ({ to, children }) => (
  <Link
    to={to}
    style={{ clipPath: CHAMFER }}
    className="pointer-events-auto group flex-1 bg-[var(--color-red)]/60 p-px transition hover:bg-[var(--color-red)]"
  >
    <span
      style={{ clipPath: CHAMFER_IN }}
      className="flex h-full items-center justify-center bg-[var(--color-black)] text-center font-[Genos] font-bold uppercase tracking-[0.2em] text-[var(--color-red)] transition group-hover:bg-[var(--color-red)] group-hover:text-[var(--color-black)]"
    >
      {children}
    </span>
  </Link>
)

const FEATURED = PROJECTS.filter((p) => p.featured)
const GAP = 3          // % del ancho del carrusel entre tarjetas
const INTERVAL = 3000  // ms entre desplazamientos automáticos

const Arrow = ({ dir, onClick, label }) => (
  <button
    onClick={onClick}
    aria-label={label}
    style={{ clipPath: CHAMFER }}
    className={`group absolute top-1/2 z-10 h-12 w-10 -translate-y-1/2 bg-[var(--color-red)]/70 p-px transition hover:bg-[var(--color-red)] md:h-14 md:w-12 ${
      dir === 'prev' ? 'left-0 -scale-x-100' : 'right-0'
    }`}
  >
    <span
      style={{ clipPath: CHAMFER_IN }}
      className="grid h-full w-full place-items-center bg-[var(--color-black)] text-[var(--color-red)] transition group-hover:bg-[var(--color-red)] group-hover:text-[var(--color-black)]"
    >
      <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
        <path d="M9 5l7 7-7 7" />
      </svg>
    </span>
  </button>
)

const Projects = () => {
  const { t } = useTranslation()
  const [ref, inView] = useInView(0.25)
  const [seen, setSeen] = useState(false)
  const perPage = usePerPage()

  const n = FEATURED.length
  const canSlide = n > perPage
  const [pos, setPos] = useState(0)
  const [anim, setAnim] = useState(true)
  const [paused, setPaused] = useState(false)

  const items = canSlide ? [...FEATURED, ...FEATURED.slice(0, perPage)] : FEATURED
  const cardW = `calc((100% - ${(perPage - 1) * GAP}%) / ${perPage})`
  const step = (100 - (perPage - 1) * GAP) / perPage + GAP

  const next = useCallback(() => {
    setAnim(true)
    setPos((p) => (p >= n ? p : p + 1))
  }, [n])

  const prev = () => {
    if (pos === 0) {
      setAnim(false)
      setPos(n)
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnim(true)
          setPos(n - 1)
        })
      )
    } else {
      setAnim(true)
      setPos((p) => p - 1)
    }
  }

  const goTo = (i) => {
    setAnim(true)
    setPos(i)
  }

  const onTrackEnd = (e) => {
    if (e.target !== e.currentTarget) return
    if (pos >= n) {
      setAnim(false)
      setPos(pos - n)
    }
  }

  useEffect(() => { if (inView) setSeen(true) }, [inView])
  useEffect(() => { setAnim(false); setPos(0) }, [perPage])

  // Autoplay: se pausa con el mouse encima, fuera de pantalla o con "reducir movimiento"
  useEffect(() => {
    if (!canSlide || paused || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(next, INTERVAL)
    return () => clearInterval(id)
  }, [canSlide, paused, inView, pos, next])

  return (
    <section
      id="projects"
      ref={ref}
      className="relative min-h-screen bg-[var(--color-black)] px-6 md:px-16 lg:px-24 pt-32 md:pt-44 pb-20"
    >
      {/* Encabezado */}
      <header className="relative mb-12 md:mb-16">
        <div className="flex items-center gap-4">
          <div
            className="shrink-0 font-[Genos] uppercase"
            style={{ animation: seen ? 'text-in 0.6s ease-out both' : 'none' }}
          >
            <div style={{ clipPath: CHAMFER }} className="bg-[var(--color-red)] p-px">
              <div
                style={{ clipPath: CHAMFER_IN }}
                className="bg-[var(--color-black)] px-5 py-2 text-xl md:text-3xl font-bold tracking-[0.25em] text-[var(--color-red)]"
              >
                {t('projects.title')}
              </div>
            </div>
            <div style={{ clipPath: CHAMFER }} className="ml-8 -mt-px w-fit bg-[var(--color-red)]/70 p-px">
              <div
                style={{ clipPath: CHAMFER_IN }}
                className="bg-[var(--color-black)] px-4 py-1 text-sm md:text-lg tracking-[0.35em] text-[var(--color-red)]"
              >
                {t('projects.subtitle')}
              </div>
            </div>
          </div>

          <div
            className="hidden md:flex flex-1 items-center gap-6 text-[var(--color-red)]"
            style={{ animation: seen ? 'frame-boot-ltr 1.2s steps(24,end) 0.3s both' : 'none' }}
          >
            <span className="h-px flex-1 bg-current shadow-[0_0_6px_currentColor]" />
            <span className="flex gap-3">
              {Array.from({ length: 9 }, (_, i) => (
                <i key={i} className="block h-4 w-[6px] -skew-x-[28deg] bg-current shadow-[0_0_6px_currentColor]" />
              ))}
            </span>
            <span className="h-px w-[8%] bg-current shadow-[0_0_6px_currentColor]" />
            <span className="block h-3 w-3 rounded-full border-2 border-current shadow-[0_0_8px_currentColor]" />
          </div>
        </div>

        <span
          className="hidden md:block absolute right-[5px] top-1/2 mt-2 h-24 w-px origin-top bg-[var(--color-red)] shadow-[0_0_6px_var(--color-red)]"
          style={{ animation: seen ? 'line-grow 0.8s 1.5s cubic-bezier(0.22,1,0.36,1) both' : 'none' }}
        />
      </header>

      {/* Tarjetas destacadas */}
      <div
        className="relative mx-auto max-w-[1300px] px-12 md:px-16"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {canSlide && <Arrow dir="prev" onClick={prev} label="Anterior" />}

        <div className="overflow-hidden px-3 py-6">
          <div
            className={`flex ${canSlide ? '' : 'justify-center'}`}
            onTransitionEnd={onTrackEnd}
            style={{
              gap: `${GAP}%`,
              transform: `translateX(-${pos * step}%)`,
              transition: anim ? 'transform 700ms cubic-bezier(0.22,1,0.36,1)' : 'none',
            }}
          >
            {items.map((p, i) => (
              <div key={`${p.id}-${i}`} style={{ flex: `0 0 ${cardW}` }}>
                <ProjectCard project={p} index={i % 3} className="w-full" />
              </div>
            ))}
          </div>
        </div>

        {canSlide && <Arrow dir="next" onClick={next} label="Siguiente" />}
      </div>

      {canSlide && (
        <div className="mt-4 flex justify-center gap-3">
          {FEATURED.map((p, i) => (
            <button
              key={p.id}
              aria-label={p.name}
              onClick={() => goTo(i)}
              className={`h-3 rounded-full bg-[var(--color-red)] transition-all ${
                i === pos % n ? 'w-6 shadow-[0_0_8px_var(--color-red)]' : 'w-3 opacity-40 hover:opacity-80'
              }`}
            />
          ))}
        </div>
      )}

      {/* Puertas al portafolio completo */}
      <p
        className="mt-18 text-center font-[Genos] font-bold text-sm uppercase tracking-[0.35em] text-gray-400"
        style={{ animation: seen ? 'text-in 0.5s 1s ease-out both' : 'none' }}
      >
        {t('projects.more')}
      </p>
      <div className="@container relative mx-auto mt-2 w-[min(94vw,600px)]" style={{ aspectRatio: '1200 / 500' }}>
        <FrameFilter
          className="absolute inset-0 h-full w-full overflow-visible text-[var(--color-red)] drop-shadow-[0_0_6px_rgba(213,24,46,0.7)]"
          style={{
            animation: seen ? 'frame-boot-ltr 0.9s steps(18,end) 0.6s both, flicker 8s 2s infinite' : 'none',
          }}
        />
        <div
          className="absolute left-[8%] top-[36%] flex h-[28%] w-[84%] gap-[3%]"
          style={{ fontSize: 'max(12px, 2.4cqw)', animation: seen ? 'text-in 0.5s 1.1s ease-out both' : 'none' }}
        >
          <PortalButton to="/work/visual">{t('portfolio.title.visual')}</PortalButton>
          <PortalButton to="/work/software">{t('portfolio.title.software')}</PortalButton>
        </div>
      </div>
    </section>
  )
}

export default Projects