#!/usr/bin/env node
/* test_count_ws_citations.mjs: the advisory count counts served pages only, and links to attendee and session pages only.   node newsroom/build/tests/test_count_ws_citations.mjs */
import { count } from '../../tools/count-ws-citations.mjs'
let bad = 0
const t = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`FAIL ${what}: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } }
const A = 'see websummit.com/attendees/x', S = 'see www.websummit.com/sessions/y', O = 'see websummit.com/schedule', NI = String.fromCharCode(60) + 'meta name="robots" content="noindex">'
const pages = [{ file: 'c1', area: 'companies' }, { file: 'c2', area: 'companies' }, { file: 'c3', area: 'companies' }, { file: 'p1', area: 'people' }, { file: 'a1', area: 'articles' }, { file: 'h', area: '(home)' }]
const html = { c1: A + S, c2: O, c3: A, p1: A, a1: NI + A, h: 'home' }
const r = count(pages, f => html[f])
t('served pages', r.served, 5)
t('citing pages', r.citing, 3)
t('citations', r.links, 4)
t('a noindex page citing is not counted but is reported', r.hidden, 1)
t('by area', r.by, { companies: 2, people: 1 })
t('a link to another websummit page is not a citation', count([{ file: 'c2', area: 'companies' }], f => html[f]).citing, 0)
t('a source line that names the address counts, as a link does', count([{ file: 'x', area: 'a' }], () => 'websummit.com/attendees/lis26/abc, read 2026-11-01').citing, 1)
t('a mention of another websummit.com page does not', count([{ file: 'x', area: 'a' }], () => 'websummit.com/schedule').citing, 0)
if (bad) process.exit(1); console.log('ok test_count_ws_citations')
