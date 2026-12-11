import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useInView } from '../hooks/useInView'
import { Link } from 'react-router-dom'
import Divider from '../components/Divider'
import FrameContact from '../assets/frames/F6-CONTACT.svg?react'
import art from '../assets/contact-laura.png'

const C8 = 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))'
const C8_IN = 'polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))'
const inputCls =
  'block w-full resize-none bg-transparent px-[1em] py-[0.7em] font-[Genos] text-[1.1em] text-gray-200 placeholder:text-gray-500 outline-none'

const Zone = ({ box, size, shown, delay = 0, className = '', children }) => (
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

const Field = ({ children }) => (
  <div style={{ clipPath: C8 }} className="bg-[var(--color-red)]/60 p-px transition focus-within:bg-[var(--color-red)]">
    <div style={{ clipPath: C8_IN }} className="bg-[var(--color-black)]">{children}</div>
  </div>
)

const ContactForm = ({ showTitle = true }) => {
  const { t } = useTranslation()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const mountedAt = useRef(Date.now())

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
        if (form.elements._gotcha.value || Date.now() - mountedAt.current < 2000) {
    return setStatus('sent')}
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
    if (!endpoint) return setStatus('error')
    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!res.ok) throw new Error('send failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col justify-center gap-[0.9em]">
      {showTitle && (
        <h3 className="mb-[0.3em] text-center font-[Genos] text-[1.5em] font-bold uppercase tracking-[0.3em] text-gray-300">
          {t('contact.formTitle')}
        </h3>
      )}

      {/* trampa para bots */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

      <Field>
        <input name="name" required placeholder={t('contact.name')} className={inputCls} />
      </Field>
      <Field>
        <input name="email" type="email" required placeholder={t('contact.email')} className={inputCls} />
      </Field>
      <Field>
        <textarea name="message" required placeholder={t('contact.message')} className={`${inputCls} h-[7em]`} />
      </Field>

       <label className="flex items-start gap-[0.6em] font-[Genos] text-[0.9em] text-gray-300">
        <input type="checkbox" name="consent" required className="mt-[0.25em] accent-[var(--color-red)]" />
        <span>
          {t('contact.consent')}{' '}
          <Link to="/privacidad" className="text-[var(--color-red)] underline">
            {t('contact.consentLink')}
          </Link>
        </span>
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        style={{ clipPath: C8 }}
        className="bg-[var(--color-red)] px-[1em] py-[0.8em] font-[Genos] text-[1.1em] font-bold uppercase tracking-[0.3em] text-[var(--color-black)] transition hover:brightness-125 disabled:opacity-60"
      >
        {status === 'sending' ? t('contact.sending') : t('contact.send')}
      </button>

      <p role="status" className="min-h-[1.3em] text-center font-[Genos] text-[0.95em] text-gray-300">
        {status === 'sent' && t('contact.sent')}
        {status === 'error' && t('contact.error')}
      </p>
    </form>
  )
}

const Contact = () => {
  const { t } = useTranslation()
  const [ref, inView] = useInView(0.15)
  const [seen, setSeen] = useState(false)
  useEffect(() => { if (inView) setSeen(true) }, [inView])

  return (
    <section id="contact" ref={ref} className="relative bg-[var(--color-black)] px-4 pb-24 pt-4 md:px-8">
      <Divider seen={seen} />

      {/* Escritorio: frame completo */}
      <div
        className="@container relative mx-auto hidden w-full max-w-[1280px] lg:block"
        style={{ aspectRatio: '1977.4 / 1054.96' }}
      >
        <FrameContact
          className="absolute inset-0 h-full w-full overflow-visible text-[var(--color-red)] drop-shadow-[0_0_6px_rgba(213,24,46,0.7)]"
          style={{
            animation: seen ? 'frame-boot-ltr 1.4s steps(30,end) 0.3s both, flicker 9s 3s infinite' : 'none',
          }}
        />

        {/* Título*/}
        <Zone box="left-[16%] top-[4.2%] w-[19%] h-[8%]" size={[22, 3.1]} shown={seen} delay={1000}
              className="flex items-center whitespace-nowrap font-[Mochiy_Pop_One] text-[var(--color-gray)] drop-shadow-[0_0_10px_rgba(213,24,46,0.6)]">
          {t('contact.title')}
        </Zone>

        {/* Texto sobre el nodo */}
        <Zone box="left-[28%] top-[22%] w-[17%] h-[17%]" size={[11, 1.2]} shown={seen} delay={1300}
              className="text-right text-gray-300">
          {t('contact.blurb')}
        </Zone>

        {/* Ilustración */}
        <img
          src={art}
          alt=""
          draggable={false}
          className="absolute bottom-[7.5%] left-[6.5%] h-auto w-[24%] select-none"
          style={{ animation: seen ? 'text-in 0.8s 1.1s ease-out both' : 'none' }}
        />

        {/* Formulario dentro del panel */}
        <Zone box="left-[52.5%] top-[14%] w-[37%] h-[71%]" size={[12, 1.1]} shown={seen} delay={1500}>
          <ContactForm />
        </Zone>
      </div>

      {/* Tablet y móvil: versión simple sin frame */}
      <div className="mx-auto max-w-xl border border-[var(--color-red)]/50 p-6 lg:hidden">
        <h2 className="mb-2 font-[Mochiy_Pop_One] text-3xl text-[var(--color-gray)]">{t('contact.title')}</h2>
        <p className="mb-6 font-[Genos] text-lg text-gray-300">{t('contact.blurb')}</p>
        <ContactForm showTitle={false} />
      </div>
    </section>
  )
}

export default Contact