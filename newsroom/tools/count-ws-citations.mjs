#!/usr/bin/env node
// Advisory: how many SERVED pages of the built site still cite a Web Summit attendee or session page (a link or a source line) (cl-6.rights D16 and D17, 30 Nov 2026: Dinis's 11 Nov rule; cl-6.conductor asked for the count as the
// clean-up's progress measure). A page that is not served does not count: a withdrawn page and any page marked noindex. It prints one line and never fails: exit 0 whatever it finds.
//   node newsroom/tools/count-ws-citations.mjs [dir]      (dir: the built site, default the repository root)      NO_MEASURE=1 in release.sh skips it
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// a citation is shown as a link or as a source line ("websummit.com/attendees/lis26/..., read 2026-11-01"): either counts
const LINK = /websummit\.com\/(?:attendees|sessions)\//gi
const NOINDEX = /<meta[^>]+name="robots"[^>]*noindex/i
const SKIP = new Set(['node_modules', '.git', 'board', 'api', 'design', 'assets', 'data', 'desks', 'content', 'newsroom', 'tests', 'archive'])

// the served pages under dir: every index.html (and 404) outside the folders that are not pages
export function pagesUnder(dir) {
    const out = []
    const walk = (d, top) => {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            if (e.isDirectory()) { if (d === dir && SKIP.has(e.name)) continue; walk(path.join(d, e.name), top || e.name) }
            else if (e.name === 'index.html') out.push({ file: path.join(d, e.name), area: top || '(home)' })
        }
    }
    walk(dir, '')
    return out
}

// the count from the pages' html, kept apart so a test can feed it
export function count(pages, read = f => fs.readFileSync(f, 'utf8')) {
    const by = {}; let served = 0, citing = 0, links = 0, hidden = 0
    for (const p of pages) {
        const h = read(p.file), n = (h.match(LINK) || []).length
        if (NOINDEX.test(h)) { if (n) hidden++; continue }
        served++
        if (n) { citing++; links += n; by[p.area] = (by[p.area] || 0) + 1 }
    }
    return { served, citing, links, hidden, by }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const dir = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'))
    if (!fs.existsSync(path.join(dir, 'index.html'))) { console.log('count-ws-citations: no built site; skipped'); process.exit(0) }
    try {
        const r = count(pagesUnder(dir)), areas = Object.entries(r.by).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ')
        console.log(`count-ws-citations: ${r.citing} of ${r.served} served pages cite a Web Summit attendee or session page (${r.links} citations${areas ? '; ' + areas : ''}); ${r.hidden} not served (withdrawn or noindex) are not counted`)
    } catch (e) { console.log(`count-ws-citations: could not count (${String(e.message).split('\n')[0]}); skipped`) }
}
