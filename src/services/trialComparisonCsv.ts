import type { RunRecord, TrialPhase } from '../types/aicraft'

type TrialRun = Pick<RunRecord, 'jobId' | 'phase' | 'round' | 'createdAt' | 'response'>
type CsvValue = number | string | null | undefined

const trialOrder: Record<TrialPhase, number> = { T1: 1, T2: 2, T3: 3, OQ: 4, PQ: 5 }
const setupParameter = /^(?:MEL|VPTL|IV\d+|IP\d+|IL\d+|PP\d+|PT\d+|BT[1-4]|NT|mold_temp(?:_front|_back)?|CT)$/

export function isSetupTrial(run: Pick<RunRecord, 'phase'>): boolean {
  return trialOrder[run.phase] <= trialOrder.T3
}

function csvCell(value: CsvValue): string {
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : ''
  if (value == null || value === '') return ''

  // Spreadsheet readers can ignore leading whitespace or control characters.
  const text = /^[\t\r\n]|^[\s\p{Cc}\p{Cf}]*[=+\-@＝＋－＠]/u.test(value) ? "'" + value : value
  return '"' + text.replace(/"/g, '""') + '"'
}

export function buildTrialComparisonCsv(runs: readonly TrialRun[]): string {
  const columns = new Set<string>()
  const rows = runs.filter(isSetupTrial)
    .sort((a, b) => trialOrder[a.phase] - trialOrder[b.phase] || a.round - b.round || a.createdAt - b.createdAt)
    .map((run) => {
      const parameters = new Map<string, CsvValue>()
      for (const { key, unit, value } of run.response.parameters) {
        if (!setupParameter.test(key)) continue
        const column = unit ? key + ' [' + unit + ']' : key
        columns.add(column)
        parameters.set(column, value)
      }
      return { run, parameters }
    })

  const parameterColumns = [...columns].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  const table = [
    ['Job ID', 'Phase', 'Round', 'Created at (UTC)', ...parameterColumns],
    ...rows.map(({ run, parameters }) => [
      run.jobId, run.phase, run.round, new Date(run.createdAt).toISOString(),
      ...parameterColumns.map((column) => parameters.get(column)),
    ]),
  ]

  return '\uFEFF' + table.map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}
