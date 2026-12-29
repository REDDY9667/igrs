import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Search as Magnifier } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { lookup, useEcAccess, type Result, type Search } from './client'
import { en, te } from './words'
import './lookup.css'

type Fields = { name: keyof Search, pattern?: string, maxLength?: number, type?: 'date' }[]
const fields: Fields = [
  { name: 'documentNumber', pattern: '[0-9]+', maxLength: 24 },
  { name: 'registrationYear', pattern: '[1-9][0-9]{3}', maxLength: 4 },
  { name: 'sro', maxLength: 120 },
  { name: 'fromDate', type: 'date' },
  { name: 'toDate', type: 'date' },
]

export function EcLookup() {
  const access = useEcAccess()
  const { t, i18n } = useTranslation()
  const words = i18n.language === 'en' ? en : te
  const example = access.mode === 'example' ? access.search : null
  const [result, setResult] = useState<Result | null>(null)
  const [query, setQuery] = useState<Search | null>(null)
  const [busy, setBusy] = useState(false)
  const pending = useRef<AbortController | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const hasEntries = result !== null && 'entries' in result

  useEffect(() => () => pending.current?.abort(), [])
  useEffect(() => {
    if (hasEntries) heading.current?.focus()
  }, [hasEntries])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current || (access.mode !== 'enabled' && !example)) return
    const data = new FormData(event.currentTarget)
    const value = (name: keyof Search) => String(data.get(name) ?? '').trim()
    const input: Search = {
      documentNumber: value('documentNumber'), registrationYear: value('registrationYear'),
      sro: value('sro'), fromDate: value('fromDate'), toDate: value('toDate'),
    }
    if (!input.sro || input.fromDate > input.toDate) {
      setResult({ error: 'invalid' })
      return
    }
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setResult(null)
    const timeout = window.setTimeout(() => controller.abort(), 12000)
    const reply = await lookup(input, controller.signal)
    clearTimeout(timeout)
    pending.current = null
    setBusy(false)
    if ('entries' in reply) setQuery(input)
    setResult(reply)
  }

  function deedLabel(deed: string) {
    if (words === te && deed === 'Sale') return 'అమ్మకం (Sale)'
    if (words === te && deed === 'Mortgage') return 'తనఖా (Mortgage)'
    return deed
  }

  const format = (date: string) => date.split('-').reverse().join('/')

  return (
    <article className="guide lookup">
      <a className="back" href="#home"><ArrowLeft size={18} aria-hidden="true" />{t('home')}</a>
      <h1 ref={heading} tabIndex={-1}>{hasEntries ? words.results : words.title}</h1>
      {example && <p className="notice">{words.example}</p>}
      {access.mode === 'checking' || access.mode === 'unavailable' ? (
        <p role="status">{words[access.mode]}</p>
      ) : hasEntries && query ? (
        <>
          <p className="description">
            {query.sro} · {query.documentNumber}/{query.registrationYear}<br />
            {format(query.fromDate)} – {format(query.toDate)}
          </p>
          {!result.entries.length && <p className="notice" role="status">{words.empty}</p>}
          {result.entries.map((entry, index) => (
            <section className="step transaction" key={index}>
              <h2>{deedLabel(entry.deed)} <time dateTime={entry.registeredOn}>{format(entry.registeredOn)}</time></h2>
              <dl>
                <dt>{words.reference}</dt><dd>{entry.reference}</dd>
                <dt>{words.property}</dt><dd>{entry.property}</dd>
                {entry.executants.length > 0 && <><dt>{words.executants}</dt><dd>{entry.executants.join(', ')}</dd></>}
                {entry.claimants.length > 0 && <><dt>{words.claimants}</dt><dd>{entry.claimants.join(', ')}</dd></>}
              </dl>
            </section>
          ))}
          <p className="hint">{words.note}</p>
          <button className="primary" onClick={() => {
            setQuery(null)
            setResult(null)
            heading.current?.focus()
          }}>{example ? words.reset : words.clear}</button>
        </>
      ) : (
        <form className="step" onSubmit={submit} autoComplete="off" method="post">
          {!example && <p>{words.instructions}</p>}
          <div className="fields">
            {fields.map(({ name, pattern, maxLength, type }) => (
              <label key={name}>
                {words[name]}
                <input name={name} required readOnly={!!example || busy} defaultValue={example?.[name]}
                  type={type ?? 'text'} inputMode={pattern ? 'numeric' : undefined}
                  pattern={pattern} maxLength={maxLength} />
              </label>
            ))}
          </div>
          {result && 'error' in result && <p role="alert" className="notice">{words[result.error]}</p>}
          <button className="primary" disabled={busy} type="submit">
            <Magnifier size={19} aria-hidden="true" />{busy ? words.waiting : example ? words.demo : words.submit}
          </button>
        </form>
      )}
      <div className="guide-import"><a className="read-link" href="#ec/import">{t('readPdf')}</a></div>
      <a className="back manual" href="#ec">{words.guide}<ArrowRight size={18} aria-hidden="true" /></a>
    </article>
  )
}
