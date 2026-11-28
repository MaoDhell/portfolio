import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { scrollState } from '../scene/scrollState'
import FrameStack from '../assets/frames/F2-TXT.svg?react'
import FrameEdu from '../assets/frames/F3-TXT-LEFT.svg?react'
import FrameBio from '../assets/frames/F1-TXT-LONG.svg?react'
import FrameStatus from '../assets/frames/F1-TXT.svg?react'

const STACK = [
  { key: 'backend', items: 'Java · Spring Boot · Node.js · Python' },
  { key: 'frontend', items: 'React · React Native · Tailwind · CSS' },
  { key: 'data', items: 'MySQL · MongoDB · Firebase · AWS' },
  { key: 'visual', items: 'R3F · Blender · Figma · Illustrator' },
]

// Aparece al pasar el 70% de la transición y no se esconde hasta bajar del 40%
const useAboutShown = () => {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const check = () => {
      const p = scrollState.progress
      setShown((prev) => (prev ? p > 0.4 : p > 0.7))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  return shown
}

// Contenedor del frame. `from` = lado (del SVG) donde arranca el barrido: el del nodo.
const HudPanel = ({ Frame, ratio, from = 'left', mirror = false, shown, delay = 0, flicker, className = '', children }) => (
  <div
    className={`@container absolute text-[var(--color-red)] transition-opacity ${
      shown ? 'opacity-100 duration-0' : 'opacity-0 duration-300'
    } ${className}`}
    style={{ aspectRatio: ratio }}
  >
    <Frame
      className={`absolute inset-0 w-full h-full overflow-visible drop-shadow-[0_0_6px_rgba(213,24,46,0.7)] ${
        mirror ? '-scale-x-100' : ''
      }`}
      style={{
        animation: shown
          ? `${from === 'left' ? 'frame-boot-ltr' : 'frame-boot-rtl'} 0.9s steps(18,end) ${delay}ms both, flicker ${flicker[0]}s ${flicker[1]}s infinite`
          : 'none',
      }}
    />
    {children}
  </div>
)

// Zona de texto posicionada en % del frame; el tamaño de letra sigue el ancho del frame (cqw)
const Zone = ({ box, size, shown, delay = 0, className = '', children }) => (
  <div
    className={`absolute font-[Genos] leading-snug ${box} ${className}`}
    style={{
      fontSize: `max(13px, ${size}cqw)`,
      animation: shown ? `text-in 0.5s ${delay}ms ease-out both` : 'none',
    }}
  >
    {children}
  </div>
)

const Title = ({ children, ...props }) => (
  <Zone {...props} className="flex items-center uppercase tracking-[0.35em] drop-shadow-[0_0_6px_rgba(213,24,46,0.6)]">
    {children}
  </Zone>
)

const EduItem = ({ title, sub }) => (
  <>
    <p className="text-gray-200 leading-tight">{title}</p>
    <p className="text-[var(--color-red)] uppercase tracking-[0.25em] text-[0.8em]">{sub}</p>
  </>
)

const About = () => {
  const { t } = useTranslation()
  const shown = useAboutShown()

  return (
    <section id="about" className="relative w-full h-screen">
      <div className="hidden md:block absolute inset-0 pointer-events-none">
        {/* ARRIBA-IZQUIERDA: Stack (F2 espejado, nodo hacia Mao) */}
        <HudPanel
          Frame={FrameStack} ratio="1200 / 500" mirror from="left"
          shown={shown} delay={0} flicker={[7, 2.5]}
          className="left-[3%] top-[11%] w-[min(42vw,780px)]"
        >
          <Title box="left-[10%] top-[16%] w-[38%] h-[9%]" size={1.9} shown={shown} delay={500}>
            {t('about.stack.title')}
          </Title>
          <Zone
            box="left-[10%] top-[27%] w-[42%] h-[34%]" size={1.9} shown={shown} delay={650}
            className="text-gray-300 grid grid-cols-[5em_1fr] gap-y-[0.15em] content-start"
          >
            {STACK.map(({ key, items }) => (
              <Fragment key={key}>
                <span className="text-[var(--color-red)] uppercase tracking-[0.2em]">{t(`about.stack.${key}`)}</span>
                <span>{items}</span>
              </Fragment>
            ))}
          </Zone>
        </HudPanel>

        {/* ABAJO-IZQUIERDA: Formación (F3-LEFT, el nodo es el cuadrito de la derecha) */}
        <HudPanel
          Frame={FrameEdu} ratio="1000 / 600" from="right"
          shown={shown} delay={300} flicker={[9, 4.2]}
          className="left-[3%] bottom-[6%] w-[min(38vw,660px)]"
        >
          <Title box="left-[6%] top-[9.5%] w-[44%] h-[11%]" size={2.1} shown={shown} delay={800}>
            {t('about.edu.title')}
          </Title>
          <Zone box="left-[4%] top-[34%] w-[39%] h-[11%]" size={1.9} shown={shown} delay={900} className="flex flex-col justify-center">
            <EduItem title={t('about.edu.i1.title')} sub={t('about.edu.i1.sub')} />
          </Zone>
          <Zone box="left-[4%] top-[54.5%] w-[39%] h-[15%]" size={1.9} shown={shown} delay={1000} className="flex flex-col justify-center">
            <EduItem title={t('about.edu.i2.title')} sub={t('about.edu.i2.sub')} />
          </Zone>
          <Zone box="left-[4%] top-[79%] w-[36%] h-[10%]" size={1.9} shown={shown} delay={1100} className="flex flex-col justify-center">
            <EduItem title={t('about.edu.i3.title')} sub={t('about.edu.i3.sub')} />
          </Zone>
        </HudPanel>

        {/* DERECHA GRANDE: Sobre mí (F1-TXT-LONG) */}
        <HudPanel
          Frame={FrameBio} ratio="1000 / 800" from="left"
          shown={shown} delay={150} flicker={[8.5, 1.8]}
          className="right-[3%] top-[10%] w-[min(30vw,520px)]"
        >
          <Title box="left-[37%] top-[8%] w-[55%] h-[7%]" size={3.3} shown={shown} delay={650}>
            {t('about.bio.title')}
          </Title>
          <Zone box="left-[37%] top-[21%] w-[55%] h-[64%]" size={2.8} shown={shown} delay={800} className="text-gray-300">
            <p>{t('about.bio.body')}</p>
            <p className="mt-[0.8em] text-gray-400">{t('about.bio.highlight')}</p>
          </Zone>
        </HudPanel>

        {/* ABAJO-DERECHA: Status + CTA (F1-TXT) */}
        <HudPanel
          Frame={FrameStatus} ratio="1000 / 500" from="left"
          shown={shown} delay={450} flicker={[6, 3.4]}
          className="right-[3%] bottom-[6%] w-[min(26vw,460px)]"
        >
          <Title box="left-[37%] top-[11%] w-[55%] h-[14%]" size={3.1} shown={shown} delay={950}>
            {t('about.status.title')}
          </Title>
          <Zone box="left-[37%] top-[33%] w-[56%] h-[51%]" size={2.9} shown={shown} delay={1100} className="text-gray-300 flex flex-col justify-between">
            <p>{t('about.status.body')}</p>
            <a
              href="#projects"
              className="pointer-events-auto self-start border border-[var(--color-red)]/60 px-[1.2em] py-[0.5em] uppercase tracking-[0.3em] text-[var(--color-red)] shadow-[0_0_8px_rgba(213,24,46,0.35)] transition hover:bg-[var(--color-red)] hover:text-[var(--color-black)]"
            >
              {t('about.status.cta')}
            </a>
          </Zone>
        </HudPanel>
      </div>
    </section>
  )
}

export default About