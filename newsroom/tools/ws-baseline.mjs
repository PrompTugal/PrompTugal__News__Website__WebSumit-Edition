#!/usr/bin/env node
// Lowers newsroom/build/ws-citations-baseline.json to what the served files cite now (cl-6.rights D23). It only goes down: a file that cites more than its line, or one that is not on it, stops
// the tool (fix the cause, never raise the baseline). A file that now cites less has its line lowered; one that no longer cites comes off.
//   node newsroom/tools/ws-baseline.mjs [--init]     --init writes the first baseline from today's served files (only when there is none)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { servedCitations } from '../build/lib/ws-served.mjs'
import { RULE } from '../build/lib/ws-cite.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), FILE = path.join(ROOT, 'newsroom/build/ws-citations-baseline.json')
const ABOUT = 'The ratchet of newsroom/build/features/ws-citations.mjs: each served file that cites a websummit.com attendee or session page, with how many times. The gate fails a file that is not here or that cites more. It only goes down: newsroom/tools/ws-baseline.mjs lowers it as the clean-up of cl-6.rights D16, D17 and D23 lands.'

// the new baseline from the current counts and the old one; refused when anything rose or is new
export function lowered(cur, old) {
    const files = {}, refused = []
    for (const [p, n] of [...cur].sort((a, b) => a[0].localeCompare(b[0]))) {
        if (!(p in old)) refused.push(`${p}: not on the baseline`)
        else if (n > old[p]) refused.push(`${p}: ${n} citations, the baseline is ${old[p]}`)
        else files[p] = n
    }
    return { files, refused }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const cur = servedCitations(ROOT)
    if (process.argv.includes('--init')) {
        let was = null; try { was = JSON.parse(fs.readFileSync(FILE, 'utf8')).rule } catch { }
        if (was === RULE) { console.error('ws-baseline: there is a baseline made under this rule already; it only goes down (run without --init)'); process.exit(2) }   // --init is for the first baseline, or for one made under another rule
        fs.writeFileSync(FILE, JSON.stringify({ about: ABOUT, measured_at: new Date().toISOString().slice(0, 16) + 'Z', rule: RULE, files: Object.fromEntries([...cur].sort((a, b) => a[0].localeCompare(b[0]))) }, null, 1) + '\n')
        console.log(`ws-baseline: ${cur.size} served files written`); process.exit(0)
    }
    const old = JSON.parse(fs.readFileSync(FILE, 'utf8'))
    if (old.rule !== RULE) { console.error(`ws-baseline: the baseline was made under the rule ${old.rule}, the code's is ${RULE}: re-make it with --init`); process.exit(2) }
    const r = lowered(cur, old.files)
    if (r.refused.length) { console.error('ws-baseline: stopped, the baseline never goes up:\n' + r.refused.slice(0, 20).join('\n')); process.exit(1) }
    fs.writeFileSync(FILE, JSON.stringify({ about: ABOUT, measured_at: new Date().toISOString().slice(0, 16) + 'Z', rule: RULE, files: r.files }, null, 1) + '\n')
    console.log(`ws-baseline: ${Object.keys(old.files).length} -> ${Object.keys(r.files).length} files`)
}
