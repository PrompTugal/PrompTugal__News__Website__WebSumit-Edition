// The ratchet on Web Summit citations (cl-6.rights D23, 1 Dec 2026; Dinis's 11 Nov rule): a served file that cites a websummit.com attendee or session page may not be new, and may not cite more
// than its line in newsroom/build/ws-citations-baseline.json says. The baseline is today's list, and it only goes down (newsroom/tools/ws-baseline.mjs lowers it as each clean-up lands),
// so a new derive run, a re-read or a hand edit that adds one fails the release. The gate prints how many served files are still on the list.
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { R } from '../lib/config.mjs'
import { servedCitations } from '../lib/ws-served.mjs'

export const order = 98
const FILE = 'newsroom/build/ws-citations-baseline.json'
const MAX = 20

export const baselineOf = () => { try { return JSON.parse(fs.readFileSync(R(FILE), 'utf8')).files || {} } catch { return null } }

// problems: a served citing file that is not on the baseline, or one that cites more than it did
export function problems(cur, base) {
    const out = []
    for (const [p, n] of [...cur].sort((a, b) => a[0].localeCompare(b[0]))) {
        if (!(p in base)) out.push(`${p}: ${n} citation(s), and not on the baseline`)
        else if (n > base[p]) out.push(`${p}: ${n} citations, the baseline is ${base[p]}`)
    }
    return out
}

// the baseline as it stood at the commit this one is built on: origin/dev, or the parent when HEAD is origin/dev (the build after a push); null when git cannot say (a shallow clone), or there was none yet
export function parentBaseline(root) {
    const sh = a => { try { return execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).trim() } catch { return null } }
    const head = sh(['rev-parse', 'HEAD']); if (!head) return null
    let ref = sh(['rev-parse', '--verify', '-q', 'origin/dev']); if (!ref || ref === head) ref = sh(['rev-parse', '--verify', '-q', 'HEAD^'])
    const txt = ref && sh(['show', `${ref}:${FILE}`]); if (!txt) return null
    try { return JSON.parse(txt).files || null } catch { return null }
}

// the baseline only goes down: a path added to it, or a count raised, against the parent's baseline (a hand edit cannot make room for a citation)
export function raised(base, parent) {
    const out = []
    for (const [p, n] of Object.entries(base)) {
        if (!(p in parent)) out.push(`${FILE}: ${p} is added to the baseline, which only goes down`)
        else if (n > parent[p]) out.push(`${FILE}: ${p} is raised from ${parent[p]} to ${n}, and the baseline only goes down`)
    }
    return out
}

export function validate(gate) {
    const base = baselineOf(); if (!base) return [`${FILE} is missing or not JSON`]
    const parent = parentBaseline(gate.ROOT), out = [...(parent ? raised(base, parent) : []), ...problems(servedCitations(gate.ROOT), base)]
    return out.length > MAX ? [...out.slice(0, MAX), `and ${out.length - MAX} more`] : out
}

export function warn(gate) {
    const base = baselineOf(); if (!base) return []
    const cur = servedCitations(gate.ROOT), lower = Object.keys(base).filter(p => (cur.get(p) || 0) < base[p]).length
    return [`${cur.size} served files cite a Web Summit attendee or session page (baseline ${Object.keys(base).length}${lower ? `; ${lower} can be lowered: node newsroom/tools/ws-baseline.mjs` : ''})`, ...(parentBaseline(gate.ROOT) ? [] : ['the baseline could not be compared with its parent commit (none there, or no git history)'])]
}
