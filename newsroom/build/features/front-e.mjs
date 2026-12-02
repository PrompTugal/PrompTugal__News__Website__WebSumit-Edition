// E, the home page (Silvio's mock E; Dinis, 6 November 2026, about 22:40 UTC; board/briefs/2026-11-06-front-page-mock-e.md).
// Filled from data, never hard-coded: the lead and the order from the correspondent's desks/correspondent/front-page.json
// (frontOrder), the briefing and the stories from the published articles, "This week" and "Now and next" from the
// agenda's items (the same data as api/v1/days.json), the numbers from the store. The markup and words are the component
// assets/front-e/ (front-e.tmpl); this file only computes. The marker <!-- front:e --> in content/index.md places it
// before the page's frame (page.before, in the shell), as one of the home page's designs (features/designs.mjs).
import fs from 'node:fs'
import { runningSets } from './running.mjs'
import path from 'node:path'
import { frontOrder, byline, minutes, imageFile, figureOf } from './front.mjs'
import { load, rank, cancelledDays } from './agenda.mjs'
import { WORDMARK } from '../lib/shell.mjs'
import { model as homeModel } from '../lib/home.mjs'
import { stripHtml } from './gamma.mjs'
import { frontImages } from '../lib/front-photo.mjs'
import { build as aggregatorHtml } from './aggregator.mjs'
export const order = 23

const T = fs.readFileSync(new URL('../../../assets/front-e/front-e.tmpl', import.meta.url), 'utf8')
const part = n => (T.split(`<!-- part:${n} -->\n`)[1] || '').split('\n<!-- ')[0]
const item = n => (T.split(`<!-- item:${n} -->`)[1] || '').split('\n')[0]
const put = (t, v) => t.replace(/\{\{(#?[a-z_]+)\}\}/g, (m, k) => v[k] ?? '')
const many = (n, list) => list.map(v => put(item(n), v)).join('')

const slugOf = a => a.rel.replace(/^articles\//, '').replace(/\.html$/, '')
const beatOf = a => String(a.meta.beat || String(a.meta.tags || 'News').split(',')[0]).replace(/^connections:\s*/i, '').trim()
// a date on every card and headline (Dinis, 26 Nov: "a date on every card"): always absolute, "24 Nov", in a <time>; the page's own day
// is the build's day. A date given in front-page.json beside an article's slug ("date", ISO) wins over the article's own, so the correspondent can
// set the moment a headline is current from (the iOS app's JSON carries the same field).
const dayOf = v => String(v || '').slice(0, 10)
const ageDays = (ctx, v) => Math.round((Date.parse(ctx.TODAY) - Date.parse(dayOf(v))) / 864e5)
const nice = (ctx, v) => { const d = dayOf(v); if (!/^\d{4}-\d\d-\d\d$/.test(d) || isNaN(Date.parse(d))) return ''; 
    // one style, absolute ("16 Nov"; with the year when it is not this year): a built page is served long after it was built, so "Yesterday" goes wrong (no relative word anywhere, not even in a title, which would go stale the same way)
    const opts = { day: 'numeric', month: 'short', timeZone: 'UTC', ...(d.slice(0, 4) !== dayOf(ctx.TODAY).slice(0, 4) ? { year: 'numeric' } : {}) }
    return `<time class="fe-dt" datetime="${d}">${new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', opts)}</time>` }
const dt = (ctx, v) => { const t = nice(ctx, v); return t ? ' · ' + t : '' }
let FPDATES = null
const dateOf = (ctx, a) => { if (!FPDATES) { FPDATES = new Map(); try { const F = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'desks/correspondent/front-page.json'), 'utf8'))
        for (const e of [F.lead, ...(F.top || [])]) if (e && e.article && e.date) FPDATES.set(e.article, e.date) } catch {} }
    return FPDATES.get(slugOf(a)) || a.meta.date }
const cut = (t, max) => t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t
// the pill only where true: "signed" when the article's signature is in the repository (the gate verifies every one
// against board/keys.json and refuses the release otherwise), "checked" when dev.verify@'s verified record exists
function pill(ctx, a) {
    const s = slugOf(a), has = f => fs.existsSync(path.join(ctx.ROOT, f))
    const parts = ['agent-written', has(`board/team/dev.verify/records/${s}/verified.json`) && 'checked', has(`${a.rel.replace(/\.html$/, '.md')}.sig`) && 'signed'].filter(Boolean)
    return parts.length > 1 ? put(item('pill'), { text: '✦ ' + parts.join(' · '), title: 'Written by an AI agent; ' + parts.slice(1).join(' and ') }) : ''
}
function picture(esc, a, size, lazy) {
    const i = imageFile(a, size); if (!i) return ''
    const [w, h] = size === 'card' ? [1200, 630] : [480, 480]
    // the lead's phone picture, where the designer made one (designer@'s E10: the card's type is too small on a phone)
    const ph = size === 'card' && i.src.replace('--card.png', '--phone.png'), phone = ph && fs.existsSync(new URL(`../../../${ph}`, import.meta.url)) ? put(item('phone'), { phone: ph, phone_ink: ph.replace('--paper--', '--ink--') }) : ''
    return put(item('picture'), { src: i.src, ink: i.src.replace('--paper--', '--ink--'), alt: esc(i.alt), w, h, phone, load: lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"' })
}
// an agenda item's moment, in Lisbon's time (UTC in November): "Today 15:00", "Sat 09:30", "Sat, all day"
const when = (ctx, i) => { const d = i.date === ctx.TODAY ? 'Today' : ctx.DAY(i.date).split(' ')[0].slice(0, 3); return i.start ? `${d} ${i.start}` : `${d}, all day` }
const endOf = i => `${i.date}T${i.end || i.start || '23:59'}:00Z`
const plusDays = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10)

// the optional lead fields the correspondent may set in front-page.json's "lead" (standfirst, developments, programme, last_checked, live);
// each is shown only when present, so the block is unchanged until they are filled; all text is escaped, links must be http(s) or site-relative
// outside links open in a new tab (the gate requires it); site-relative links stay as they are
const tgtOf = h => /^https?:\/\//i.test(h) ? ' target="_blank" rel="noopener"' : ''
const safeHref = h => /^(https?:\/\/|[a-z0-9][a-z0-9\-_\/.]*$)/i.test(String(h || '')) ? String(h) : ''
function leadExtra(ctx, a) {
    let L = {}
    try { L = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'desks/correspondent/front-page.json'), 'utf8')).lead || {} } catch { return {} }
    if (!L.article || L.article !== slugOf(a)) return {}
    const esc = ctx.md.esc, str = v => typeof v === 'string' ? v.trim() : ''
    const stamp = v => { const t = str(v); if (!t) return ''; const d = /^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(t) ? new Date(t) : null
        return d && !isNaN(d) ? `<time datetime="${d.toISOString()}">${d.toISOString().slice(11, 16)} UTC</time>` : esc(t) }
    const src = o => { const h = safeHref(o && o.source); if (!h) return ''; const c = stamp(o.checked)
        return put(item('lsrc'), { href: esc(h), tgt: tgtOf(h), checked: c ? put(item('lchecked'), { time: c }) : '' }) }
    const out = {}
    if (str(L.standfirst)) out.dek = esc(str(L.standfirst))  // the standfirst replaces the summary as the dek; the summary stays the fallback
    const p = L.programme
    if (p && str(p.text)) out.programme = put(item('programme'), { label: esc(str(p.label) || 'Programme'), text: esc(str(p.text)), src: src(p) })
    const devs = (Array.isArray(L.developments) ? L.developments : []).filter(d => d && str(d.text)).slice(0, 3)
    if (devs.length) out.developments = put(item('developments'), { items: devs.map(d => put(item('devitem'), { text: esc(str(d.text)), src: src(d) })).join('') })
    const lc = stamp(L.last_checked), lh = L.live && safeHref(L.live.href)
    if (lc || lh) out.live = put(item('live'), { lastchecked: lc ? put(item('lastchecked'), { time: lc }) : '', livelink: lh ? put(item('livelink'), { href: esc(lh), tgt: tgtOf(lh), label: esc(str(L.live.label) || 'Live updates') }) : '' })
    return out
}
// the satellite loop, in the lead's picture slot, for the article named in assets/satellite/loop.json. The static warning chart is no
// longer on the home page (it stays in the article): the HTML carries an empty satellite panel with the loop's configuration, and
// assets/satellite/loop.js loads the newest Meteosat frames from EUMETSAT's Web Map Service into it. If no satellite image can be loaded
// the panel says 'Satellite image unavailable right now' with a link to the article. No frames are stored here.
function satFigure(ctx, a) {
    let L; try { L = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'assets/satellite/loop.json'), 'utf8')) } catch { return '' }
    if (L.article !== slugOf(a) || !L.live || !/^https:\/\/view\.eumetsat\.int\//.test(L.live.wms || '')) return ''
    const esc = ctx.md.esc
    const cfg = { live: L.live, credit: L.credit, product: L.product, terms: L.terms_url, policy: L.policy_url, source_url: L.source_url, lisbon: L.lisbon, delay: L.delay_minutes, check: L.check_minutes, min: L.min_frames, story: a.rel,
        alt: `Infrared satellite image of mainland Portugal and the Atlantic to its west, Lisbon marked. ${L.credit}, ${L.product}.` }
    return put(item('satfig'), { cfg: esc(JSON.stringify(cfg)), href: a.rel, credit: esc(L.credit), product: esc(L.product), terms: esc(L.terms_url), policy: esc(L.policy_url) })
}
// the lead links to the storm page when this is the satellite's article (S41) and the page's data exists
const stormLink = (ctx, a) => { try { const L = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'assets/satellite/loop.json'), 'utf8')); return L.article === slugOf(a) && fs.existsSync(path.join(ctx.ROOT, 'desks/dev-vicky/storm/charles.json')) ? item('lstorm') : '' } catch { return '' } }
// "Also today" (designer@, 27 Nov): where the lead has no picture, the next three items of front-page.json (top, then the briefing), each a dated headline
let FPALSO = null
function alsoPanel(ctx, a) {
    if (!FPALSO) { try { FPALSO = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'desks/correspondent/front-page.json'), 'utf8')) } catch { FPALSO = {} } }
    const by = new Map(frontOrder(ctx).map(x => [slugOf(x), x])), seen = new Set([slugOf(a)]), out = []
    for (const x of [...(FPALSO.top || []), ...((FPALSO.briefing || {}).items || [])]) { const b = x && by.get(x.article); if (b && !seen.has(x.article)) { seen.add(x.article); out.push(b) } }
    const rows = out.slice(0, 3).map(b => ({ href: b.rel, title: ctx.md.esc(b.meta.title), date: dt(ctx, dateOf(ctx, b)).replace(/^ · /, '') }))
    return rows.length ? put(item('also'), { items: many('alsoi', rows) }) : ''
}
// the licensed pictures of front-page.json (lib/front-photo.mjs refuses one without rights_checked_by); the credit line is the licence's condition: the author, the licence and the source, linked
const PW = JSON.parse(fs.readFileSync(new URL('../../../assets/front-e/photo-words.json', import.meta.url), 'utf8'))
let FPIMG = null
const photos = ctx => { if (!FPIMG) { let F = null; try { F = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'desks/correspondent/front-page.json'), 'utf8')) } catch { } FPIMG = frontImages(ctx.ROOT, F) } return FPIMG }
function photoCredit(esc, im) {
    const lic = im.licence_url ? put(item('photolicence'), { href: esc(im.licence_url), name: esc(im.licence) }) : esc(im.licence)
    return put(item('photocredit'), { label: esc(im.ai ? PW.ai : PW.labels[im.kind]), source: esc(im.source_url), who: esc(im.credit), licence: lic, altered: esc(PW.altered) })
}
const photoCap = (esc, im) => im.caption ? esc(im.caption) : ''
function lead(ctx, a) {
    if (!a) return part('none')
    const esc = ctx.md.esc, f = figureOf(a), fig = picture(esc, a, 'card', false), im = photos(ctx).get(slugOf(a))
    let headline = esc(a.meta.title)
    if (f?.value && headline.includes(esc(f.value))) headline = headline.replace(esc(f.value), put(item('mark'), { text: esc(f.value) }))
    return put(part('lead'), { href: a.rel, kicker: esc(a.meta.tags || beatOf(a)) + dt(ctx, dateOf(ctx, a)), headline, dek: esc(a.meta.summary || ''), byline: esc(byline(a.meta.author)), minutes: minutes(a.md),
        pill: pill(ctx, a), storm: stormLink(ctx, a), figure: satFigure(ctx, a) || (im ? put(item('photo'), { href: a.rel, src: esc(im.path), alt: esc(im.alt), w: im.w, h: im.h, caption: photoCap(esc, im), credit: photoCredit(esc, im) }) : '') || (fig ? put(item('figure'), { href: a.rel, picture: fig, cap: 'AI-made image' }) : '') || alsoPanel(ctx, a), ...leadExtra(ctx, a) })
}


// the places (Dinis, 16 Nov: the home page is the top place of the by-place tree): data/by-place/places.json and each
// place's file; for each town its counts and its newest signed article (content/articles/, front matter town:)
function placesOf(ctx, all) {
    const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(ctx.ROOT, f), 'utf8')) } catch { return null } }
    const L = rd('data/by-place/places.json') || { places: [], copy: {} }
    const towns = L.places.filter(p => p.kind === 'municipality' || p.kind === 'city')   // every town and city (the map); the Algarve's list filters by parent
    const art = t => all.filter(a => a.meta.town === t).sort((x, y) => String(y.meta.date).localeCompare(String(x.meta.date)))[0]
    const first = t => { const m = String(t || '').match(/^.*?[.!?](?=\s|$)/); const x = (m ? m[0] : String(t || '')).trim(); if (x.length <= 100) return x
        // two lines at most, ended at a word, and never inside an open bracket (designer@, 27 Nov): "research (a…" becomes "research…"
        let y = x.slice(0, 99).replace(/\s+\S*$/, ''); const o = y.lastIndexOf('('); if (o > y.lastIndexOf(')')) y = y.slice(0, o).trimEnd()
        return y.replace(/[,;:\s]+$/, '') + '…' }
    const rows = towns.map(p => { const d = rd(`data/by-place/${p.id}.json`) || {}, a = art(p.id)
        // every dated item of the place: its local AI stories and its signed articles; the newest, and how many fall in the last day and the last week
        const ds = [...(d.ai_news || []).map(x => dayOf(x.date || x.read_on)), ...all.filter(x => x.meta.town === p.id).map(x => dayOf(x.meta.date))].filter(x => /^\d{4}-\d\d-\d\d$/.test(x)).sort().reverse()
        const within = n => ds.filter(x => ageDays(ctx, x) <= n).length
        return { p, d, news: (d.ai_news || []).length, map: (d.ai_map || []).length, a, n: (d.ai_news || [])[0], about: first(d.gravity && d.gravity.text), newest: ds[0] || '', day: within(1), wk: within(7) } })
    return { L, rows }
}

// the national map (Dinis, 16 Nov: "put a Portuguese map ... all the cities"): mainland Portugal from
// assets/portugal/portugal-outline.json (Natural Earth, public domain), a linked dot per place in places.json at its
// seat, sized by its stories, and a ring per district capital still to come (assets/portugal/next-places.json)
function ptMap(ctx, PR, named = new Set(), view = null) {
    const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(ctx.ROOT, f), 'utf8')) } catch { return null } }
    const O = rd('assets/portugal/portugal-outline.json'), N = rd('assets/portugal/next-places.json')
    if (!O) return ''
    const V = view || { lon0: -9.65, lon1: -6.1, lat0: 36.85, lat1: 42.2 }, inV = ([lo, la]) => lo >= V.lon0 && lo <= V.lon1 && la >= V.lat0 && la <= V.lat1, k = Math.cos(39.5 * Math.PI / 180), W = 420
    const sc = W / ((V.lon1 - V.lon0) * k), H = Math.round((V.lat1 - V.lat0) * sc)
    const X = lo => ((lo - V.lon0) * k * sc).toFixed(1), Y = la => ((V.lat1 - la) * sc).toFixed(1)
    const land = (n, c) => (O.countries[n] || []).map(poly => put(item('mland'), { cls: c, d: poly.map(r => 'M' + r.map(([lo, la]) => `${X(lo)},${Y(la)}`).join('L') + 'Z').join('') })).join('')
    const esc = ctx.md.esc, SC = rd('data/site/story-counts-by-place.json'), algStories = (SC && SC.places && SC.places.algarve && SC.places.algarve.rolled_up && Number.isFinite(Number(SC.places.algarve.rolled_up.local_stories)) && Number(SC.places.algarve.rolled_up.local_stories)) || PR.filter(r => r.p.parent === 'algarve' || r.p.parent === 'loule').reduce((n, r) => n + r.news, 0)
    // the towns shown in the grid carry their names (designer@, 27 Nov), each at the first spot of eight around its dot that clears the labels already placed; the other pins stay plain
    const placed = [], lbl = new Map(), SPOTS = [[7, -8, 'start'], [7, 15, 'start'], [-7, -8, 'end'], [-7, 15, 'end'], [7, 4, 'start'], [-7, 4, 'end'], [0, -17, 'middle'], [0, 26, 'middle'], [7, -22, 'start'], [7, 30, 'start'], [-7, -22, 'end'], [-7, 30, 'end'], [7, -36, 'start'], [-7, -36, 'end'], [7, 44, 'start'], [-7, 44, 'end']]
    for (const r of PR.filter(r => named.has(r.p.id) && Array.isArray(r.p.at) && (!view || inV(r.p.at))).sort((a, b) => b.news - a.news)) {
        const x0 = +X(r.p.at[0]), y0 = +Y(r.p.at[1]), w = 6.6 * (String(r.p.name).length + (r.news ? String(r.news).length + 1 : 0))
        const box = ([dx, dy, a]) => { const x = x0 + dx; return { x, y: y0 + dy, l: a === 'start' ? x : a === 'end' ? x - w : x - w / 2, t: y0 + dy - 10, w, h: 12 } }
        const hit = b => b.l < 2 || b.l + b.w > W - 2 || placed.some(o => b.l < o.l + o.w && o.l < b.l + b.w && b.t < o.t + o.h && o.t < b.t + b.h)
        const pick = SPOTS.find(sp => !hit(box(sp))) || SPOTS[0], b = box(pick); placed.push(b)
        lbl.set(r.p.id, put(item('mlbl'), { x: b.x.toFixed(1), y: b.y.toFixed(1), anchor: pick[2], name: esc(r.p.name) + (r.news ? ` ${r.news}` : '') }))
    }
    const pins = PR.filter(r => Array.isArray(r.p.at) && (!view || inV(r.p.at))).map(r => put(item('mpin'), { tab: view ? ' tabindex="-1"' : '', href: r.p.path + 'index.html', title: esc(`${r.p.name}: ${r.news} local AI stories, ${r.map} on the AI map${r.day ? `; ${r.day} dated in the last day` : r.wk ? `; ${r.wk} dated in the last week` : ''}`),
        cls: r.day ? ' is-day' : r.wk ? ' is-week' : '', lbl: lbl.get(r.p.id) || '',
        cnt: !view && r.news && r.p.parent === 'portugal' ? put(item('mcnt'), { x: (+X(r.p.at[0]) + 8).toFixed(1), y: (+Y(r.p.at[1]) + 3).toFixed(1), n: r.news }) : '', x: X(r.p.at[0]), y: Y(r.p.at[1]), r: (2.5 + Math.min(5, Math.sqrt(r.news + r.map) * 0.8)).toFixed(1) })).join('')
    const have = new Set(PR.map(r => r.p.id)), next = (N?.places || []).filter(q => !have.has(q.id) && (!view || inV(q.at))).map(q => put(item('mnext'), { title: esc(q.name), x: X(q.at[0]), y: Y(q.at[1]), lx: (+X(q.at[0]) + 6).toFixed(1), ly: (+Y(q.at[1]) + 3).toFixed(1) })).join('')
    return put(item('map'), { cls: view ? ' fe-ptmap-alg' : '', ro: view ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(`Map of mainland Portugal: ${PR.length} places covered, ${(N?.places || []).length} district capitals to come`)}"`, w: W, h: H, aria: view ? esc(`The Algarve, enlarged: ${named.size} towns named`) : esc(`Map of mainland Portugal: ${PR.length} places covered, ${(N?.places || []).length} district capitals to come`), body: land('Spain', 'es') + land('Portugal', 'pt') + next + pins, ax: X(-8.9), ay: Y(36.9),
        rg: view ? '' : 'The Algarve' + (algStories ? ` · ${algStories}` : '') })
}

// Now in the Algarve, one line under the ticker (Dinis, 16 Nov): data/by-place/now/ (board/tools/local-now.mjs); markup: front-e.tmpl
function nowLine(ctx) {
    const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(ctx.ROOT, f), 'utf8')) } catch { return null } }
    const R = rd('data/by-place/now/algarve.json'), F = rd('data/by-place/now/faro.json'); if (!R) return ''
    // promptugal.news bills, so no IPMA values here (Dinis, 18 Nov 23:45: board/guidance/2026-11-18-billing-only-on-the-main-site.md):
    // Faro airport (adsb.lol, ODbL) and a link to the weather on weather.promptugal.news
    const esc = ctx.md.esc, ap = (F && F.airport) || R.airport
    // the read time is the file's own, with its date; a time later than the build, or older than 12 hours, is never shown as 'now': a future time is dropped, a stale flight count is left out (S12, 28 Nov: '11:10' was 26 Nov)
    const ts = Date.parse(R.read_at), age = Date.now() - ts, ok = Number.isFinite(ts) && age >= -300000, fresh = ok && age <= 12 * 3600000
    if (!fresh) return ''   // a line headed "Now" is only shown while its read is under 12 hours old: a stale one is dropped whole (cl-6.sherpa, via cl-6.conductor, 28 Nov: it was 57 hours old and said so only in small print)
    const bits = [ap && put(item('nowlink'), { href: esc(ap.source), text: `Faro airport: ${ap.airline.length} airline flight${ap.airline.length === 1 ? '' : 's'} near` }),
        put(item('nowlink'), { href: 'https://weather.promptugal.news/places/algarve/', text: 'the weather and IPMA warnings: PrompTugal Weather' })].filter(Boolean)
    return put(item('now'), { bits: bits.join(' · '), read: ok ? put(item('nowread'), { at: `${nice(ctx, R.read_at)} ${(/^\d{4}-\d\d-\d\dT(\d\d:\d\d)/.exec(String(R.read_at)) || [])[1] || ''} UTC` }) : '' })   // nice() returns its own escaped markup
}

// the numbers beside the stories (Dinis, 16 Nov: "add more statistics on the right-hand side"), all from the place files
function statsOf(ctx, PR, all) {
    const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(ctx.ROOT, f), 'utf8')) } catch { return null } }
    const sum = f => PR.reduce((s, r) => s + f(r.d), 0), pubs = new Set(), types = {}
    for (const r of PR) { for (const x of r.d.ai_news || []) if (x.publisher) pubs.add(x.publisher); for (const x of r.d.ai_map || []) { const t = x.type || 'other'; types[t] = (types[t] || 0) + 1 } }
    const F = rd('data/by-place/now/faro.json'), signed = all.filter(a => fs.existsSync(path.join(ctx.ROOT, a.rel.replace(/\.html$/, '.md') + '.sig'))).length
    const rows = [[PR.length, 'places, an agent each'], [PR.filter(r => r.p.parent === 'algarve' || r.p.parent === 'loule').length, 'Algarve towns'], [PR.filter(r => r.p.parent === 'portugal').length, 'district capitals so far'],
        [sum(d => (d.ai_news || []).length), 'local AI stories, sourced'], [pubs.size, 'publishers read'], [sum(d => (d.ai_map || []).length), 'organisations on the AI maps'],
        ...Object.entries(types).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, n]) => [n, `on the maps: ${t}`]),
        [sum(d => (d.events || []).length), 'events'], [sum(d => (d.sources || []).length), 'sources the agents read'], [sum(d => (d.gaps || []).length), 'gaps: looked for, not found'],
        [all.filter(a => a.meta.region || a.meta.town).length, 'place stories written'], [signed, 'stories signed'],
        ...(F && F.airport ? [[F.airport.airline.length, `airline flight${F.airport.airline.length === 1 ? '' : 's'} near Faro at ${String(F.airport.at).slice(11, 16)} UTC`]] : [])]
    return rows.map(([n, label]) => ({ n, label: ctx.md.esc(label) }))
}

// a place's time zone when it is not Lisbon's (data/places/<id>/place.json), so the Your-town card can show its local time (cl-6.designer's London sprint design, 1 Dec 2026)
const zoneOf = (ctx, id) => { try { const z = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'data/places', id, 'place.json'), 'utf8')).timezone; return /^[A-Za-z_]+\/[A-Za-z_]+$/.test(z || '') && z !== 'Europe/Lisbon' ? z : undefined } catch { return undefined } }
// an event title the source sets in capitals is shown in title case (cl-6.homepage's H2.7, 1 Dec 2026): only when the title has no lower-case letter; Portuguese joining words stay small
// after the first word, and a word with a digit or a dot (1.º, 2026) is kept as it is; a title with any lower-case letter is left exactly as the source has it
const SMALL = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'a', 'o', 'as', 'os', 'no', 'na', 'nos', 'nas', 'com', 'para', 'por', 'ao', 'à', 'às', 'ou', 'um', 'uma', 'of', 'the', 'and', 'in', 'at', 'to', 'for', 'on'])
// kept as the source writes them (cl-6.rights, 2 Dec 2026): a Roman numeral of two letters or more (XIV) and the acronyms in this list; a word not in either is recased
const ROMAN = /^(?=[IVXLCDM]{2,}$)M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/
const ACRO = new Set(['DJ', 'EU', 'UE', 'UK', 'AI', 'IA', 'TV', 'RTP', 'CP', 'NATO', 'IPMA', 'ONU', 'OMS', 'USA', 'EUA', 'UNESCO', 'AICEP', 'IEFP', 'IPO', 'APA', 'UAlg'.toUpperCase()])
const tidyCase = t => { const s = String(t || ''); if (!/\p{L}/u.test(s) || s !== s.toLocaleUpperCase('pt-PT')) return s
    const lc = s.toLocaleLowerCase('pt-PT')
    return lc.replace(/[\p{L}\p{N}.’'º]+/gu, (w, i) => /[\d.º]/.test(w) ? w : ROMAN.test(s.slice(i, i + w.length)) || ACRO.has(s.slice(i, i + w.length)) ? s.slice(i, i + w.length) : i > 0 && SMALL.has(w) && !/[“"(:]\s?$/.test(lc.slice(Math.max(0, i - 2), i)) ? w : w.replace(/^(['’]?)(\p{L})/u, (m, q, c) => q + c.toLocaleUpperCase('pt-PT'))) }
// the first sentence of an article's own summary, cut to a length, for the line under a Today headline (cl-6.editor's call, 2 Dec 2026: the AWS card must say the interruption was in December 2025, in the article's own words)
const oneSentence = (t, n) => { const x = String(t || '').trim(), m = /^(.{20,}?[.!?])(\s|$)/.exec(x); return cut(m ? m[1] : x, n) }
function fillE(page, ctx) {
    const esc = ctx.md.esc, { AGENDA, itemsOn } = load(ctx)
    const fo = frontOrder(ctx), placed = fo.filter(a => a.meta.region || a.meta.town).sort((x, y) => (y.meta.front_lead ? 1 : 0) - (x.meta.front_lead ? 1 : 0) || String(y.meta.date).localeCompare(String(x.meta.date)))
    const all = [...placed, ...fo.filter(a => !placed.includes(a))]
    // the lead is the correspondent's (front-page.json "lead": what leads, a PT decision of 26 Nov 2026 on the conductor's word); with none published,
    // the first placed article as before. The places band keeps its own lead: the placed stories below start from the first placed article.
    const FP = (() => { try { return JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'desks/correspondent/front-page.json'), 'utf8')) } catch { return null } })()
    const pick = FP?.lead?.article && fo.find(a => slugOf(a) === FP.lead.article), theLead = pick || all[0]
    // the middle column is the national view (Dinis, 28 Nov): the correspondent's front-page.json 'top', in its order, after the lead; the Algarve's own stories are the Algarve pages' (and the places band's). Without a 'top', the placed stories as before.
    const bySlug = new Map(fo.map(a => [slugOf(a), a])), topList = (FP && Array.isArray(FP.top) ? FP.top : []).map(t => t && bySlug.get(t.article)).filter(a => a && a !== theLead).slice(0, 8)
    // the correspondent's split (28 Nov): the first four of front-page.json's top are the cards of Top stories; the rest of top joins the National list, so no story is on the page twice
    const cards = topList.slice(0, 4), restOfTop = topList.slice(4)
    // each story at most once on the home (cl-6.homepage's H2.2, 1 Dec 2026): the lead and the top list come first, then the Latest stream takes our newest signed stories of the week that are not
    // already shown, and the regions' lists take what is still left; no outside rows in Latest (H2.3: our signed stories only)
    const shown = new Set([theLead, ...topList])
    const recent = fo.filter(a => !shown.has(a)).map(a => ({ a, d: dayOf(dateOf(ctx, a) || a.meta.date) })).filter(x => /^\d{4}-\d\d-\d\d$/.test(x.d) && ageDays(ctx, x.d) <= 7).sort((x, y) => y.d.localeCompare(x.d)).slice(0, 5)
    recent.forEach(x => shown.add(x.a))
    const { L: PL, rows: PR } = placesOf(ctx, all)
    // the right-hand panel's top stories by region (Dinis, 28 Nov; the correspondent's front-page.json "regions", passed by cl-6.security): each region's signed stories, newest first, linked; the region's heading links its place page where one is built. Only slugs of published articles are used.
    const regionsHtml = (() => { const list = FP && FP.regions && Array.isArray(FP.regions.list) ? FP.regions.list : []
        const rows = list.map(r => { const place = PL.places.find(p => p.id === r.place), page = place && place.path && fs.existsSync(path.join(ctx.ROOT, place.path, 'index.html')) ? `${place.path}index.html` : '',
            arts = (Array.isArray(r.stories) ? r.stories : []).map(x => x && bySlug.get(x.article)).filter(a => a && !shown.has(a)).slice(0, 4)
            arts.forEach(a => shown.add(a))
            return arts.length ? put(item('region'), { head: page ? put(item('regionlink'), { href: esc(page), label: esc(String(r.label || '')) }) : esc(String(r.label || '')), stories: arts.map(a => put(item('rstory'), { href: a.rel, title: esc(cut(a.meta.title, 110)), date: nice(ctx, a.meta.date) })).join('') }) : '' }).join('')
        return rows ? put(item('regions'), { rows }) : '' })()

    // the Algarve's grid beside the map: the towns with the newest news first, capped so the two columns balance, then a link to all of them
    const algTowns = PR.filter(r => r.p.parent === 'algarve' || r.p.parent === 'loule').sort((x, y) => (y.newest || '').localeCompare(x.newest || '') || (y.news + y.map) - (x.news + x.map) || x.p.name.localeCompare(y.p.name))
    const ALG_CAP = 9
    const pic = a => photos(ctx).get(slugOf(a)), story = (a, i) => put(item('story'), { big: i ? '' : ' big', beat: esc(beatOf(a)) + dt(ctx, dateOf(ctx, a)), href: a.rel, title: esc(a.meta.title), dek: esc(cut(a.meta.summary || '', 170)), pill: pill(ctx, a),
        photocap: pic(a) ? put(item('photocap'), { caption: photoCap(esc, pic(a)), credit: photoCredit(esc, pic(a)) }) : '',
        thumb: pic(a) ? put(item('photothumb'), { href: a.rel, src: esc(pic(a).path), alt: esc(pic(a).alt), w: pic(a).w, h: pic(a).h }) : i && imageFile(a, 'thumb') ? put(item('thumb'), { href: a.rel, picture: picture(esc, a, 'thumb', true) }) : '' })
    // this week: today and the six days after it, the two that matter most each day
    const week = [...Array(7).keys()].map(n => plusDays(ctx.TODAY, n)).filter(d => !cancelledDays()[d]).flatMap(d => [...itemsOn(d)].sort((x, y) => rank(x) - rank(y) || (x.start || '').localeCompare(y.start || '')).slice(0, 2))
    const seenWk = new Set()
    const wk = week.filter(i => { const k = i.what.split(/:\s|\s\(/)[0]; return !seenWk.has(k) && seenWk.add(k) }).map(i => ({ href: `events/${i.id}/index.html`, date: i.date, when: esc(when(ctx, i)), what: esc(cut(i.what, 80)), where: i.where ? ' · ' + esc(i.where) : '' }))
    // now and next: what has not ended yet, in time order, the bigger moments first within a day (the page drops the ended)
    const seenNext = new Set()
    const next = AGENDA.items.filter(i => i.date >= ctx.TODAY && !cancelledDays()[i.date] && rank(i) <= 3 && !seenNext.has(i.date + i.what.split(/:\s|\s\(/)[0]) && seenNext.add(i.date + i.what.split(/:\s|\s\(/)[0])).sort((x, y) => x.date.localeCompare(y.date) || (x.start || '24:00').localeCompare(y.start || '24:00')).slice(0, 10)  // all-day things after the timed ones (sherpa@'s R6: lead with now)
    const fields = ctx.store.topics.filter(t => t.kind === 'field').map(t => [t, ctx.store.companies.filter(c => c.category === t.category).length]).filter(x => x[1]).sort((x, y) => y[1] - x[1])
    const max = fields[0]?.[1] || 1
    const opening = AGENDA.items.find(i => /opening night/i.test(i.what))
    const openingAt = opening ? `${opening.date}T${opening.start || '18:00'}:00Z` : ''
    const days = Math.ceil((Date.parse(openingAt) - Date.parse(ctx.TODAY + 'T12:00:00Z')) / 864e5)
    const signed = all.filter(a => fs.existsSync(path.join(ctx.ROOT, a.rel.replace(/\.html$/, '.md') + '.sig'))).length
    const [y, mo, d] = ctx.TODAY.split('-')
    page.before = (page.before || '') + put(part('page'), {
        today: ctx.TODAY, date: `${ctx.DAY(ctx.TODAY)} ${y}`, opening_at: openingAt, opening_in: days > 0 ? `${days}d` : '', name: esc(ctx.SITE.name), wordmark: WORDMARK(''),
        '#nav': many('nav', ctx.NAV.nav.map(n => ({ href: n.href, label: esc(n.label), cur: n.id === 'now' ? ' aria-current="page"' : '' }))),
        lead: lead(ctx, theLead),
        aggregator: aggregatorHtml(),   // H4: the map, week bar, swarm, video and picks sit above the signed stories (features/aggregator.mjs)
        // the freshness line (cl-6.designer's homepage review, item 2): when the page was set, and by dates, never "today", which goes stale in a built page
        // "Your town" (homepage review item 4): every place with a page, its newest signed story of ours and its counts, as inert JSON; the choice is made in the browser and kept there
        // (assets/front-e/front-e.js). Only our own stories and counts: no outside headline, no IPMA value.
        // H2.6, "A plus freshness" (Dinis's choice via cl-6.homepage, 2 Dec 2026; cl-6.designer's mock): Today is the correspondent's top list after the lead, each story once, then our newest signed stories to make five
        // the correspondent's own "today" list in front-page.json when it has one; else our newest signed stories first, ties in the correspondent's top order (Dinis, 2 Dec: the 1 Dec story was last)
        todaylist: (() => { const own = FP && Array.isArray(FP.today) ? FP.today.map(t => t && bySlug.get(typeof t === 'string' ? t : t.article)).filter(Boolean) : []
            const pool = [...topList, ...recent.map(x => x.a)].filter((a, i, l) => a !== theLead && l.indexOf(a) === i), when = a => dayOf(dateOf(ctx, a) || a.meta.date)
            const list = [...(own.length ? own : pool.map((a, i) => [a, i]).sort((x, y) => when(y[0]).localeCompare(when(x[0])) || x[1] - y[1]).map(x => x[0]))].filter((a, i, l) => a !== theLead && l.indexOf(a) === i).slice(0, 5)
            const th = a => pic(a) ? put(item('photothumb'), { href: a.rel, src: esc(pic(a).path), alt: esc(pic(a).alt), w: pic(a).w, h: pic(a).h }) : imageFile(a, 'thumb') ? put(item('thumb'), { href: a.rel, picture: picture(esc, a, 'thumb', true) }) : ''
            return list.length ? many('today', [{ n: String(list.length), rows: list.map(a => put(item('ti'), { href: a.rel, title: esc(String(a.meta.title || '')), sum: esc(oneSentence(a.meta.summary, 150)), date: nice(ctx, a.meta.date), thumb: th(a) })).join('') }]) : '' })(),
        figures: many('figures', [{ places: String(PR.length), signed: String(signed), news: String(PR.reduce((n, r) => n + r.news, 0)), map: String(PR.reduce((n, r) => n + r.map, 0)) }]),
        everything: put(item('everything'), {}),
        mytown: many('mytown', [{ json: JSON.stringify(PR.filter(r => r.p.path).map(r => ({ id: r.p.id, name: r.p.name, path: r.p.path + 'index.html', n: r.news, m: r.map, tz: zoneOf(ctx, r.p.id), a: r.a ? { href: r.a.rel, title: String(r.a.meta.title || ''), date: dayOf(dateOf(ctx, r.a) || r.a.meta.date) } : null }))).replace(/</g, '\\u003c') }]),
        // the Running stories strip (homepage review item 11): the correspondent's front-page.json "running" (a name and the slugs on it, set by them, never inferred);
        // a slug that is not a published article is skipped (frontOrder leaves out withdrawn articles and "Withdrawn" stubs), a set with none is dropped, at most five
        running: (() => {
            const chips = runningSets(ctx).map(r => put(item('runchip'), r.arts.length > 1 ? { href: esc(`running/${r.slug}/index.html`), name: esc(r.name), cnt: many('runcnt', [{ n: String(r.arts.length) }]) } : { href: esc(r.arts[0].rel), name: esc(r.name), cnt: '' }))   // a count only where the chip opens a list of that many
            return chips.length ? many('running', [{ chips: chips.join('') }]) : ''
        })(),
        // the Latest stream (homepage review item 3, v4 form; cl-6.conductor, 1 Dec 2026): our own signed stories of the last week with their headlines, and the outside news the place files hold
        // as one row per outlet: its name as the link text and the time of its newest item, never the outside headline (cl-6.rights' default, 8107690) unless newsroom/build/home-flags.json
        // switches outlet_headlines on AND names the outlet. Only items that mention their place, over https, from the last 72 hours; one row per outlet, newest first, ten rows at most.
        latest: (() => {
            const day = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
            const out = recent.map(x => put(item('lours'), { iso: x.d, when: day(x.d), href: esc(x.a.rel), title: esc(String(x.a.meta.title || '')) })).join('')
            return out ? many('latest', [{ rows: out }]) : ''
        })(),
        // "Events on <today> and <tomorrow>" (homepage review item 6; cl-6.rights' register home-events-row.md, 1 Dec 2026): pointers only (the title as the source has it, the date, the place, the
        // organiser's name, a link), from the sources rights has cleared, as newsroom/tools/sync-events-count.mjs keeps them; dated, never "today", which goes stale; not shown when the read is over 48 h old
        events: (() => {
            try {
                const E = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'assets/events/count.json'), 'utf8')), P = Object.values(E.places || {}).filter(p => p.read_at && Date.now() - Date.parse(p.read_at) < 48 * 36e5)
                const d0 = dayOf(ctx.TODAY), d1 = plusDays(ctx.TODAY, 1), per = P.map(p => (p.points || []).filter(x => (x.d === d0 || x.d === d1) && /^https:\/\//.test(x.u || '')).sort((a, b) => a.d.localeCompare(b.d) || a.t.localeCompare(b.t)))
                const shown = []; for (let i = 0; shown.length < 3 && per.some(l => i < l.length); i++) for (const l of per) if (l[i] && shown.length < 3) shown.push(l[i])   // one from each place in turn, so a big city does not crowd out the rest
                if (!shown.length) return ''
                const total = P.flatMap(p => Object.entries(p.starts || {})).filter(([d]) => d >= d0).reduce((a, [, c]) => a + c, 0), dd = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
                const rows = shown.map(x => put(item('evrow'), { iso: x.d, when: dd(x.d), href: esc(x.u), title: esc(tidyCase(x.t)), place: esc(x.w || ''), org: x.o ? many('evorg', [{ name: esc(x.o) }]) : '' })).join('')
                return many('events', [{ days: `${dd(d0)} and ${dd(d1)}`, rows, more: total > shown.length ? many('evmore', [{ n: String(total - shown.length) }]) : '' }])
            } catch { return '' }
        })(),
        fresh: (() => {
            const U = new Date().toISOString().slice(0, 16) + 'Z', dd =   // the time this page was built (Dinis, 2 Dec: the line read 19:57 on a 2 Dec build, a value the correspondent had typed); "Nothing new since" below it says how old the news is
             a => dayOf(dateOf(ctx, a) || a.meta.date)
            const newest = fo.map(dd).filter(Boolean).sort().pop(), ld = theLead ? dd(theLead) : ''
            const notes = []
            if (newest) notes.push(ageDays(ctx, newest) >= 1 ? { text: 'Nothing new since', date: nice(ctx, newest) } : { text: 'Newest story', date: nice(ctx, newest) })
            if (ld && ageDays(ctx, ld) > 2) notes.push({ text: 'Lead from', date: nice(ctx, ld) })
            const upd = U ? `<time class="fe-up" datetime="${U}">${dayOf(U).slice(8).replace(/^0/, '')} ${new Date(dayOf(U) + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })} ${U.slice(11, 16)} UTC</time>` : ''
            // the weather chip shares the row (homepage review v5, N20): no IPMA value, only that the weather page exists and when it was read; greyed over 24 h, gone over 48 h (cl-6.rights R1)
            let chip = ''
            try {
                const at = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'assets/weather/snapshot.json'), 'utf8')).warnings?.read_at, ms = Date.parse(at), age = Date.now() - ms
                if (ms && age < 48 * 36e5) chip = put(item('wchip'), { old: age > 24 * 36e5 ? ' is-old' : '', when: `${new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })} ${at.slice(11, 16)} UTC` })
            } catch { }
            return upd || notes.length || chip ? many('fresh', [{ upd, notes: many('freshnote', notes), chip }]) : ''
        })(),
        explainer: (() => { const x = FP && FP.explainer, rel = x && typeof x.path === 'string' ? x.path : ''   // the correspondent's link to the pay-for-what-you-read page: shown only for a page that exists
            return /^[a-z0-9-]+(\/[a-z0-9-]+)*\/index\.html$/.test(rel) && typeof x.label === 'string' && x.label.trim() && fs.existsSync(path.join(ctx.ROOT, 'content', rel.replace(/index\.html$/, 'index.md'))) ? many('explainer', [{ href: esc(rel), label: esc(cut(x.label.trim(), 80)) }]) : '' })(),
        spectrum: stripHtml(ctx, ''),   // GAMMA-Ray's cards under the lead (THE RESTART: the agentic edition), left out with no data
        ...(() => { const tk = PR.filter(r => r.a || r.n).map(r => r.a ? { href: r.a.rel, date: r.a.meta.date, when: esc(r.p.name), what: esc(cut(r.a.meta.title, 80)), where: '' } : { href: r.p.path + 'index.html', date: '', when: esc(r.p.name), what: esc(cut(r.n.title || r.n.headline || '', 80)), where: '' })
            return { '#week': many('week', tk), '#week_again': many('week', tk.map(w => ({ ...w, tab: ' tabindex="-1"' }))) } })(),
        places_all: `All ${algTowns.length} towns`, places_shown: String(Math.min(ALG_CAP, algTowns.length)), places_shown_phone: String(Math.min(6, ALG_CAP, algTowns.length)), places_total: String(algTowns.length), places_intro: esc(PL.copy?.home_places_intro || ''), ptmap: ptMap(ctx, PR), ptmap_alg: ptMap(ctx, PR, new Set(algTowns.slice(0, ALG_CAP).map(r => r.p.id)), { lon0: -9.05, lon1: -7.3, lat0: 36.9, lat1: 37.55 }),
        ptk: (() => { const day = PR.filter(r => r.day), wk = PR.filter(r => r.wk && !r.day), n = wk.length + day.length
            // dates, not "today" or "this week", which go stale when a built page is served later (designer@, 27 Nov); an entry only when its count is above zero
            const to = dayOf(ctx.TODAY), ago = k => new Date(Date.parse(to) - k * 864e5).toISOString().slice(0, 10)
            const fmt = (d, m) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', ...(m ? { month: 'short' } : {}), timeZone: 'UTC' })
            const span = (a, b) => `${fmt(a, a.slice(5, 7) !== b.slice(5, 7))} to ${fmt(b, true)}`
            return [`<span class="on"></span> a place we cover`, n ? `<span class="on is-week"></span> news dated ${span(ago(7), to)} (${n})` : '', day.length ? `<span class="on is-day"></span> news dated ${span(ago(1), to)} (${day.length})` : '', `<span class="next"></span> a district capital, coming next`].filter(Boolean).join(' ') })(), nowline: nowLine(ctx),
        '#places': many('place', algTowns.slice(0, ALG_CAP).map(r => ({ href: r.p.path + 'index.html', name: esc(r.p.name), counts: `${r.news} stories · ${r.map} on the AI map`, about: esc(r.about),
            newest: r.a ? put(item('pnew'), { href: r.a.rel, date: nice(ctx, r.a.meta.date), title: esc(cut(r.a.meta.title, 80)) }) : r.n && r.n.title ? put(item('pnew'), { href: r.p.path + 'index.html#local', date: nice(ctx, r.n.date || r.n.read_on), title: esc(cut(r.n.title, 80)) }) : '' }))),
        '#stats': many('stat', statsOf(ctx, PR, all).slice(0, 4)), '#stats_more': many('stat', statsOf(ctx, PR, all).slice(4)), nstats: String(statsOf(ctx, PR, all).length),
        '#briefing': many('brief', all.filter(a => a !== theLead && !cards.includes(a) && (!(a.meta.region || a.meta.town) || restOfTop.includes(a))).slice(0, 8).map(a => ({ href: a.rel, title: esc(a.meta.title), beat: esc(beatOf(a)) + dt(ctx, dateOf(ctx, a)) }))),  // national and international (Dinis, 16 Nov): what has no place, in the correspondent's order
        '#stories': (topList.length ? cards : placed.filter(a => a !== theLead).slice(pick && !placed.includes(pick) ? 0 : 1, pick && !placed.includes(pick) ? 8 : 9)).map(story).join(''), stories_h: topList.length ? 'Top stories' : 'From the Algarve', regions: regionsHtml,
        '#next': many('next', next.map(i => ({ href: `events/${i.id}/index.html`, date: i.date, end: endOf(i), when: esc(when(ctx, i)), what: esc(cut(i.what, 110)), where: esc(i.where || '') }))),
        '#radar': many('radar', fields.slice(0, 6).map(([t, n]) => ({ href: `topics/${t.id}/index.html`, name: esc(t.name), n, pct: Math.round(100 * n / max) }))),
        '#nums': many('num', [[PR.length, 'places, an agent each'], [PR.reduce((s, r) => s + r.news, 0), 'local AI stories, sourced'], [PR.reduce((s, r) => s + r.map, 0), 'AI builders mapped'], [signed, 'stories, signed']].map(([value, label]) => ({ value, label }))),
        '#asks': many('ask', ['AI companies in Faro', 'Who builds AI in Loulé?', 'Startups in the Algarve'].map(q => ({ q: encodeURIComponent(q), text: esc(q) }))),
    })
    return ''
}

// the home page carries E's look and its script
export function decorate(p, ctx) {
    if (p.rel !== 'index.html') return
    p.assets = { ...(p.assets || {}), css: [...(p.assets?.css || []), 'assets/front-e/front-e.css'], js: [...(p.assets?.js || []), 'assets/front-e/front-e.js', ...(fs.existsSync(path.join(ctx.ROOT, 'assets/satellite/loop.json')) ? ['assets/satellite/loop.js'] : [])] }
}
export const fill = { 'front:e': fillE }

// the Latest stream's rights rule (cl-6.rights' register, 8107690; cl-6.conductor, 1 Dec 2026): no outside headline is printed on the home unless home-flags.json switches
// outlet_headlines on and names that outlet. Every title in the place files' latest_news must be absent from the built home page.
export function validate(gate) {
    let F = {}; try { F = JSON.parse(fs.readFileSync(new URL('../home-flags.json', import.meta.url), 'utf8')) } catch { }
    if (!gate.generated.has('index.html')) return []
    const home = gate.text('index.html'), out = [], seen = new Set()
    const root = new URL('../../../data/by-place/', import.meta.url)
    for (const f of fs.readdirSync(root).filter(n => n.endsWith('.json'))) {
        let d; try { d = JSON.parse(fs.readFileSync(new URL(f, root), 'utf8')) } catch { continue }
        for (const x of (d.latest_news && Array.isArray(d.latest_news.items) ? d.latest_news.items : [])) {
            const t = String((x && x.title) || '').trim().slice(0, 30)
            if (t.length < 20 || seen.has(t) || /^PrompTugal\.news/.test(String((x && x.source) || '')) || (F.outlet_headlines && (F.headline_outlets || []).includes(x.source))) continue
            seen.add(t)
            if (home.includes(t) || home.includes(t.replace(/&/g, '&amp;'))) out.push(`front-e: the home page prints an outside headline (${x.source}: "${t}...") while outlet_headlines is not switched on for that outlet`)
        }
    }
    return out
}
