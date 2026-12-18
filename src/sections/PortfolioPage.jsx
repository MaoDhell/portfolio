import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PROJECTS } from '../data/projects'
import { areasOf } from '../data/areas'
import { CHAMFER, CHAMFER_IN } from '../components/hud'
import ProjectCard from '../components/ProjectCard'
import { useProjectLabels } from '../hooks/useProjectLabels'
import bg from '../assets/portfolio-bg.webp'

const Select = ({ label, value, onChange, options }) => (
  <label className="flex flex-col gap-1 font-[Genos] text-xs uppercase tracking-[0.25em] text-[var(--color-red)]">
    {label}
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="min-w-44 border border-[var(--color-red)]/60 bg-[var(--color-black)] px-3 py-2 text-sm normal-case tracking-normal text-gray-200 outline-none transition focus:border-[var(--color-red)] focus:shadow-[0_0_8px_rgba(213,24,46,0.5)]"
    >
      {options.map(([v, text]) => (
        <option key={v} value={v}>{text}</option>
      ))}
    </select>
  </label>
)

const TABS = ['software', 'visual']

const PortfolioPage = () => {
  const { type } = useParams()
  const { t } = useTranslation()
  const labels = useProjectLabels()
  const [tech, setTech] = useState('all')
  const [kind, setKind] = useState('all')
  const [origin, setOrigin] = useState('all')
  const [area, setArea] = useState('all')

  useEffect(() => { setTech('all'); setKind('all'); setOrigin('all'); setArea('all') }, [type])

  if (!TABS.includes(type)) return <Navigate to="/" replace />

  const base = PROJECTS.filter((p) => p.categories.includes(type))
  const byLabel = (fn) => (a, b) => fn(a).localeCompare(fn(b))
  const techs = [...new Set(base.flatMap((p) => p.tags))].sort(byLabel((k) => labels.tech(type, k)))
  const kindList = [...new Set(base.flatMap((p) => p.kinds || []))].sort(byLabel((k) => labels.kind(type, k)))
  const origins = [...new Set(base.flatMap((p) => p.type))].sort(byLabel(labels.origin))
  const areaList = [...new Set(base.flatMap(areasOf))]
  const list = base.filter(
    (p) =>
      (tech === 'all' || p.tags.includes(tech)) &&
      (kind === 'all' || (p.kinds || []).includes(kind)) &&
      (origin === 'all' || p.type.includes(origin)) &&
      (area === 'all' || areasOf(p).includes(area))
  )

  return (
    <section className="relative min-h-screen bg-[var(--color-black)] px-6 md:px-16 lg:px-24 pt-32 pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[380px] bg-cover bg-top opacity-55 brightness-150 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        style={{ backgroundImage: `url(${bg})` }}
      />

      <div className="relative z-10">
        <Link
          to="/#projects"
          className="font-[Genos] text-sm uppercase tracking-[0.3em] text-gray-400 transition hover:text-[var(--color-red)]"
        >
          ← {t('portfolio.back')}
        </Link>

        <h1 className="sr-only">{t(`portfolio.title.${type}`)}</h1>
        <nav className="mt-6 flex w-fit flex-wrap gap-2" aria-label="Portafolio">
          {TABS.map((tab) => {
            const active = tab === type
            return (
              <Link
                key={tab}
                to={`/work/${tab}`}
                replace
                aria-current={active ? 'page' : undefined}
                style={{ clipPath: CHAMFER }}
                className={`p-px transition ${
                  active ? 'bg-[var(--color-red)]' : 'bg-[var(--color-red)]/40 hover:bg-[var(--color-red)]'
                }`}
              >
                <span
                  style={{ clipPath: CHAMFER_IN }}
                  className={`block px-5 py-2 font-[Genos] text-lg font-bold uppercase tracking-[0.25em] transition md:text-2xl ${
                    active
                      ? 'bg-[var(--color-red)] text-[var(--color-black)]'
                      : 'bg-[var(--color-black)] text-[var(--color-red)]'
                  }`}
                >
                  {t(`portfolio.title.${tab}`)}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Filtros + contador */}
        <div className="mt-8 mb-10 flex flex-wrap items-end gap-4 border-b border-[var(--color-red)]/30 pb-6">
          <Select
            label={t('portfolio.tech')}
            value={tech}
            onChange={setTech}
            options={[['all', t('portfolio.all')], ...techs.map((k) => [k, labels.tech(type, k)])]}
          />
          {areaList.length > 0 && (
            <Select
              label={t('portfolio.area')}
              value={area}
              onChange={setArea}
              options={[['all', t('portfolio.all')], ...areaList.map((k) => [k, labels.area(k)])]}
            />
          )}
          <Select
            label={t('portfolio.type')}
            value={kind}
            onChange={setKind}
            options={[['all', t('portfolio.all')], ...kindList.map((k) => [k, labels.kind(type, k)])]}
          />
          <Select
            label={t('portfolio.origin')}
            value={origin}
            onChange={setOrigin}
            options={[['all', t('portfolio.all')], ...origins.map((k) => [k, labels.origin(k)])]}
          />
          <p className="ml-auto font-[Genos] text-xl uppercase tracking-[0.25em] text-[var(--color-red)]">
            {t('portfolio.count', { count: list.length })}
          </p>
        </div>

        {list.length === 0 ? (
          <p className="font-[Genos] text-lg text-gray-400">{t('portfolio.empty')}</p>
        ) : (
          <div
            key={`${type}-${tech}-${kind}-${origin}-${area}`}
            className="mx-auto grid max-w-[1300px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {list.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} className="w-full" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default PortfolioPage