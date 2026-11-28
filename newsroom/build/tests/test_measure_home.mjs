#!/usr/bin/env node
/* test_measure_home.mjs: the advisory phone measure warns above 12.1 screens, on a sideways scroll, and when the fold is missed.   node newsroom/build/tests/test_measure_home.mjs */
import { verdict } from '../../tools/measure-home.mjs'
let bad = 0
const t = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`FAIL ${what}: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } }
const ok = { screens: 11.2, hscroll: false, algarve: 700, headline: 300, summary: 400, button: 500 }
t('all well', verdict(ok), [])
t('over budget', verdict({ ...ok, screens: 12.2 }).length, 1)
t('at the budget', verdict({ ...ok, screens: 12.1 }), [])
t('sideways', verdict({ ...ok, hscroll: true }).length, 1)
t('the Algarve line below the fold', verdict({ ...ok, algarve: 900 }).length, 1)
t('no Algarve line: the lead must show', verdict({ ...ok, algarve: null }), [])
t('no Algarve line, button below the fold', verdict({ ...ok, algarve: null, button: 950 }).length, 1)
t('no Algarve line, no button found', verdict({ ...ok, algarve: null, button: null }).length, 1)
if (bad) process.exit(1); console.log('ok test_measure_home')
