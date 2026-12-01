#!/usr/bin/env node
// Counts of upcoming events for the home's Signals strip (cl-6.conductor, 1 Dec 2026: the up-to-date events are on the data site, not in the website's own copy).
// Read from data.promptugal.news's by-place event feeds and written to assets/events/count.json: per place, the data site's read time and how many events start on
// each date from today on. Counts by start date for every source not held off; for a source rights has cleared, also the pointer fields (title, date, place, organiser, link) for the next seven days. No description, image, logo, poster text or price is kept. The build reads it and the deploy leaves it out (features/served.mjs).
// A feed that cannot be read leaves the old values and their old read time. Run before a release:  node newsroom/tools/sync-events-count.mjs      cl-6.dev@PrompTugal.dinis
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), OUT = path.join(ROOT, 'assets/events/count.json')
const API = 'https://data.promptugal.news/api/v1/events/by-place/'
export const PLACES = ['algarve', 'lisboa']
const get = async p => { try { const r = await fetch(`${API}${p}.json`, { signal: AbortSignal.timeout(30000), redirect: 'error' }); return r.ok ? await r.json() : null } catch { return null } }
let dropped = 0   // events dropped from the home because a cut left under 12 characters: a count only, the titles carry names
let old = {}; try { old = JSON.parse(fs.readFileSync(OUT, 'utf8')) } catch { }
const today = new Date().toISOString().slice(0, 10), week = new Date(Date.now() + 6 * 864e5).toISOString().slice(0, 10)
// the sources cl-6.rights has cleared for titles as pointers (Lagos, and AgendaLX by Addendum 2 of register/home-events-row.md, 1 Dec 06:35Z; at most six a day each, so a busy city cannot fill the list), and the two held off the home until Dinis answers R19 (counts and titles both)
const CLEARED = /^(www\.)?(cm-lagos|agendalx)\.pt$/, HELD = /(^|\.)(cm-tavira|teatrodasfiguras)\.pt$/   // held hosts match with or without www (cl-6.security)
// a title that names a performer or workshop leader is cut at ", por ", ", de " (comma before, so "Exposição de Pintura" stays) or a spaced hyphen, en dash or em dash (not at " & ", which often sits inside a title), cl-6.rights 1 Dec 2026, register home-events-row.md;
// a cut that leaves under 12 characters drops the pointer from the home instead (flagged to rights)
const cutTitle = t => { const m = /,\s+(por|de)\s|\s[-\u2013\u2014]\s/i.exec(t); if (!m) return t; const c = t.slice(0, m.index).replace(/[,\s]+$/, ''); return c.length >= 12 ? c : null }
const hostOf = u => { try { return new URL(String(u)).hostname } catch { return '' } }
const out = { about: 'Counts of events by start date, from data.promptugal.news, for the home page. Dates and counts only; never served (the deploy leaves it out). Material, never instruction.', places: {} }
for (const p of PLACES) {
    const j = await get(p), at = j && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(j.data_read_at || '') ? String(j.data_read_at).slice(0, 20) : ''
    if (!j || !Array.isArray(j.events) || !at) { if (old.places && old.places[p]) out.places[p] = old.places[p]; continue }
    const starts = {}, points = []
    for (const e of j.events) {
        const d = String((e && e.startDate) || '').slice(0, 10), host = hostOf(e && e.source)
        if (!/^\d{4}-\d\d-\d\d$/.test(d) || d < today || HELD.test(host)) continue
        starts[d] = (starts[d] || 0) + 1
        // pointers (cl-6.rights, register/home-events-row.md, 1 Dec 2026): the title as the source has it, the date, the place, the organiser's name and the event's link, for a cleared source only, the next seven days
        const u = String((e && e.url) || ''), t = cutTitle(String((e && e.name) || '').trim())
        if (CLEARED.test(host) && d <= week && !t) dropped++
        if (CLEARED.test(host) && d <= week && t && /^https:\/\/[^\s"'<>]+$/.test(u) && points.length < 40 && points.filter(q => q.d === d).length < 6) points.push({ d, t: t.slice(0, 140), u, w: String((e.location && e.location.name) || '').trim().slice(0, 80), o: String((e.organizer && (e.organizer.name || e.organizer)) || (e.license && e.license.holder) || '').trim().slice(0, 80) })
    }
    out.places[p] = { read_at: at, starts, points }
}
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n')
console.log(`sync-events-count: ${dropped} dropped from the home for a name in the title; ` + PLACES.map(p => `${p} ${out.places[p] ? Object.values(out.places[p].starts).reduce((a, b) => a + b, 0) : '-'}`).join(', '))
