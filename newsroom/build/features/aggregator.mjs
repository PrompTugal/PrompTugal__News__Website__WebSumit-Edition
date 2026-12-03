// The aggregator home (H4, 2 Dec 2026): the map of Portugal at the centre, a week bar with "Fresh this week", a Play control that steps
// W01 to the week in progress, a beeswarm by day, the places we could not read, the picks and findings bands and the video slot.
// Design: cl-6.designer's variant-5-dots-and-swarm (PrompTugal__Agent__Designer a52fc09). Brief: cl-6.homepage H4; conditions: cl-6.security, 2 Dec 2026.
// Data: newsroom/build/aggregator/ (made by newsroom/tools/aggregator-prep.mjs from the Editor's lets/ at the commit in PROVENANCE.json): counts, ISO dates,
// our own place ids and labels, topic words; no title or URL except the picks file, a byte copy the gate checks. Nothing is fetched at run time.
// Placed by front-e.mjs (the {{aggregator}} token in assets/front-e/front-e.tmpl), above the signed lead and Today. cl-6.dev@PrompTugal.dinis.
import fs from 'node:fs'
import crypto from 'node:crypto'
import { TODAY } from '../lib/config.mjs'
export const order = 24
const DIR = new URL('../aggregator/', import.meta.url)
const rd = f => fs.readFileSync(new URL(f, DIR))
const M = JSON.parse(rd('model.json')), PROV = JSON.parse(rd('PROVENANCE.json')), PICKS = JSON.parse(rd('home-picks.json'))
const PICKS_SHA = '9f2822980e6344cd612a894f3563b222f3c8c3a7529e405bab9a82042e62b068'   // the file for cl-6.security's byte check (Editor 47069f4, 3 Dec: Técnico out of the counts, findings recounted)
const POSTER_SHA = '61404fbe078268aed2495c26082a6adc57bf3462a7299f07ad9cd3c516964cae'
const VIDEO_ID = '7il8pK2gzaw'                                                          // a build-time constant, checked below
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const TOWN_IDS = new Set(M.towns.map(t => t.id)), LABEL = Object.fromEntries(M.towns.map(t => [t.id, t.name]))
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const dshort = d => { const [, m, dd] = d.split('-'); return `${+dd} ${MON[+m - 1]}` }
const weekOf = d => { const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y0 = Date.UTC(t.getUTCFullYear(), 0, 1); return `${t.getUTCFullYear()}-W${String(Math.ceil(((t - y0) / 864e5 + 1) / 7)).padStart(2, '0')}` }

// the model the page script reads: past items only (dated up to the build's day), as small integers
function compact() {
    const W = M.weeks, cur = M.current_week
    const towns = M.towns.map(t => {
        const d = {}, n = []
        W.forEach((w, i) => {
            const past = (t.days[w] || []).filter(x => x[0] <= TODAY)
            n.push(t.st[i] === 'i' || past.length ? past.length : 0)
            if (past.length) d[i] = past.map(x => { const dd = new Date(x[0] + 'T00:00:00Z'); return ((dd.getUTCDay() + 6) % 7) * 2 + x[1] }).sort((a, b) => a - b)
        })
        return { id: t.id, name: t.name, x: t.x, y: t.y, inset: t.inset ? 1 : 0, op: t.sources > 0 ? 1 : 0, u: t.usable, s: t.sources, st: t.st, rf: t.refused, nr: t.noroute, cf: t.cf, n, d }
    })
    return { weeks: W.map(w => w.slice(5)), cur: W.indexOf(cur), today: TODAY, towns }
}
// coming up: items dated after today, this ISO week and next; the rest as a count
function comingUp() {
    const thisW = weekOf(TODAY), nd = new Date(TODAY + 'T00:00:00Z'); nd.setUTCDate(nd.getUTCDate() + 7); const nextW = weekOf(nd.toISOString().slice(0, 10))
    const all = []
    for (const t of M.towns) for (const w of M.weeks) for (const x of t.days[w] || []) if (x[0] > TODAY) all.push([x[0], t.id, x[3].map(i => M.topics[i])])
    all.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]))
    const shown = all.filter(x => [thisW, nextW].includes(weekOf(x[0])))
    return { shown, later: all.length - shown.length }
}
// a pick's link: https on the item's recorded source host (a leading www. may differ), tracking parameters stripped; anything else is left out (the title then shows as text)
const TRACK = /^(utm_|fbclid$|gclid$|mc_|igshid$|ref$|ref_src$|_hs|yclid$|msclkid$)/i
const bare = h => String(h).replace(/^www\./, '')
export function safeUrl(url, host) {
    try {
        const u = new URL(url); if (u.protocol !== 'https:' || bare(u.hostname) !== bare(host) || u.username || u.password) return null
        for (const k of [...u.searchParams.keys()]) if (TRACK.test(k)) u.searchParams.delete(k)
        u.hash = ''; return u.toString()
    } catch { return null }
}
const HOST = /^[a-z0-9.-]+\.[a-z]{2,}$/
const T = fs.readFileSync(new URL('../../../assets/aggregator/aggregator.tmpl', import.meta.url), 'utf8')
const part = n => (T.split(`<!-- part:${n} -->\n`)[1] || '').split('\n<!-- ')[0]
const item = n => (T.split(`<!-- item:${n} -->`)[1] || '').split('\n')[0]
const put = (t, v) => t.replace(/\{\{([a-z_]+)\}\}/g, (m, k) => v[k] ?? '')
const many = (n, list) => list.map(v => put(item(n), v)).join('')
function picksHtml() {
    const rows = many('pick', PICKS.picks.map(p => {
        const host = HOST.test(p.source || '') ? p.source : '', href = host ? safeUrl(p.url, host) : null
        const shown = p.title || p.our_line   // a pick without a title (an outlet-style source, cl-6.rights) shows our own line as the link text and nothing else
        return { title: href ? put(item('link'), { href: esc(href), text: esc(shown) }) : esc(shown), line: p.title ? esc(p.our_line) : '', source: esc(p.source_name),
            d: /^\d{4}-\d\d-\d\d$/.test(p.date) ? esc(p.date) : '', ds: /^\d{4}-\d\d-\d\d$/.test(p.date) ? esc(dshort(p.date)) : '', town: esc(LABEL[p.town] || ''),
            credit: p.credit && HOST.test(p.credit) ? put(item('credit'), { c: esc(p.credit) }) : '' }
    }))
    return put(part('picks'), { count: PICKS.picks.length, rows })
}
const live = PICKS.findings.filter(f => !/^WITHDRAWN/.test(f.status || ''))   // a finding the Editor withdrew (it has a status) is not shown
const NUMW = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const findingsHtml = () => put(part('findings'), { n: NUMW[live.length] || String(live.length), rows: many('found', live.map(f => ({ line: esc(f.line) }))) })
// the Editor ruled the 12 picks off the home (3 Dec): a title that is only a link out; they come back as links to our own pages
export function build() {
    const c = compact(), up = comingUp(), cur = c.cur
    const wkTot = i => c.towns.reduce((a, t) => a + t.n[i], 0)
    const what = t => t.st[cur] === 'i' ? t.n[cur] + ' items' : t.st[cur] === 'n' ? 'no data this week' : t.st[cur] === 'b' ? 'before our sources reach' : t.op ? 'still to source' : 'official sources not tried yet'
    const thin = c.towns.filter(t => ['aveiro', 'braga', 'faro', 'loule'].includes(t.id)).map(t => `${esc(t.name)} (${t.u} of ${t.s} sources usable; ${t.rf} refused us, ${t.nr} no route)`).join('; ')
    return put(part('page'), { video: esc(VIDEO_ID), weeklabel: esc(M.current_week.replace('-', ' ')), weektotal: wkTot(cur), generated: esc(PROV.index_generated.slice(0, 16).replace('T', ' ')), commit: esc(PROV.editor_commit),
        bars: many('bar', c.weeks.slice(-10).map(w => ({ w: esc(w) }))), max: cur, nojs: many('nojs', c.towns.map(t => ({ name: esc(t.name), what: what(t) }))),
        coming: up.shown.length || up.later ? many('cu', up.shown.map(([d, t, tp]) => ({ d: esc(d), ds: esc(dshort(d)), town: esc(LABEL[t]), topics: esc(tp.join(', ') || 'no topic') }))) + (up.later ? many('cunone', [{ what: `and ${up.later} later` }]) : '') : many('cunone', [{ what: 'nothing dated ahead in the data we hold' }]),
        newtowns: c.towns.filter(t => !t.op).map(t => esc(t.name)).join(', '), plannedtail: M.planned.length ? ` Planned, not yet tried: ${M.planned.map(esc).join(', ')}.` : '', refused: c.towns.reduce((a, t) => a + t.rf, 0), noroute: c.towns.reduce((a, t) => a + t.nr, 0), thin,
        picks: '', findings: live.length ? findingsHtml() : '', json: JSON.stringify(c).replace(/</g, '\\u003c') })
}

export function decorate(p) {
    if (p.rel !== 'index.html' || p.aggregator) return
    p.aggregator = true
    p.assets = { ...(p.assets || {}), css: [...((p.assets && p.assets.css) || []), 'assets/aggregator/aggregator.css'], js: [...((p.assets && p.assets.js) || []), 'assets/aggregator/aggregator.js'] }
}
export function validate(gate) {
    const out = [], sha = b => crypto.createHash('sha256').update(b).digest('hex')
    if (sha(rd('home-picks.json')) !== PICKS_SHA || PROV.home_picks_sha256 !== PICKS_SHA) out.push('aggregator: home-picks.json is not the file cl-6.security passed (Editor 47069f4); a new file needs its byte check and this hash')
    if (sha(fs.readFileSync(new URL('../../../assets/aggregator/poster.jpg', import.meta.url))) !== POSTER_SHA) out.push('aggregator: assets/aggregator/poster.jpg is not the poster whose sha256 was recorded')
    if (!/^[A-Za-z0-9_-]{11}$/.test(VIDEO_ID)) out.push('aggregator: the video id is not 11 characters of [A-Za-z0-9_-]')
    for (const t of M.towns) if (!TOWN_IDS.has(t.id)) out.push('aggregator: unknown place id ' + t.id)
    for (const p of PICKS.picks) { const h = HOST.test(p.source || '') ? p.source : '', u = h && safeUrl(p.url, h); if (!u) out.push(`aggregator: pick "${String(p.title).slice(0, 40)}" has no https link on its source host`); if (!LABEL[p.town]) out.push('aggregator: pick with an unknown place ' + p.town) }
    const home = gate.text('index.html')
    if (/<iframe\b/i.test(home)) out.push('aggregator: the home carries an iframe in its HTML (the one frame is made on a tap, by the page script)')
    if (!/data-player="youtube-nocookie"/.test(home) || !/<meta name="page-free"/.test(home)) out.push('aggregator: the home must carry the data-player marker and be a never-charged page (cl-6.security, 2 Dec)')
    // the page script's one frame: cl-6.security's terms (28 Nov policy, applied 3 Dec at Dinis's word): a constant host, a validated id, YouTube's own origin (cross-origin to ours), no autoplay, no API, no listener
    const js = fs.readFileSync(new URL('../../../assets/aggregator/aggregator.js', import.meta.url), 'utf8')
    const once = (re, what) => { if ((js.match(re) || []).length !== 1) out.push(`aggregator.js: ${what} must appear exactly once`) }
    once(/createElement\('iframe'\)/g, "the frame (createElement('iframe'))"); once(/https:\/\/www\.youtube-nocookie\.com\/embed\/' \+ vid \+ '\?rel=0'/g, 'the embed URL (youtube-nocookie, id, rel=0 only)')
    once(/setAttribute\('sandbox', 'allow-scripts allow-same-origin allow-presentation allow-popups'\)/g, "sandbox 'allow-scripts allow-same-origin allow-presentation allow-popups' (youtube-nocookie's own origin, never ours)"); once(/setAttribute\('referrerpolicy', 'strict-origin-when-cross-origin'\)/g, 'the referrer policy')
    once(/setAttribute\('allow', 'encrypted-media; picture-in-picture; fullscreen'\)/g, 'the allow list'); once(/\^\[A-Za-z0-9_-\]\{11\}\$/g, 'the id check')
    for (const bad of [ 'allow-top-navigation', 'autoplay', 'postMessage', 'iframe_api', "addEventListener('message'", 'onmessage', 'localStorage', 'sessionStorage', 'document.cookie', 'fetch(', 'XMLHttpRequest']) if (js.includes(bad)) out.push(`aggregator.js must not contain ${bad}`)
    return out
}
