import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useInView } from '../hooks/useInView'
import { useProjectLabels } from '../hooks/useProjectLabels'
import ProjectModal from './ProjectModal'
import FrameCard from '../assets/frames/F4-card.svg?react'

const FLICKER = [[7, 2.5], [8.5, 3.4], [6, 1.8]]
const GLYPH = { software: '</>', visual: '✦' }

const Z = ({ box, size, delay = 0, shown, className = '', children }) => (
  <div
    className={`absolute font-[Genos] leading-snug ${box} ${className}`}
    style={{
      fontSize: `max(${size[0]}px, ${size[1]}cqw)`,
      animation: shown ? `text-in 0.5s ${delay}ms ease-out both` : 'none',
    }}
  >
    {children}
  </div>
)

const ProjectCard = ({ project, index = 0, className = '' }) => {
  const { t } = useTranslation()
  const labels = useProjectLabels()
  const [ref, inView] = useInView(0.2)
  const [shown, setShown] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => { if (inView) setShown(true) }, [inView])

  const d = (index % 3) * 150
  const flick = FLICKER[index % FLICKER.length]
  const href = project.demo || project.repo || '#'
  const external = href.startsWith('http')

  // Los proyectos solo visuales abren el modal; el resto lleva al repo o a la demo
  const hasModal = project.categories.includes('visual') && !project.categories.includes('software')
  const Root = hasModal ? 'button' : 'a'
  const rootProps = hasModal ? { type: 'button', onClick: () => setOpen(true), 'aria-haspopup': 'dialog' }: { href, target: external ? '_blank' : undefined, rel: 'noopener noreferrer' }

  const name = t(`projects.items.${project.id}.name`, { defaultValue: project.name })
  const kind = project.kinds?.[0] ? labels.kind(null, project.kinds[0]) : null
  const origin = project.type.map((k) => labels.origin(k)).join(' · ')
  const tagsText = project.tags.slice(0, 3).map((k) => labels.tech(null, k)).join(' · ')
  const glyph = project.categories.length > 1 ? '◈' : GLYPH[project.categories[0]]

  return (
    <>
      <Root
        ref={ref}
        {...rootProps}
        className={`text-left @container group relative block text-[var(--color-red)] transition-transform duration-300 hover:-translate-y-1 ${className}`}
        style={{ aspectRatio: '800 / 940' }}
      >
        {/* Imagen detrás del frame */}
        <div
          className="absolute left-[12%] top-[5.5%] w-[76%] h-[47.5%] overflow-hidden"
          style={{ animation: shown ? `text-in 0.6s ${d + 500}ms ease-out both` : 'none' }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={name}
              style={{ objectPosition: project.imagePos || 'center' }}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#2a0f14] to-[#101010]" />
          )}
          <div className="absolute inset-0 pointer-events-none opacity-30 [background:repeating-linear-gradient(0deg,rgba(0,0,0,0.6)_0_1px,transparent_1px_3px)]" />

          {/* Categoría */}
          <div
            className="absolute left-0 top-0 flex max-w-[38%] flex-col items-start gap-px font-[Genos] uppercase"
            style={{ fontSize: 'max(9px, 2.5cqw)' }}
          >
            {kind && (
              <span className="max-w-full truncate bg-[var(--color-red)] px-[0.6em] py-[0.15em] font-bold tracking-[0.12em] text-[var(--color-black)]">
                {kind}
              </span>
            )}
            <span className="max-w-full truncate bg-black/70 px-[0.6em] py-[0.15em] tracking-[0.12em] text-gray-300">
              {origin}
            </span>
            {project.wip && (
              <span className="max-w-full truncate bg-[var(--color-yellow)] px-[0.6em] py-[0.15em] font-bold tracking-[0.12em] text-[var(--color-black)]">
                {t('projects.status.wip')}
              </span>
            )}
          </div>
        </div>

        <FrameCard
          className="absolute inset-0 w-full h-full overflow-visible drop-shadow-[0_0_6px_rgba(213,24,46,0.7)] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_14px_rgba(213,24,46,0.95)]"
          style={{
            animation: shown
              ? `frame-boot-ltr 0.9s steps(18,end) ${d}ms both, flicker ${flick[0]}s ${flick[1]}s infinite`
              : 'none',
          }}
        />

        <Z box="left-[13%] top-[62.8%] w-[62%] h-[5%]" size={[10, 2.9]} delay={d + 700} shown={shown}
           className="flex items-center whitespace-nowrap overflow-hidden text-ellipsis uppercase tracking-[0.2em] text-gray-300">
          {tagsText}
        </Z>

        <Z box="left-[13.2%] top-[70.7%] w-[8%] aspect-square" size={[10, 2.8]} delay={d + 750} shown={shown}
           className="grid place-items-center font-bold text-[var(--color-black)]">
          {glyph}
        </Z>

        <Z box="left-[24%] top-[69.6%] w-[62%] h-[9%]" size={[12, 4]} delay={d + 800} shown={shown}
           className="flex items-center font-bold uppercase tracking-[0.08em] leading-tight text-gray-200">
          <span className="line-clamp-2">{name}</span>
        </Z>

        <Z box="left-[14%] top-[80.6%] w-[72%] h-[12%]" size={[11, 3.4]} delay={d + 900} shown={shown}
           className="text-gray-300 line-clamp-3">
          {t(`projects.items.${project.id}.desc`, { defaultValue: project.desc ?? '' })}
        </Z>
      </Root>

      {open && <ProjectModal project={project} onClose={() => setOpen(false)} />}
    </>
  )
}

export default ProjectCard