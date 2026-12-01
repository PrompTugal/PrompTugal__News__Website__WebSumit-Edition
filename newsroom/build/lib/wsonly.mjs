// What rests only on websummit.com (Dinis, 11 November 2026, about 18:50 UTC; board/guidance/2026-11-11-only-websummit-
// sourced-comes-off.md; the pass board/passes/2026-11-11-only-websummit-sourced-comes-off.md, step 3): a fact, a company
// field, a person's listing or a session whose every source is websummit.com (the site, its subdomains, the app) comes
// off what the site serves; an entity left with nothing gets no page. This file is the rule and its count. The pass runs
// in order: security@'s pre-review, ontologist@'s inventory (step 2), then the build. Until the switch is on
// (newsroom/build/websummit-only.json "on"), the gate only counts (a dry run) and nothing served changes. When ontologist@'s
// inventory exists the switch names it and it is read in place of the host rule below.
import fs from 'node:fs'
import { R } from './config.mjs'

export const isWs = u => { try { return /(^|\.)websummit\.(com|net)$/i.test(new URL(String(u)).hostname) } catch { return false } }

// A websummit.com address as the notes write it: a full URL, or bare ("websummit.com/attendees/x", "www.websummit.com/..."), which does not parse as a URL. Host-anchored: websummit.com.evil.io is not Web Summit.
export const isWsAddr = u => isWs(u) || /^(?:www\.)?websummit\.(?:com|net)(?:[/?#]|$)/i.test(String(u || '').trim())

// The host rule on a company's sources (cl-6.rights D16, D17; Dinis's 11 Nov rule; 1 Dec 2026): a source on websummit.com is never served, whatever the inventory holds. The sources go, a fact, edge, flow or
// product that cited only them goes, one that cited others keeps the others, an alias that cited one goes, and a field left with no source is emptied (the name, id, type, website and category stay).
const KEEP = new Set(['id', 'type', 'name', 'website', 'category'])

// the host rule on an entity list: a source on websummit.com is dropped from each entity; one left with no source comes off (its id goes into `gone`)
export function wsEntities(list, gone) {
    return list.flatMap(x => {
        if (!Array.isArray(x.sources) || !x.sources.some(u => isWsAddr(u && u.url))) return [x]
        const left = x.sources.filter(u => !isWsAddr(u && u.url)); if (!left.length) { gone.add(x.id); return [] }
        return [{ ...x, sources: left }] })
}

export function wsSources(c, out) {
    // the re-check log's summit_page is a websummit.com page that was read: it goes, the entry (a dated check of the company's own site) stays
    out = { ...out, recheck: (out.recheck || []).map(e => e && e.summit_page && isWsAddr(e.summit_page.url) ? Object.fromEntries(Object.entries(e).filter(([k]) => k !== 'summit_page')) : e) }
    const ids = new Set((c.sources || []).filter(s => isWsAddr(s.url)).map(s => s.id)); if (!ids.size) return out
    const list = v => Array.isArray(v) ? v : v == null || v === '' ? [] : [v], rest = v => list(v).filter(x => !ids.has(x))
    const part = a => (a || []).flatMap(x => { if (!x || typeof x !== 'object' || !('source' in x)) return [x]; const r = rest(x.source); return !r.length && list(x.source).length ? [] : [{ ...x, source: Array.isArray(x.source) ? r : r[0] }] })
    const fs = Object.fromEntries(Object.entries(out.field_sources || {}).map(([k, v]) => [k, rest(v)]))
    const res = { ...out, sources: out.sources.filter(x => !ids.has(x.id)), facts: part(out.facts), edges: (out.edges || []).flatMap(x => x && x.verb === 'filed_under' ? [{ ...x, source: rest(x.source)[0] ?? (out.sources.find(u => !ids.has(u.id)) || {}).id }] : part([x])), flows: part(out.flows), products: part(out.products),   // the category is ours, not a fact: its edge stays (its nominal source, a websummit.com page, does not)
       
        aliases: (out.aliases || []).filter(a => !a.source || !ids.has(a.source)), field_sources: Object.fromEntries(Object.entries(fs).filter(([, v]) => v.length)) }
    for (const [f, v] of Object.entries(fs)) if (!v.length && !KEEP.has(f)) res[f] = ''
    res.ws_taken = (out.ws_taken || 0) + out.facts.length - res.facts.length
    return res
}
// every source given is websummit.com (no source at all counts as resting on nothing else)
const only = urls => urls.filter(Boolean).every(isWs)

let S
export function wsSwitch() {
    if (S) return S
    try { S = JSON.parse(fs.readFileSync(R('newsroom/build/websummit-only.json'), 'utf8')) } catch { S = {} }
    return S
}

// the count over the store, by kind: [total, websummit-only] and the entities left with nothing
export function wsReport(store) {
    const r = { facts: [0, 0], companies_empty: [], people: [0, 0], events: [0, 0] }
    for (const c of store.companies) {
        const url = new Map(c.sources.map(s => [s.id, s.url]))
        let kept = 0
        for (const f of c.facts) { r.facts[0]++; if (only([f.source].flat().map(id => url.get(id)))) r.facts[1]++; else kept++ }
        if (!kept) r.companies_empty.push(c.id)
    }
    for (const p of store.people) { r.people[0]++; if (only((p.listings || []).map(l => l.source))) r.people[1]++ }
    for (const e of store.events) { r.events[0]++; if (only([e.source_url, e.session_url])) r.events[1]++ }
    return r
}
export const wsLine = r => `company facts ${r.facts[1]} of ${r.facts[0]} (${r.companies_empty.length} companies left with none), people ${r.people[1]} of ${r.people[0]}, sessions ${r.events[1]} of ${r.events[0]}`
// ontologist@'s inventory (data/websummit-only.json, derived by lib/derive.mjs), named by the switch; null when absent
let I
export function wsInventory() {
    if (I !== undefined) return I
    try { I = wsSwitch().inventory ? JSON.parse(fs.readFileSync(R(wsSwitch().inventory), 'utf8')) : null } catch { I = null }
    return I
}
// the gate's line (validate.js check 15): the inventory's counts when it exists, else the host rule's
export function wsGate(store) {
    const i = wsInventory(), mode = wsSwitch().on ? 'on' : 'dry run, nothing taken off yet'
    if (!i) return `websummit-only (${mode}): ${wsLine(wsReport(store))}`
    return `websummit-only (${mode}; ${wsSwitch().inventory}): ` + Object.entries(i.counts).map(([k, c]) => `${k} ${c.websummit_only} of ${c.total}`).join(', ')
}
// the switch on: the store as the site may serve it (loadData calls this last). Company facts and edges in the inventory
// go; a company left with nothing goes; one with no fact left keeps its name and its own site and loses the fields that
// rested on the facts (ontologist@, 22:22: company.json fields have no per-field source); the people, sessions,
// organisations and places in the inventory go. Returns what it took, by kind, for the note and the recovery page.
export function wsApply(store) {
    const i = wsInventory(); if (!wsSwitch().on || !i) return null
    const id = r => String(r).replace(/^[a-z]+:/, ''), gone = { companies: new Set(), people: new Set(), events: new Set(), organisations: new Set(), places: new Set(), evidence: new Set() }
    const items = new Set(i.company_items.map(x => `${id(x.company)}|${x.kind}|${x.id}`))
    for (const c of i.companies) if (c.left_with_nothing) gone.companies.add(id(c.company))
    const fields = new Map((i.company_fields || []).map(x => [id(x.company), x.fields]))
    const bare = new Set(i.companies.filter(c => !c.left_with_nothing && c.facts_left === 0).map(c => id(c.company)))
    for (const [k, list] of [['people', i.people.map(x => x.person)], ['events', i.events.map(x => x.event)], ['organisations', i.organisations.map(x => x.organisation)], ['places', i.places.map(x => x.place)]]) for (const r of list) gone[k].add(id(r))
    store.companies = store.companies.filter(c => !gone.companies.has(c.id)).map(c => {
        const k = (kind, x) => !items.has(`${c.id}|${kind}|${x.id}`)
        const out = { ...c, facts: c.facts.filter(x => k('fact', x)), edges: c.edges.filter(x => k('edge', x)), flows: c.flows.filter(x => k('flow', x)), products: c.products.filter(x => k('product', x)), ws_taken: c.facts.length - c.facts.filter(x => k('fact', x)).length }
        // the fields whose sources are all on websummit.com (the inventory's company_fields, ontologist@ 12 November 06:25);
        // the name stays (it is how we refer to it) and so does the category (ours, not a fact)
        for (const f of fields.get(c.id) || (bare.has(c.id) ? ['what', 'country', 'attending', 'attending_as'] : [])) if (f !== 'name' && f !== 'category') out[f] = ''
        return wsSources(c, out)
    })
    // evidence captures are not in the inventory: one whose source is websummit.com is a copy of its page (the speakers,
    // the featured startups, the updates), so it comes off by the host rule
    gone.evidence = new Set([...(store.evidence || []).filter(e => isWs(e.source_url)).map(e => e.id), ...(i.evidence || []).map(x => id(x.evidence))])   // the inventory's list too (ontologist@, 12 November 02:33)
    for (const k of ['people', 'events', 'organisations', 'places', 'evidence']) store[k] = store[k].filter(x => !gone[k].has(x.id))
    // the host rule on the other entities' sources (cl-6.rights D16, D17, 1 Dec 2026): a source on websummit.com is not served; an entity whose every source was one comes off with it
    for (const k of ['people', 'events', 'organisations']) store[k] = wsEntities(store[k], gone[k])
    // what stays may not point at what came off: a ref to it is dropped from a list (or the list's object that carries it),
    // and a field that is only that ref is emptied
    const P = { companies: 'company', people: 'person', events: 'event', organisations: 'organisation', places: 'place', evidence: 'evidence' }
    const refs = new Set(Object.entries(gone).flatMap(([k, ids]) => [...ids].map(x => `${P[k]}:${x}`)))
    const bad = v => typeof v === 'string' ? refs.has(v) : v && typeof v === 'object' && !Array.isArray(v) && Object.values(v).some(x => typeof x === 'string' && refs.has(x))
    const scrub = o => { for (const [k, v] of Object.entries(o)) {
        if (Array.isArray(v)) o[k] = v.filter(x => !bad(x)).map(x => x && typeof x === 'object' ? scrub({ ...x }) : x)
        else if (typeof v === 'string' && refs.has(v)) o[k] = null
        else if (v && typeof v === 'object') o[k] = scrub({ ...v }) }
        return o }
    for (const k of ['companies', 'events', 'people', 'organisations', 'places', 'topics', 'stories', 'evidence']) store[k] = (store[k] || []).map(x => scrub({ ...x }))
    // the sessions a company's sources name that are not in our programme (data/matching.json) are websummit.com addresses: the page would print them
    const cs = store.matching && store.matching.company_sessions
    if (cs && Array.isArray(cs.unresolved)) store.matching = { ...store.matching, company_sessions: { ...cs, unresolved: cs.unresolved.filter(u => !isWsAddr(u && u.url)) } }
    store.wsGone = gone
    return gone
}
