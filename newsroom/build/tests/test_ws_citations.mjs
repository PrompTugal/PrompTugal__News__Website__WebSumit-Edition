#!/usr/bin/env node
/* test_ws_citations.mjs: the ratchet fails a new or raised citation and the lowering tool never raises a baseline.   node newsroom/build/tests/test_ws_citations.mjs */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { problems, raised } from '../features/ws-citations.mjs'
import { lowered } from '../../tools/ws-baseline.mjs'
import { servedCitations, excludedNames } from '../lib/ws-served.mjs'
let bad = 0
const t = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`FAIL ${what}: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } }
const base = { '/a.html': 2, '/b.json': 1 }
t('the same list passes', problems(new Map([['/a.html', 2], ['/b.json', 1]]), base), [])
t('fewer passes', problems(new Map([['/a.html', 1]]), base), [])
t('a new file fails', problems(new Map([['/c.md', 1]]), base).length, 1)
t('a raised count fails', problems(new Map([['/a.html', 3]]), base).length, 1)
t('lowering drops a file at zero and lowers another', lowered(new Map([['/a.html', 1]]), base), { files: { '/a.html': 1 }, refused: [] })
t('lowering refuses a rise', lowered(new Map([['/a.html', 3]]), base).refused.length, 1)
t('lowering refuses a new file', lowered(new Map([['/c.md', 1]]), base).refused.length, 1)
// the baseline against its parent's: only down (cl-6.security, 1 Dec)
t('the same baseline passes', raised({ '/a.html': 2 }, { '/a.html': 2 }), [])
t('a lowered one passes', raised({ '/a.html': 1 }, { '/a.html': 2, '/b.json': 1 }), [])
t('a raised count fails', raised({ '/a.html': 3 }, { '/a.html': 2 }).length, 1)
t('an added path fails', raised({ '/a.html': 2, '/c.md': 1 }, { '/a.html': 2 }).length, 1)
t('websummit.net counts, so does .com, and a longer host does not', [/x/.test('x'), servedNet()], [true, true])
// the whole host, not only /attendees/ and /sessions/ (cl-6.rights D24): any path on websummit.com, its subdomains and .net, except the bare programme page
const hit = s => { const r = fs.mkdtempSync(path.join(os.tmpdir(), 'wsh-')); fs.writeFileSync(path.join(r, 'a.txt'), s); const m = servedCitations(r); fs.rmSync(r, { recursive: true, force: true }); return m.has('/a.txt') }
t('a speakers, blog or essentials page counts', [hit('websummit.com/speakers/x'), hit('https://websummit.com/blog/post'), hit('websummit.com/essentials/y')], [true, true, true])
t('a subdomain and .net count', [hit('support.websummit.com/hc/x'), hit('app.websummit.net/z')], [true, true])
t('the five bare pointers may stay: the programme page, tickets, terms, privacy policy, the home page (a trailing slash or a query is fine)', [hit('see websummit.com/schedule'), hit('websummit.com/schedule/'), hit('websummit.com/schedule?day=2'), hit('websummit.com/tickets'), hit('https://websummit.com/terms-and-conditions/'), hit('websummit.com/privacy-policy'), hit('websummit.com'), hit('websummit.com/')], [false, false, false, false, false, false, false, false])
t('a path below a pointer counts: the session listings under /schedule, and below the others', [hit('websummit.com/schedule/search/brazil/page/2/'), hit('websummit.com/schedule/date/2026-11-10/'), hit('websummit.com/tickets/buy'), hit('websummit.com/privacy-policy/x'), hit('websummit.com/terms-and-conditions-old')], [true, true, true, true, true])
t('a look-alike host does not', [hit('notwebsummit.com/x'), hit('websummit.com.evil.io/x'), hit('websummit.community/x')], [false, false, false])
// the scan, on a small tree built the way the deploy sees it
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wsc-')), w = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s) }
const C = 'see websummit.com/attendees/lis26/x'
w('index.html', C); w('companies/x/index.md', C + C); w('content/page.md', C); w('newsroom/build/x.mjs', C); w('newsroom/other/y.json', C); w('data/p/q.json', C); w('data/p/gone.json', C)
w('data/p/s.js', C); w('board/n.md', 'websummit.com/schedule'); w('api/v1/deploy-exclude.txt', '/data/p/gone.json\n'); w('logo.png', C)
const r = servedCitations(root)
t('what the deploy serves is scanned', [...r].map(([p, n]) => `${p} ${n}`).sort(), ['/companies/x/index.md 2', '/data/p/q.json 1', '/index.html 1', '/newsroom/other/y.json 1'])
t('the workflow names are read, with a fallback', excludedNames(root).includes('content'), true)
function servedNet() { const r = fs.mkdtempSync(path.join(os.tmpdir(), 'wsn-')); fs.writeFileSync(path.join(r, 'a.txt'), 'see websummit.net/sessions/x'); fs.writeFileSync(path.join(r, 'b.txt'), 'see websummit.network/sessions/x'); const m = servedCitations(r); fs.rmSync(r, { recursive: true, force: true }); return m.has('/a.txt') && !m.has('/b.txt') }
fs.rmSync(root, { recursive: true, force: true })
if (bad) process.exit(1); console.log('ok test_ws_citations')
