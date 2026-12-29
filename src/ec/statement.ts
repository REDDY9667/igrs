// PDF text runs are positioned separately, often in column order.
export type Run = { x: number, y: number, height: number, width: number, text: string }
type Line = { y: number, runs: Run[] }
export type Row = { reference: string, document: string, property: string, dates: string, deed: string, parties: string }
export type Sheet = { text: string, entries: Row[], skipped: boolean }

function linesOf(runs: Run[]) {
  const lines: Line[] = []
  for (const run of runs.sort((a, b) => a.y - b.y)) {
    const line = lines.at(-1)
    if (line && run.y - line.y <= run.height * 0.32) line.runs.push(run)
    else lines.push({ y: run.y, runs: [run] })
  }
  for (const line of lines) {
    // Browser-printed PDFs can split a word at a ligature, e.g. Certi / fi / cate.
    const words: Run[] = []
    for (const run of line.runs.sort((a, b) => a.x - b.x)) {
      const prev = words.at(-1)
      if (prev && Math.abs(run.x - (prev.x + prev.width)) < run.height * 0.12) {
        prev.text += run.text
        prev.width = run.x + run.width - prev.x
      } else words.push({ ...run })
    }
    line.runs = words
  }
  return lines
}

const join = (runs: Run[]) => runs.map(run => run.text).join(' ')

// Require all six headings in order. Never map an unknown layout by fixed page percentages.
function table(lines: Line[]) {
  const headings = [/^(?:sl\.?\s*(?:no\.?)?|s\.?\s*no\.?)$/i, /^desc(?:ription)?\b/i, /^reg(?:n|istration)?\.?\b/i,
    /^nature\b/i, /^names?\b/i, /^(?:vol|doc)\b/i]
  for (const [index, line] of lines.entries()) {
    const first = line.runs[0]!
    if (!headings[0]!.test(first.text)) continue
    const band = lines.slice(Math.max(0, index - 3), index + 4)
      .flatMap(item => item.runs).sort((a, b) => a.x - b.x)
    const columns: number[] = []
    for (const heading of headings) {
      const run = band.find(item => item.x > (columns.at(-1) ?? -1) && heading.test(item.text))
      if (!run) break
      columns.push(run.x)
    }
    if (columns.length === headings.length) return { columns, index, unit: first.height }
  }
}

function parseRow(lines: Line[], columns: number[], unit: number): Row | undefined {
  const cells = columns.map(() => [] as string[])
  let last = lines[0]!.y
  for (const line of lines) {
    // Stop at separated notes, another heading or a full-width footer.
    if (line.y - last > 2.6 * unit || /^(Sl\b|Note\b|Disclaimer\b)/i.test(line.runs[0]!.text)) break
    last = line.y
    const fields = columns.map(() => [] as Run[])
    for (const run of line.runs) {
      let column = 0
      while (column < columns.length - 1 && run.x >= columns[column + 1]! - unit * 0.9) column++
      fields[column]!.push(run)
    }
    for (const [i, field] of fields.entries()) if (field.length) cells[i]!.push(join(field))
  }
  const value = (i: number) => cells[i]!.join('\n')
  const refs = value(5).match(/\b\d{1,12}\s*\/\s*(?:19|20)\d{2}\b/g)
  if (refs?.length !== 1 || !/\b\d{1,2}[-/.]\d{1,2}[-/.]\d{4}\b/.test(value(2)) ||
      !value(1) || !value(3) || !value(4)) return
  return { reference: refs[0]!.replace(/\s/g, ''), document: value(5), property: value(1), dates: value(2),
    deed: value(3), parties: value(4) }
}

export function readSheet(runs: Run[]): Sheet {
  const lines = linesOf(runs)
  const text = lines.map(line => join(line.runs)).join('\n')
  const header = table(lines)
  if (!header) return { text, entries: [], skipped: true }
  const { columns, index, unit } = header
  const starts: number[] = []
  for (let i = index + 1; i < lines.length; i++) {
    const first = lines[i]!.runs[0]!
    if (first.x < columns[1]! - 0.9 * unit && /^\d{1,4}\.?$/.test(first.text)) starts.push(i)
  }
  const entries: Row[] = []
  for (const [n, start] of starts.entries()) {
    const entry = parseRow(lines.slice(start, starts[n + 1]), columns, unit)
    if (entry) entries.push(entry)
  }
  return { text, entries, skipped: !starts.length || entries.length !== starts.length }
}
