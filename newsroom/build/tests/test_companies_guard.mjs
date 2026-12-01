#!/usr/bin/env node
/* test_companies_guard.mjs: a re-run of the companies tool never restores what rests only on websummit.com.   node newsroom/build/tests/test_companies_guard.mjs */
import { companyFolder, withoutWs, handKept, isWsAddr } from '../lib/companies-map.mjs'
let bad = 0
const t = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`FAIL ${what}: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } }
const read = { repository: 'r', path: 'p', read_on: '2026-11-01', by: 'curator' }
const mk = sources => ({ id: 'acme', name: 'Acme', website: 'https://acme.example', what: 'Makes things', category: 'security', country: 'Portugal', attending: 'yes', attending_as: 'Exhibitor', sources })
// the shapes of the team's map: a session page on websummit.com, an attendee page, the company's own site, a news site
const SES = { url: 'https://websummit.com/sessions/lis26/abc/x', read_on: '2026-11-01', supports: 'Acme names Acme as the speaker\'s organisation' }
const ATT = { url: 'https://websummit.com/attendees/lis26/uuid/y', read_on: '2026-11-01', supports: 'LIS26 attendee page: Jo Doe, CTO, Acme; based in Portugal' }
const OWN = { url: 'https://acme.example/about', read_on: '2026-11-06', supports: 'Acme makes fraud tools; filed under security' }
const NEWS = { url: 'https://news.example/acme', read_on: '2026-11-07', supports: 'Press coverage of Acme' }

{
    const f = withoutWs(companyFolder(mk([SES, ATT, OWN, NEWS]), read, 'tool'))
    t('both websummit.com sources are dropped', f.dropped.sort(), ['s1', 's2'])
    t('the other sources stay', f.sources.map(s => s.id), ['s3', 's4'])
    t('no fact cites a dropped source', f.facts.every(x => !['s1', 's2'].includes(x.source)), true)
    t('no edge cites a dropped source', f.edges.every(e => !e.source || !['s1', 's2'].includes(e.source)), true)
    t('no alias cites a dropped source', f.company.aliases.every(a => !a.source || !['s1', 's2'].includes(a.source)), true)
    t('no field source names a dropped source', Object.values(f.company.field_sources).flat().some(id => ['s1', 's2'].includes(id)), false)
    t('name, id, type and website stay', ['id', 'type', 'name', 'website'].every(k => k in f.company), true)
}
{
    const f = withoutWs(companyFolder(mk([SES, ATT, OWN]), read, 'tool'))
    const cs = f.company.field_sources
    t('a field kept by another source keeps it', Object.entries(cs).filter(([, v]) => v.includes('s3')).length > 0, true)
}
{   // a company whose every source is websummit.com: every sourced field is left out, the identity stays
    const f = withoutWs(companyFolder(mk([SES, ATT]), read, 'tool'))
    t('every source dropped', f.sources, [])
    t('the sourced fields are left out, not blanked', ['country', 'attending', 'attending_as', 'what', 'category'].some(k => k in f.company), false)
    t('and the identity stays', [f.company.id, f.company.name], ['acme', 'Acme'])
    t('and they are reported', f.omitted.length > 0, true)
}
{   // nothing from websummit.com: untouched
    const base = companyFolder(mk([OWN, NEWS]), read, 'tool'), f = withoutWs(base)
    t('no websummit.com source: the folder is unchanged', [f.sources.length, f.facts.length, f.edges.length, f.dropped.length, f.omitted.length], [base.sources.length, base.facts.length, base.edges.length, 0, 0])
}
{   // a look-alike host is not websummit.com; a subdomain is
    const A = { url: 'https://notwebsummit.com/x', read_on: '2026-11-01', supports: 'a look-alike' }, B = { url: 'https://app.websummit.com/y', read_on: '2026-11-01', supports: 'the app' }
    const f = withoutWs(companyFolder(mk([A, B, OWN]), read, 'tool'))
    t('the look-alike stays, the subdomain goes', [f.sources.map(s => s.id), f.dropped], [['s1', 's3'], ['s2']])
}
{   // a bare address, as the team's notes write one, is websummit.com too (cl-6.security, 1 Dec); a host that only starts with its name is not
    t('a full URL', isWsAddr('https://websummit.com/attendees/x'), true)
    t('a bare websummit.com address', isWsAddr('websummit.com/attendees/lis26/abc'), true)
    t('a bare www address', isWsAddr('www.websummit.com/sessions/y'), true)
    t('a subdomain', isWsAddr('https://app.websummit.com/z'), true)
    t('websummit.net', isWsAddr('websummit.net/x'), true)
    t('a longer host that starts with it is not', isWsAddr('websummit.com.evil.io/x'), false)
    t('a look-alike is not', isWsAddr('notwebsummit.com/x'), false)
    t('another site is not', isWsAddr('https://acme.example/websummit.com/'), false)
    const f = withoutWs(companyFolder(mk([{ url: 'websummit.com/attendees/lis26/abc', read_on: '2026-11-01', supports: 'a bare one' }, OWN]), read, 'tool'))
    t('a bare websummit.com source is dropped from the map', f.dropped, ['s1'])
}
{   // what was added by hand is kept, but not what rests on websummit.com (34 hand sources sat on it on 1 Dec)
    const was = {
        sources: { sources: [{ id: 's1', url: 'https://websummit.com/a' }, { id: 'h1', url: 'https://websummit.com/sessions/x' }, { id: 'h2', url: 'websummit.com/attendees/y' }, { id: 'h3', url: 'https://acme.example/b' }] },
        facts: { facts: [{ id: 'f-s1', source: 's1' }, { id: 'f-h1', source: 'h1' }, { id: 'f-h3', source: 'h3' }] },
        edges: { edges: [{ verb: 'x', source: 'h1', by: 'hand' }, { verb: 'y', source: 'h3', by: 'hand' }, { verb: 'z', source: 's1', by: 'tool' }] },
        company: { aliases: [{ name: 'A', hand: true, source: 'h1' }, { name: 'B', hand: true, source: 'h3' }, { name: 'C', source: 's1' }] },
    }
    const k = handKept(was, 'tool')
    t('hand sources: the websummit.com ones go, the other stays', k.sources.map(x => x.id), ['h3'])
    t('hand facts: the one citing a dropped hand source goes; a map fact (f-sN) is regenerated, not kept', k.facts.map(x => x.id), ['f-h3'])
    t('hand edges: the one citing a dropped source goes; the tool\'s own are regenerated', k.edges.map(e => e.verb), ['y'])
    t('hand aliases: the one citing a dropped source goes', k.aliases.map(a => a.name), ['B'])
    t('and the count is reported', k.dropped, 2)
}
if (bad) process.exit(1); console.log('ok test_companies_guard')
