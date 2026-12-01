// The files the site SERVES that cite a Web Summit attendee or session page (Dinis's 11 Nov rule; cl-6.rights D16, D17, D23, 30 Nov and 1 Dec 2026).
// Served means what the deploy ships: everything in the tree except the names the artifact step leaves out (.github/workflows/deploy-pages.yml: the plain --exclude names),
// the files api/v1/deploy-exclude.txt lists, and the scripts and pages under desks/, data/, board/ and design/ (features/served.mjs: DIRS, EXT). Used by the gate's ratchet
// (features/ws-citations.mjs) and by newsroom/tools/ws-baseline.mjs, which lowers the baseline.
import fs from 'node:fs'
import path from 'node:path'
import { DIRS, EXT, DROP } from '../features/served.mjs'

const CITE = /websummit\.(?:com|net)\/(?:attendees|sessions)\//gi
const BINARY = /\.(png|jpg|jpeg|gif|webp|ico|woff2?|zip|pdf|mp4|webm|mov|mp3|m4a|wasm)$/i
const FALLBACK = ['.git', '.github', '.sg_vault', 'content', 'newsroom/build', 'newsroom/tools', '.generated.txt']

// the artifact step's plain --exclude names (no wildcard), read from the workflow so the two cannot drift; the fallback is the list as it stood on 1 Dec 2026
export function excludedNames(root) {
    try {
        const wf = fs.readFileSync(path.join(root, '.github/workflows/deploy-pages.yml'), 'utf8'), line = wf.split('\n').find(l => /rsync -a/.test(l)) || ''
        const names = [...line.matchAll(/--exclude '([^'*]+)'/g)].map(m => m[1])
        return names.length ? names : FALLBACK
    } catch { return FALLBACK }
}

// rsync matches a pattern with no slash against any path component, and one with a slash against the end of the path
const excluded = (rel, names) => names.some(n => n.includes('/') ? (rel + '/').includes('/' + n.replace(/^\//, '') + '/') || rel === n : rel.split('/').includes(n))

// Map: served path (leading slash) -> number of citations in it
export function servedCitations(root) {
    const names = excludedNames(root)
    let drop = new Set(); try { drop = new Set(fs.readFileSync(path.join(root, DROP), 'utf8').split('\n').filter(Boolean)) } catch { }
    const out = new Map()
    const walk = rel => {
        for (const e of fs.readdirSync(path.join(root, rel), { withFileTypes: true })) {
            const r = rel ? `${rel}/${e.name}` : e.name
            if (excluded(r, names) || e.isSymbolicLink()) continue
            if (e.isDirectory()) { walk(r); continue }
            const p = '/' + r
            if (drop.has(p) || BINARY.test(r)) continue
            if (DIRS.includes(r.split('/')[0]) && EXT.includes(r.split('.').pop().toLowerCase())) continue
            const n = (fs.readFileSync(path.join(root, r), 'utf8').match(CITE) || []).length
            if (n) out.set(p, n)
        }
    }
    walk('')
    return out
}
