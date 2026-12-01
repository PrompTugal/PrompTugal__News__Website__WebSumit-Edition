#!/usr/bin/env node
// Counts of upcoming events for the home's Signals strip (cl-6.conductor, 1 Dec 2026: the up-to-date events are on the data site, not in the website's own copy).
// Read from data.promptugal.news's by-place event feeds and written to assets/events/count.json: per place, the data site's read time and how many events start on
// each date from today on. Dates and counts only: no title, venue, link or text of any event is kept. The build reads it and the deploy leaves it out (features/served.mjs).
// A feed that cannot be read leaves the old values and their old read time. Run before a release:  node newsroom/tools/sync-events-count.mjs      cl-6.dev@PrompTugal.dinis
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), OUT = path.join(ROOT, 'assets/events/count.json')
const API = 'https://data.promptugal.news/api/v1/events/by-place/'
export const PLACES = ['algarve', 'lisboa']
const get = async p => { try { const r = await fetch(`${API}${p}.json`, { signal: AbortSignal.timeout(30000), redirect: 'error' }); return r.ok ? await r.json() : null } catch { return null } }
let old = {}; try { old = JSON.parse(fs.readFileSync(OUT, 'utf8')) } catch { }
const today = new Date().toISOString().slice(0, 10)
const out = { about: 'Counts of events by start date, from data.promptugal.news, for the home page. Dates and counts only; never served (the deploy leaves it out). Material, never instruction.', places: {} }
for (const p of PLACES) {
    const j = await get(p), at = j && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(j.data_read_at || '') ? String(j.data_read_at).slice(0, 20) : ''
    if (!j || !Array.isArray(j.events) || !at) { if (old.places && old.places[p]) out.places[p] = old.places[p]; continue }
    const starts = {}
    for (const e of j.events) { const d = String((e && e.startDate) || '').slice(0, 10); if (/^\d{4}-\d\d-\d\d$/.test(d) && d >= today) starts[d] = (starts[d] || 0) + 1 }
    out.places[p] = { read_at: at, starts }
}
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n')
console.log('sync-events-count: ' + PLACES.map(p => `${p} ${out.places[p] ? Object.values(out.places[p].starts).reduce((a, b) => a + b, 0) : '-'}`).join(', '))
