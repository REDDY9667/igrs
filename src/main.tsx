import { StrictMode, useEffect, useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import { EcImport } from './ec/EcImport'
import { EcLookup } from './ec/EcLookup'
import { Help } from './Help'
import { GuidePage } from './GuidePage'
import { ec, land, copy } from './guides'
import { ArrowRight, ShieldCheck, FileSearch, MapPinned, Files, FileText } from 'lucide-react'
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
      <Help />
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

const ecLink = import.meta.env.VITE_EC_LOOKUP === '1' ? '#ec/lookup' : '#ec'
const services = [
  { route: 'ec', guide: ec, Icon: FileSearch },
  { route: 'land', guide: land, Icon: MapPinned },
  { route: 'copy', guide: copy, Icon: Files },
]

function Home() {
  const { t, i18n } = useTranslation()
  return (
    <>
      <section className="hero">
        <h1>{t('title')}<br />{t('secondLine')}</h1>
        <p>{t('intro')}</p>
        <div className="hero-actions">
          <a href={ecLink} className="primary">
            {t('start')} <ArrowRight size={21} aria-hidden="true" />
          </a>
          <a className="read-link" href="#ec/import"><FileText size={19} aria-hidden="true" />{t('readPdf')}</a>
        </div>
      </section>
      <section className="services" aria-labelledby="service-title">
        <h2 id="service-title">{t('services')}</h2>
        <div className="options">
          {services.map(({ route, guide, Icon }) => {
            const text = i18n.language === 'en' ? guide.en : guide.te
            return (
              <a className={'service ' + route} key={route} href={route === 'ec' ? ecLink : '#' + route}>
                <span className="symbol"><Icon aria-hidden="true" size={28} strokeWidth={1.8} /></span>
                <div>
                  <h3>{text.name}</h3>
                  <p>{text.description}</p>
                </div>
                <ArrowRight className="arrow" aria-hidden="true" size={22} />
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}

function App() {
  const { t } = useTranslation()
  const [hash, setHash] = useState(window.location.hash)
  const service = services.find(({ route }) => hash === '#' + route || hash === '#' + route + '/portal')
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
        {hash === '#ec/import' ? <EcImport /> : hash === '#ec/lookup' ? <EcLookup /> : service ? (
          <GuidePage key={service.route} route={service.route} guide={service.guide}
            onPortalStep={hash.endsWith('/portal')} />
        ) : <Home />}
      </main>
      <footer className="container">
        <ShieldCheck size={20} aria-hidden="true" />{t('independent')}
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
