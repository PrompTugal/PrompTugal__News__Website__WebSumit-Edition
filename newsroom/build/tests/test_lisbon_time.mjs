#!/usr/bin/env node
/* test_lisbon_time.mjs: the Ask's core tools read Lisbon's wall clock (UTC in winter, UTC+1 in summer), not UTC, across both clock changes of 2026
 * (Sunday 29 March at 01:00 UTC, Sunday 25 October at 01:00 UTC) and at midnight in both seasons. cl-6.maestro's item of 2 Dec 2026.
 *   node newsroom/build/tests/test_lisbon_time.mjs */
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
const require = createRequire(import.meta.url)
const T = require(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../assets/core/tools.js'))
const { hm, ymd, addDays, offset } = T.lisbon
let bad = 0
const t = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`FAIL ${what}: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } }
const at = s => new Date(s)
// the spring clock change: 01:00 UTC on 29 March, Lisbon jumps from 01:00 to 02:00
t('29 Mar 00:59Z', [hm(at('2026-03-29T00:59:00Z')), ymd(at('2026-03-29T00:59:00Z')), offset(at('2026-03-29T00:59:00Z'))], ['00:59', '2026-03-29', 0])
t('29 Mar 01:00Z', [hm(at('2026-03-29T01:00:00Z')), offset(at('2026-03-29T01:00:00Z'))], ['02:00', 60])
// the autumn clock change: 01:00 UTC on 25 October, Lisbon goes back from 02:00 to 01:00
t('25 Oct 00:59Z', [hm(at('2026-10-25T00:59:00Z')), offset(at('2026-10-25T00:59:00Z'))], ['01:59', 60])
t('25 Oct 01:00Z', [hm(at('2026-10-25T01:00:00Z')), offset(at('2026-10-25T01:00:00Z'))], ['01:00', 0])
// midnight: summer's 23:30 UTC is already tomorrow in Lisbon; winter's is not
t('summer midnight', [hm(at('2026-07-01T23:30:00Z')), ymd(at('2026-07-01T23:30:00Z'))], ['00:30', '2026-07-02'])
t('winter midnight', [hm(at('2026-12-02T23:30:00Z')), ymd(at('2026-12-02T23:30:00Z'))], ['23:30', '2026-12-02'])
t('the November summit moment', [hm(at('2026-11-10T11:52:00Z')), ymd(at('2026-11-10T11:52:00Z'))], ['11:52', '2026-11-10'])
// dates by the calendar: the two clock changes (23-hour and 25-hour days) cannot move them
t('addDays over the spring change', [addDays('2026-03-28', 1), addDays('2026-03-29', 1), addDays('2026-03-30', -1)], ['2026-03-29', '2026-03-30', '2026-03-29'])
t('addDays over the autumn change', [addDays('2026-10-24', 1), addDays('2026-10-25', 1), addDays('2026-10-26', -1)], ['2026-10-25', '2026-10-26', '2026-10-25'])
// the tools themselves, with no events in the index: the date they resolve and the clock they report
const run = async (name, now, args) => {
    const tools = T.makeCoreTools({ fetchJSON: async () => ({ docs: [] }), now: () => new Date(now), base: '' })
    return tools[name].run(args || {})
}
const n1 = await run('now', '2026-07-01T23:30:00Z'); t('now in summer after 23:00Z', [n1.lisbon_time, n1.date, n1.timezone], ['00:30', '2026-07-02', 'Lisbon time: UTC+1 now'])
const n2 = await run('now', '2026-12-02T16:50:00Z'); t('now in winter', [n2.lisbon_time, n2.date, n2.timezone], ['16:50', '2026-12-02', 'Lisbon time: UTC now'])
t('agenda today, summer midnight', (await run('agenda', '2026-10-24T23:30:00Z', { date: 'today' })).date, '2026-10-25')
t('agenda tomorrow over the autumn change', (await run('agenda', '2026-10-24T23:30:00Z', { date: 'tomorrow' })).date, '2026-10-26')
t('agenda tomorrow over the spring change', (await run('agenda', '2026-03-28T23:30:00Z', { date: 'tomorrow' })).date, '2026-03-29')
t('agenda yesterday after the spring change', (await run('agenda', '2026-03-29T12:00:00Z', { date: 'yesterday' })).date, '2026-03-28')
t('agenda monday from Sunday 29 March', (await run('agenda', '2026-03-29T12:00:00Z', { date: 'monday' })).date, '2026-03-30')
if (bad) { console.error(`test_lisbon_time: ${bad} failed`); process.exit(1) }
console.log('test_lisbon_time: ok')
