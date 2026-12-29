import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { readSheet, type Run, type Sheet } from './statement'

GlobalWorkerOptions.workerSrc = worker

export type Issue = 'invalid' | 'locked' | 'scan' | 'limit' | 'unrelated'
export type Report = { pages: Sheet[], sample: boolean }

export async function readPdf(file: Blob, signal: AbortSignal): Promise<Report | Issue> {
  if (file.size > 10 * 1024 * 1024) return 'limit'
  const data = await file.arrayBuffer()
  if (new TextDecoder().decode(data.slice(0, 5)) !== '%PDF-') return 'invalid'
  signal.throwIfAborted()
  const task = getDocument({ data, disableFontFace: true, useWorkerFetch: false, useWasm: false,
    stopAtErrors: true, verbosity: 0 })
  const stop = () => { void task.destroy().catch(() => {}) }
  signal.addEventListener('abort', stop, { once: true })
  try {
    const pdf = await task.promise
    if (pdf.numPages > 50) return 'limit'
    const pages: Sheet[] = []
    let characters = 0
    for (let n = 1; n <= pdf.numPages; n++) {
      signal.throwIfAborted()
      const page = await pdf.getPage(n)
      const viewport = page.getViewport({ scale: 1 })
      const content = await page.getTextContent()
      const runs: Run[] = []
      for (const item of content.items) {
        if (!('str' in item)) continue
        const text = item.str.trim()
        if (!text) continue
        characters += text.length
        if (characters > 500_000 || runs.length >= 20_000) return 'limit'
        const [x, y] = viewport.convertToViewportPoint(item.transform[4], item.transform[5])
        runs.push({ x: x!, y: y!, height: Math.max(item.height, 1), width: item.width, text })
      }
      pages.push(readSheet(runs))
      page.cleanup()
    }
    if (!pages.some(page => page.text)) return 'scan'
    const title = pages[0]!.text.replace(/\s+/g, ' ')
    if (!/statement of encumbrances?|encumbrance (certificate|statement|details|on property)|certificate of encumbrance/i.test(title)) {
      return 'unrelated'
    }
    return { pages, sample: /practice only\s*\/\s*fictional details/i.test(title) }
  } catch (error) {
    return error instanceof Error && error.name === 'PasswordException' ? 'locked' : 'invalid'
  } finally {
    signal.removeEventListener('abort', stop)
    if (!signal.aborted) await task.destroy().catch(() => {})
  }
}
