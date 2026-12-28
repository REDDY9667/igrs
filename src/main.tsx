import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/lora'
import '@fontsource-variable/noto-sans-telugu'
import './i18n'
import './style.css'

function Header() {
  const { t, i18n } = useTranslation()
  return (
    <header className="container">
      <a href="./" className="brand">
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
  return (
    <>
      <Header />
      <main className="container">
        <section className="hero">
          <h1>{t('title')}<br />{t('secondLine')}</h1>
          <p>{t('intro')}</p>
          <a href="https://registration.telangana.gov.in/EncumbranceSearch.htm"
            className="primary" target="_blank" rel="noopener noreferrer">
            {t('start')} <ArrowUpRight size={21} aria-hidden="true" />
            <span className="sr-only">{t('newTab')}</span>
          </a>
        </section>
      </main>
      <footer className="container">
        <ShieldCheck size={20} aria-hidden="true" />{t('independent')}
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
