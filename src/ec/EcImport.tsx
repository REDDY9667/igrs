import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ChevronDown, ExternalLink, FileText, FolderOpen, LockKeyhole, X } from 'lucide-react'
import { ec } from '../guides'
import type { Issue, Report } from './readPdf'
import { english, telugu } from './importWords'
import './import.css'

type Words = typeof english
type Result = Report | Issue | 'timeout' | null
const fields = ['property', 'dates', 'deed', 'parties', 'document'] as const

function Review({ report, words }: { report: Report, words: Words }) {
  const count = report.pages.reduce((sum, page) => sum + page.entries.length, 0)
  return <>
    {report.sample && <p className="sample-label">{words.sample}</p>}
    <p className="description">{words.compare}</p>
    <div className="totals">
      <span>{words.pages} <strong>{report.pages.length}</strong></span>
      {count > 0 && <span>{words.summary} <strong>{count}</strong></span>}
    </div>
    {report.pages.map(({ text, entries, skipped }, index) => (
      <section className="sheet" key={index}>
        <h2>{words.page} {index + 1}</h2>
        {skipped && <p className="notice">{!text ? words.scan : entries.length ? words.skipped : words.fallback}</p>}
        {entries.map((entry, i) => (
          <section className="record" key={i}>
            <h3><FileText size={20} aria-hidden="true" />{entry.reference}</h3>
            <dl>
              {fields.map(field => <div key={field}>
                <dt>{words[field]}</dt><dd>{entry[field]}</dd>
              </div>)}
            </dl>
          </section>
        ))}
        {text && <details open={skipped}>
          <summary>{words.source}<ChevronDown size={19} aria-hidden="true" /></summary>
          <p>{text}</p>
        </details>}
      </section>
    ))}
  </>
}

export function EcImport() {
  const { t, i18n } = useTranslation()
  const words = i18n.language === 'en' ? english : telugu
  const [result, setResult] = useState<Result>(null)
  const [reading, setReading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const task = useRef<AbortController | null>(null)
  const picker = useRef<HTMLInputElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const report = result && typeof result === 'object' ? result : null

  function reset() {
    task.current?.abort()
    task.current = null
    setResult(null)
    setReading(false)
  }

  function clear() {
    reset()
    heading.current?.focus()
  }

  useEffect(() => {
    // A fast Back action can coalesce route updates before React unmounts this view.
    window.addEventListener('pagehide', reset)
    window.addEventListener('hashchange', reset)
    return () => {
      task.current?.abort()
      window.removeEventListener('pagehide', reset)
      window.removeEventListener('hashchange', reset)
    }
  }, [])

  async function read(file: File | 'example') {
    if (task.current) return
    const controller = new AbortController()
    task.current = controller
    const { signal } = controller
    setReading(true)
    setResult(null)
    const timer = window.setTimeout(() => {
      clear()
      setResult('timeout')
    }, 30000)
    signal.addEventListener('abort', () => clearTimeout(timer), { once: true })
    try {
      const { readPdf } = await import('./readPdf')
      const pdf = file === 'example'
        ? await (await fetch('./ec-example.pdf', { signal, mode: 'same-origin' })).blob()
        : file
      signal.throwIfAborted()
      const response = await readPdf(pdf, signal)
      if (!signal.aborted) setResult(response)
    } catch {
      if (!signal.aborted) setResult('invalid')
    } finally {
      clearTimeout(timer)
      if (!signal.aborted) {
        task.current = null
        setReading(false)
        heading.current?.focus()
      }
    }
  }

  return <article className="guide reader">
    <div className="reader-bar">
      <a className="back" href="#home"><ArrowLeft size={18} aria-hidden="true" />{t('home')}</a>
      {report && <button className="back" onClick={clear}><X size={18} aria-hidden="true" />{words.clear}</button>}
    </div>
    <h1 ref={heading} tabIndex={-1}>{report ? words.review : words.title}</h1>
    {report ? <>
      <Review report={report} words={words} />
      <button className="primary" onClick={clear}><X size={19} aria-hidden="true" />{words.clear}</button>
    </> : <>
      <p className="description">{words.intro}</p>
      <section className={'drop-zone' + (dragging ? ' dragging' : '')}
        onDragOver={event => { event.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={event => {
          event.preventDefault()
          setDragging(false)
          const file = event.dataTransfer.files[0]
          if (file) void read(file)
        }}>
        <div className="paper-icon" aria-hidden="true"><FileText size={44} strokeWidth={1.6} /></div>
        {reading ? <>
          <p role="status">{words.busy}</p>
          <button className="back" onClick={clear}>{words.cancel}</button>
        </> : <>
          <h2><span>{words.drop}</span><span>{words.phone}</span></h2>
          <p className="hint">{words.format}</p>
          <input hidden ref={picker} type="file" accept=".pdf,application/pdf" aria-label={words.choose}
            onChange={event => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ''
              if (file) void read(file)
            }} />
          <div className="reader-actions">
            <button className="primary" onClick={() => picker.current?.click()}>
              <FolderOpen size={21} aria-hidden="true" />{words.choose}
            </button>
            <button className="back" onClick={() => void read('example')}>{words.example}</button>
          </div>
        </>}
      </section>
      {typeof result === 'string' && <p role="alert" className="notice">{words[result]}</p>}
      <p className="privacy"><LockKeyhole size={17} aria-hidden="true" />{words.privacy}</p>
      <div className="reader-links">
        <span>{words.need}</span>
        <a className="back" href={ec.url} target="_blank" rel="noopener noreferrer">
          {words.portal} <ExternalLink size={17} aria-hidden="true" /></a>
        <a className="back" href="#ec">{words.guide}</a>
      </div>
    </>}
  </article>
}
