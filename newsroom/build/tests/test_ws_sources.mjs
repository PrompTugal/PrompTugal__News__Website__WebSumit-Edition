#!/usr/bin/env node
/* test_ws_sources.mjs: the host rule on sources: nothing on websummit.com is served, what cited only it goes, what cited others keeps them.   node newsroom/build/tests/test_ws_sources.mjs */
import { wsSources, wsEntities, isWsAddr } from '../lib/wsonly.mjs'
import { clean as feedClean } from '../features/agents-live.mjs'
let bad = 0
const t = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`FAIL ${what}: ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } }
const c = {
    id: 'acme', name: 'Acme', what: 'Makes things', country: 'Portugal', category: 'security', website: 'https://acme.example',
    sources: [{ id: 's1', url: 'https://websummit.com/sessions/lis26/abc/x' }, { id: 's2', url: 'websummit.com/attendees/lis26/def' }, { id: 's3', url: 'https://acme.example/about' }],
    facts: [{ id: 'f-s1', source: 's1' }, { id: 'f-s3', source: 's3' }, { id: 'f-both', source: ['s1', 's3'] }],
    edges: [{ verb: 'filed_under', to: 'topic:security', source: 's1' }, { verb: 'based_in', to: 'place:portugal', source: 's2' }, { verb: 'hosts', to_url: 'https://x', source: 's3' }],
    flows: [], products: [{ id: 'p1', source: 's1' }],
    aliases: [{ name: 'Acme', source: 's1' }, { name: 'Acme Ltd', source: 's3' }],
    field_sources: { what: ['s3'], country: ['s1', 's2'], category: ['s1', 's2'], name: ['s1'] },
    recheck: [{ checked_at: 'x', summit_page: { url: 'https://websummit.com/sessions/lis26/abc/x', status: 200 }, website: { url: 'https://acme.example', status: 200 } }],
    ws_taken: 0,
}
const o = wsSources(c, { ...c })
t('the websummit.com sources go, the other stays', o.sources.map(s => s.id), ['s3'])
t('facts: only-ws goes, shared keeps others', o.facts, [{ id: 'f-s3', source: 's3' }, { id: 'f-both', source: ['s3'] }])
t('a product that cited only them goes', o.products, [])
t('the category edge stays, pointed at the remaining source; the other edge that cited only websummit.com goes; one on another source stays', o.edges.map(e => `${e.verb}:${e.source}`), ['filed_under:s3', 'hosts:s3'])
t('an alias that cited one goes', o.aliases.map(a => a.name), ['Acme Ltd'])
t('a field with no source left is emptied, a field with one stays', [o.country, o.what], ['', 'Makes things'])
t('name, category, id and website stay', [o.name, o.category, o.id, o.website], ['Acme', 'security', 'acme', 'https://acme.example'])
t('a field source list has no websummit.com id', Object.values(o.field_sources).flat().some(id => ['s1', 's2'].includes(id)), false)
t('re-check loses the summit page', o.recheck, [{ checked_at: 'x', website: { url: 'https://acme.example', status: 200 } }])
t('what was taken is counted', o.ws_taken, 1)
const clean = { id: 'z', sources: [{ id: 's1', url: 'https://z.example' }], facts: [], edges: [], flows: [], products: [], field_sources: {}, recheck: [] }
t('a company with no websummit.com source is unchanged', wsSources(clean, { ...clean }).sources, clean.sources)
// the entity lists
const gone = new Set()
const list = [{ id: 'a', sources: [{ url: 'https://websummit.com/sessions/x/y' }] }, { id: 'b', sources: [{ url: 'https://websummit.com/sessions/x/y' }, { url: 'https://b.example' }] }, { id: 'c', sources: [{ url: 'https://c.example' }] }, { id: 'd' }]
t('entities: one source off, or the entity', wsEntities(list, gone).map(x => `${x.id}:${(x.sources || []).length}`), ['b:1', 'c:1', 'd:0'])
t('and its id is recorded', [...gone], ['a'])
t('a bare address and a look-alike', [isWsAddr('websummit.com/attendees/x'), isWsAddr('websummit.com.evil.io/x')], [true, false])
// the newsroom's commit feed: an address on Web Summit's host named in a commit keeps the host and loses the path (cl-6.rights D24)
t('a path after the host is removed', feedClean('see websummit.com/attendees/lis26/abc-123 here'), 'see websummit.com/ (path removed) here')
t('any path, any subdomain, .net too', feedClean('https://support.websummit.net/hc/en/x, www.websummit.com/blog/y.'), 'https://websummit.com/ (path removed), websummit.com/ (path removed)')
t('pointers stay, other paths go', feedClean('websummit.com/attendees/ or websummit.com, websummit.com/schedule, websummit.com/tickets, websummit.com/terms-and-conditions and websummit.com/privacy-policy'), 'websummit.com/ (path removed) or websummit.com, websummit.com/schedule, websummit.com/tickets, websummit.com/terms-and-conditions and websummit.com/privacy-policy')
t('a listing under /schedule goes', feedClean('see websummit.com/schedule/search/brazil/page/2/ now'), 'see websummit.com/ (path removed) now')
t('a look-alike host is left alone', feedClean('notwebsummit.com/x and websummit.com.evil.io/y'), 'notwebsummit.com/x and websummit.com.evil.io/y')
if (bad) process.exit(1); console.log('ok test_ws_sources')
