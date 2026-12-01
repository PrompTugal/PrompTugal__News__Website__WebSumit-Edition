#!/usr/bin/env node
/* test_ws_scrub.mjs: an address on Web Summit's host in a run's or a desk's text keeps the host and loses the path; a pointer stays. */
import { scrubWs, scrubDeep } from '../lib/ws-scrub.mjs'
let bad = 0
const t = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`FAIL ${what}: ${JSON.stringify(got)}`) } }
t('path', scrubWs('a speaker (websummit.com/speakers/)'), 'a speaker (websummit.com/ (path removed))')
t('pointer', scrubWs('see websummit.com/schedule/'), 'see websummit.com/schedule/')
t('deep', scrubDeep({ a: ['x websummit.com/blog/y'], n: 3 }), { a: ['x websummit.com/ (path removed)'], n: 3 })
t('not a string', scrubDeep({ n: null, k: 4 }), { n: null, k: 4 })
if (bad) process.exit(1)
console.log('test_ws_scrub: ok')
