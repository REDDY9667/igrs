import { useEffect, useState } from 'react'

export type Search = {
  documentNumber: string
  registrationYear: string
  sro: string
  fromDate: string
  toDate: string
}

export type Entry = {
  reference: string
  property: string
  registeredOn: string
  deed: string
  executants: string[]
  claimants: string[]
}

type Access = { mode: 'checking' | 'unavailable' | 'enabled' } | { mode: 'example', search: Search }
export type Result = { entries: Entry[] } | { error: 'invalid' | 'unavailable' | 'denied' | 'failed' }

const object = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const text = (value: unknown): value is string => typeof value === 'string' && !!value.trim()
const names = (value: unknown) => Array.isArray(value) && value.every(text)

function entry(value: unknown): value is Entry {
  return object(value) && text(value.reference) && text(value.property) && text(value.deed) &&
    text(value.registeredOn) && names(value.executants) && names(value.claimants)
}

const fields = ['documentNumber', 'registrationYear', 'sro', 'fromDate', 'toDate'] as const

function search(value: unknown): value is Search {
  return object(value) && fields.every(key => text(value[key]))
}

const options = { cache: 'no-store', redirect: 'error', mode: 'same-origin' } as const

export function useEcAccess(): Access {
  const [access, setAccess] = useState<Access>({ mode: 'checking' })
  useEffect(() => {
    if (location.protocol === 'file:') {
      setAccess({ mode: 'unavailable' })
      return
    }
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 4000)
    let active = true
    async function check() {
      let status: Access = { mode: 'unavailable' }
      try {
        const response = await fetch('/api/ec/status', { ...options, signal: controller.signal })
        const data: unknown = response.ok ? await response.json() : null
        if (object(data) && data.mode === 'enabled') status = { mode: 'enabled' }
        if (object(data) && data.mode === 'example' && search(data.search)) {
          status = { mode: 'example', search: data.search }
        }
      } catch {
        // A static deployment or unavailable server retains the manual IGRS guide.
      } finally {
        clearTimeout(timeout)
        if (active) setAccess(status)
      }
    }
    void check()
    return () => { active = false; clearTimeout(timeout); controller.abort() }
  }, [])
  return access
}

export async function lookup(query: Search, signal: AbortSignal): Promise<Result> {
  try {
    const response = await fetch('/api/ec/lookup', {
      ...options, method: 'POST', signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query),
    })
    if (response.status === 422) return { error: 'invalid' }
    if (response.status === 401 || response.status === 403) return { error: 'denied' }
    if (response.status === 503) return { error: 'unavailable' }
    const data: unknown = response.ok ? await response.json() : null
    if (object(data) && data.complete === true && Array.isArray(data.entries) &&
        data.entries.every(entry) &&
        data.outcome === (data.entries.length ? 'found' : 'no_matches')) {
      const echoed = data.search
      if (search(echoed) && fields.every(key => echoed[key] === query[key])) {
        return { entries: data.entries }
      }
    }
  } catch {
    // A network failure or malformed reply is never an empty statement.
  }
  return { error: 'failed' }
}
