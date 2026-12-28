import { StrictMode, useEffect, useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import { GuidePage } from './GuidePage'
import { ec } from './guides'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/lora'
import '@fontsource-variable/noto-sans-telugu'
import './i18n'
import './style.css'

function Header() {
  const { t, i18n } = useTranslation()
  return (
    <header className="container">
      <a href="#home" className="brand">
        <img width="46" height="46" src="./fields.svg" alt="" />
        {t('brand')}
      </a>
      <div className="language" role="group" aria-label={t('language')}>
        {(['te', 'en'] as const).map((lang) => (
          <button key={lang} lang={lang} aria-pressed={i18n.language === lang}
            onClick={() => i18n.changeLanguage(lang)}>
            {lang === 'te' ? 'తెలుగు' : 'English'}
          </button>
        ))}
      </div>
    </header>
  )
}

function App() {
  const { t } = useTranslation()
  const [hash, setHash] = useState(window.location.hash)
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    function navigate() {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  return (
    <>
      <Header />
      <main className="container" ref={main} tabIndex={-1}>
        {hash === '#ec' || hash === '#ec/portal' ? (
          <GuidePage route="ec" guide={ec} onPortalStep={hash === '#ec/portal'} />
        ) : (
          <section className="hero">
            <h1>{t('title')}<br />{t('secondLine')}</h1>
            <p>{t('intro')}</p>
            <a href="#ec" className="primary">
              {t('start')} <ArrowRight size={21} aria-hidden="true" />
            </a>
          </section>
        )}
      </main>
      <footer className="container">
        <ShieldCheck size={20} aria-hidden="true" />{t('independent')}
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
