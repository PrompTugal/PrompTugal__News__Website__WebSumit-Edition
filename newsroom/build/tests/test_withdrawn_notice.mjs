#!/usr/bin/env node
/* test_withdrawn_notice.mjs: a withdrawn address shows its own notice when data/site/withdrawn.json gives one, else the shared notice. */
import { noticeOf } from '../features/withdrawn.mjs'
let bad = 0
const t = (what, got, want) => { if (got !== want) { bad++; console.error(`FAIL ${what}: ${got}`) } }
const W = { notice: 'Shared.', notices: { late: 'Own.' } }
t('own', noticeOf(W, 'articles/late.html'), 'Own.')
t('shared', noticeOf(W, 'articles/other.html'), 'Shared.')
t('story page', noticeOf(W, 'storm/s44/index.html'), 'Shared.')
if (bad) process.exit(1)
console.log('test_withdrawn_notice: ok')
