import test from 'node:test'
import assert from 'node:assert/strict'
import { SHOWCASE_CASES } from '../src/data/presets.ts'
import { buildTrialComparisonCsv } from '../src/services/trialComparisonCsv.ts'

const createdAt = Date.parse('2026-01-01T10:00:00Z')
const { jobId, firstShot, optimize } = SHOWCASE_CASES[0]

test('exports stored setup values across phases, preserving additional rounds', () => {
  const csv = buildTrialComparisonCsv([
    { jobId, createdAt, phase: 'T3', round: 4, response: optimize },
    { jobId, createdAt, phase: 'OQ', round: 5, response: optimize },
    { jobId, createdAt, phase: 'T2', round: 3, response: optimize },
    { jobId, createdAt, phase: 'T1', round: 1, response: firstShot },
    { jobId, createdAt, phase: 'T2', round: 2, response: optimize },
  ])
  const [header, ...rows] = csv.trimEnd().split('\r\n').map((line) => line.split(','))
  assert.ok(csv.startsWith('\uFEFF'))
  assert.ok(csv.endsWith('\r\n'))
  assert.deepEqual(rows.map((row) => row.slice(1, 3)), [
    ['"T1"', '1'], ['"T2"', '2'], ['"T2"', '3'], ['"T3"', '4'],
  ])
  const sampledKeys = ['MEL', 'VPTL', 'IV0', 'IV1', 'IP0', 'IP1', 'IL0', 'IL1', 'PP0', 'PT0',
    'BT1', 'BT2', 'BT3', 'BT4', 'NT', 'mold_temp', 'CT']
  for (const key of sampledKeys) {
    const parameter = firstShot.parameters.find((candidate) => candidate.key === key)
    assert.ok(parameter, key)
    const column = header.indexOf('"' + key + ' [' + parameter.unit + ']"')
    assert.notEqual(column, -1, key)
    assert.equal(rows[0][column], String(parameter.value), key)
  }
  assert.ok(!header.some((column) => column.includes('CLAMP_TON')))
})

test('keeps mixed units separate and exports missing or invalid values as empty cells', () => {
  const csv = buildTrialComparisonCsv([
    { jobId, createdAt, phase: 'T1', round: 1, response: { parameters: [
      { key: 'IP0', unit: 'MPa', value: -1.25 },
      { key: 'IV2', unit: 'mm/s', value: 0 },
      { key: 'CT', unit: 's', value: null },
    ] } },
    { jobId, createdAt, phase: 'T3', round: 2, response: { parameters: [
      { key: 'IP0', unit: 'bar', value: 750.125 },
      { key: 'IV10', unit: 'mm/s', value: NaN },
    ] } },
  ])
  const [header, first, third] = csv.trimEnd().split('\r\n')
  assert.match(header, /"CT \[s\]","IP0 \[bar\]","IP0 \[MPa\]","IV2 \[mm\/s\]","IV10 \[mm\/s\]"$/)
  assert.ok(first.endsWith(',,,-1.25,0,'))
  assert.ok(third.endsWith(',,750.125,,,'))
})

test('quotes embedded delimiters and line breaks and protects formula-like text', () => {
  const csv = buildTrialComparisonCsv([{
    jobId: 'Prüfung, "Nord"\r\nWerk 2', createdAt, phase: 'T1', round: 1,
    response: { parameters: [
      { key: 'IV0', unit: 'mm/s', value: '=1+2' },
      { key: 'IV1', unit: 'mm/s', value: ' \t\uFEFF+12' },
      { key: 'IV2', unit: 'mm/s', value: '-1+2' },
      { key: 'IV3', unit: 'mm/s', value: '@SUM(1,2)' },
      { key: 'IV4', unit: 'mm/s', value: '\rrow' },
      { key: 'IV5', unit: 'mm/s', value: '＝1+2' },
    ] },
  }])
  assert.ok(csv.includes('"Prüfung, ""Nord""\r\nWerk 2"'))
  assert.ok(csv.includes('"\'=1+2","\' \t\uFEFF+12","\'-1+2","\'@SUM(1,2)","\'\rrow","\'＝1+2"'))
  assert.ok(buildTrialComparisonCsv([{
    jobId: '=1+2', createdAt, phase: 'T3', round: 1, response: optimize,
  }]).includes('\r\n"\'=1+2","T3"'))
})
