#!/usr/bin/env node
// Advisory: how long the built home page is on a phone (cl-6.designer's spec b addendum, 28 Nov 2026; cl-6.conductor asked for it in release.sh).
// 375 x 812 px: the screens the page is, whether it scrolls sideways, and where the lead's headline, summary and button and the Algarve line sit.
// Runs only where a browser is present; says so and exits 0 where it is not. It WARNS and never fails: the gate has Node only and stays that way.
//   node newsroom/tools/measure-home.mjs [dir]      (dir: the built site, default the repository root)      NO_MEASURE=1 in release.sh skips it
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const BUDGET = { screens: 12.1, fold: 812, width: 375 }

// the verdict from the numbers: a list of warnings, empty when all is well (kept apart so a test can feed it)
export function verdict(m, B = BUDGET) {
    const w = []
    if (m.screens > B.screens) w.push(`the home is ${m.screens} screens, over ${B.screens}`)
    if (m.hscroll) w.push('the home scrolls sideways')
    if (m.algarve != null) { if (m.algarve > B.fold) w.push(`the Algarve line starts at ${m.algarve} px, below the ${B.fold} px fold`) }
    else for (const k of ['headline', 'summary', 'button']) if (m[k] == null || m[k] > B.fold) w.push(`the lead ${k} is not above the ${B.fold} px fold`)
    return w
}

async function measure(dir) {
    let chromium
    try { chromium = createRequire(import.meta.url)('playwright').chromium } catch { return null }
    let b
    try { b = await chromium.launch() } catch { return null }
    try {
        const p = await b.newPage({ viewport: { width: BUDGET.width, height: BUDGET.fold } })
        await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort())   // nothing but this machine's files is ever fetched (cl-6.security)
        await p.goto(pathToFileURL(path.join(dir, 'index.html')).href)
        await p.waitForTimeout(1200)
        return await p.evaluate(F => {
            const top = s => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null }
            const H = document.documentElement.scrollHeight
            return { height: H, screens: Math.round(H / F * 10) / 10, hscroll: document.documentElement.scrollWidth > innerWidth,
                algarve: top('.fe-now'), headline: top('.fe-hed'), summary: top('.fe-dek'), button: top('.fe-lmore') }
        }, BUDGET.fold)
    } finally { await b.close() }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const dir = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'))
    if (!fs.existsSync(path.join(dir, 'index.html'))) { console.log('measure-home: no built home page; skipped'); process.exit(0) }
    let m = null
    try { m = await measure(dir) } catch (e) { console.log(`measure-home: could not measure (${String(e.message).split('\n')[0]}); skipped`); process.exit(0) }
    if (!m) { console.log('measure-home: no browser here; skipped'); process.exit(0) }
    console.log(`measure-home: at ${BUDGET.width} px the home is ${m.screens} screens (${m.height} px); Algarve line ${m.algarve ?? 'not shown'}; lead headline ${m.headline}, button ${m.button}`)
    for (const w of verdict(m)) console.log(`WARN measure-home: ${w}`)
}
