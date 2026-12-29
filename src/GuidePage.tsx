import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, ExternalLink, FileText, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Guide } from './guides'
import './guide.css'

type Props = { guide: Guide, route: string, onPortalStep: boolean }

export function GuidePage({ guide, route, onPortalStep }: Props) {
  const { t, i18n } = useTranslation()
  const copy = i18n.language === 'en' ? guide.en : guide.te
  const [checked, setChecked] = useState<number[]>([])
  function toggle(index: number) {
    setChecked((prev) => prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index])
  }

  return (
    <article className="guide">
      <a className="back" href={onPortalStep ? '#' + route : '#home'}>
        <ArrowLeft size={19} aria-hidden="true" />{t(onPortalStep ? 'back' : 'home')}
      </a>
      <h1>{copy.name}</h1>
      <p className="description">{copy.description}</p>
      <section className="step">
        <div className="progress">
          <span>{t(onPortalStep ? 'second' : 'first')}</span>
          <div className={onPortalStep ? 'filled' : ''} />
        </div>
        {onPortalStep ? (
          <>
            <h2>{t('onPortal')}</h2>
            <ol className="instructions">
              {copy.steps.map(([title, detail]) => (
                <li key={title}><strong>{title}</strong><p>{detail}</p></li>
              ))}
            </ol>
            <p className="notice">{copy.caution}</p>
            <a className="primary" href={guide.url} target="_blank" rel="noopener noreferrer">
              {copy.open}<ExternalLink size={20} aria-hidden="true" />
            </a>
            <p className="domain">{guide.portal} · {t('newTab')}</p>
          </>
        ) : (
          <>
            <h2>{copy.prepare}</h2>
            <p className="hint">{t('hint')}</p>
            <div className="checklist">
              {copy.items.map(([title, detail], index) => (
                <label key={index}>
                  <input type="checkbox" checked={checked.includes(index)} onChange={() => toggle(index)} />
                  <span><strong>{title}</strong>{detail}</span>
                </label>
              ))}
            </div>
            <details>
              <summary>{copy.question}<ChevronDown size={20} aria-hidden="true" /></summary>
              <p>{copy.answer}</p>
            </details>
            <a className="primary" href={'#' + route + '/portal'}>
              {t('next')} <ArrowRight size={20} aria-hidden="true" />
            </a>
          </>
        )}
      </section>
      {route === 'ec' && <div className="guide-import">
        <span>{t('saved')}</span>
        <a href="#ec/import" className="read-link"><FileText size={19} aria-hidden="true" />{t('readPdf')}</a>
      </div>}
      <p className="helpline">
        {t('call')} <a href={'tel:' + guide.phone.replaceAll(' ', '')}>
          <Phone size={17} aria-hidden="true" />{guide.phone}
        </a>
      </p>
    </article>
  )
}
