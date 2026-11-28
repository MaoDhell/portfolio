import { useSceneReady } from '../scene/useSceneReady'
import { useTranslation } from 'react-i18next'
import FrameSocial from '../assets/frames/RS.svg?react'

const SOCIALS = [
  {
    name: 'GitHub',
    href: 'https://github.com/maodhell', 
    viewBox: '0 0 16 16',
    d: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/laura-escobar-ruiz/',
    viewBox: '0 0 24 24',
    d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
]

const Hero = () => {
  const { t } = useTranslation();
  const ready = useSceneReady();

  return (
      <section id="hero" className="relative w-full h-screen overflow-hidden">
        {ready && (
        <>
        <div className="absolute inset-0 flex items-center pointer-events-none">
          <div className="pl-16 md:pl-32 lg:pl-48">
            <h1 className="font-[Mochiy_Pop_One] text-6xl md:text-8xl text-gray drop-shadow-[0_0_15px_rgba(213,24,46,0.6)]">
              {t('hero.name')}
            </h1>
            {/* Rol con línea neón */}
            <div className="flex items-stretch gap-4 mt-4">
              <div className="relative w-[5px] shrink-0 self-stretch flex justify-center">
                {/* Punto */}
                <span
                  className="absolute top-0 left-0 w-[5px] h-[5px] rounded-full bg-[var(--color-red)] shadow-[0_0_6px_var(--color-red),0_0_14px_var(--color-red)] animate-[dot-pop_0.4s_ease-out_both]"
                />
                {/* Línea */}
                <div
                  className="w-px h-full origin-top bg-[var(--color-red)] shadow-[0_0_4px_var(--color-red),0_0_12px_var(--color-red),0_0_24px_rgba(213,24,46,0.8)] animate-[line-grow_0.9s_0.4s_cubic-bezier(0.22,1,0.36,1)_both,flicker_5s_2s_infinite]"
                />
              </div>

              <div className="font-[Genos] text-lg md:text-2xl text-[var(--color-red)] tracking-[0.4em] uppercase leading-relaxed drop-shadow-[0_0_8px_rgba(213,24,46,0.7)]">
                <p>{t('hero.rol1')}</p>
                <p>{t('hero.rol2')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-4 right-0 md:bottom-8 md:-right-[8%] w-[min(80vw,400px)] md:w-[min(34vw,480px)] aspect-[1920/620] text-[var(--color-red)] animate-[frame-in_0.8s_0.3s_ease-out_both]">
          <FrameSocial className="absolute inset-0 w-full h-full overflow-visible drop-shadow-[0_0_6px_rgba(213,24,46,0.7)] animate-[flicker_7s_1.2s_infinite]" />

          {/* Íconos: tamaño fijo, centrados en el cuerpo del marco */}
          <div className="absolute left-[30%] top-[57%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 md:gap-6">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="pointer-events-auto grid place-items-center w-12 h-12 md:w-14 md:h-14 border border-[var(--color-red)]/60 rounded-md shadow-[0_0_8px_rgba(213,24,46,0.35)] transition hover:bg-[var(--color-red)] hover:text-[var(--color-black)] hover:shadow-[0_0_16px_rgba(213,24,46,0.8)] animate-[text-in_0.5s_0.8s_ease-out_both]"
              >
                <svg viewBox={s.viewBox} className="w-1/2 h-1/2" fill="currentColor" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
        </>
        )}
      </section>
  )
}

export default Hero