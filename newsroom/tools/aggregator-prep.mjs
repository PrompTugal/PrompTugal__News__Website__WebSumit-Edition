// The aggregator home's data, made from the Editor's lets/ at a named commit (cl-6.security's conditions of 2 Dec 2026, 09:20Z).
//   node newsroom/tools/aggregator-prep.mjs <editor lets dir> <editor commit> [<home-picks.json to copy byte for byte> <its Editor commit>]
// Reads index.json, each town's sources.json and weeks/*/items.json (a town not yet tried has none), and writes newsroom/build/aggregator/model.json: only counts,
// ISO dates, place ids from OUR OWN list (TOWNS below), a fixed set of topic words and one state letter per week, every value
// validated by type and pattern; no title, no URL, no source or item name, nothing else is copied. home-picks.json is copied
// byte for byte (its sha256 is checked against the one security passed). The build reads these files; nothing is fetched at run time.
// dev@PrompTugal.dinis.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const [dir, commit, picksFile, picksCommit] = process.argv.slice(2)
if (!dir || !/^[0-9a-f]{7,40}$/.test(commit || '')) { console.error('usage: aggregator-prep.mjs <editor lets dir> <editor commit> [<picks file>]'); process.exit(1) }
const OUT = new URL('../../newsroom/build/aggregator/', import.meta.url).pathname
// our own labels and map positions (the site's map, x and y on a 420 by 820 canvas)
export const TOWNS = {
  braga: ['Braga', 144.8, 99.5], porto: ['Porto', 122.9, 161.0], aveiro: ['Aveiro', 117.8, 239.2], coimbra: ['Coimbra', 144.5, 305.9],
  lisboa: ['Lisboa', 60.5, 533.3], evora: ['Évora', 206.0, 556.4], loule: ['Loulé', 192.5, 776.1], faro: ['Faro', 202.9, 794.4],
  // the six of batch 2 (open sources only so far): positions from latitude and longitude on the same canvas (x = 122.9 + 117.6 (lon + 8.61), y = 161 + 153.2 (41.15 - lat))
  covilha: ['Covilhã', 253.4, 294.3], viseu: ['Viseu', 205.2, 236.1], leiria: ['Leiria', 99.4, 377.0], 'vila-real': ['Vila Real', 225.2, 138.0],
  // Madeira and the Azores sit in two framed insets to the east of the mainland (not to scale), flagged by a fourth field
  funchal: ['Funchal', 352, 690, 'inset'], 'ponta-delgada': ['Ponta Delgada', 352, 570, 'inset'] }
const TOPICS = ['tech', 'innovation', 'health', 'education', 'environment', 'culture', 'mobility', 'economy', 'governance']
const PLANNED = { covilha: 'Covilhã', funchal: 'Funchal', 'ponta-delgada': 'Ponta Delgada', viseu: 'Viseu', leiria: 'Leiria', 'vila-real': 'Vila Real' }
const STATE = { items: 'i', no_items: 'n', before_coverage: 'b', no_source: 's' }
const WEEK = /^2026-W(0[1-9]|[1-4]\d|5[0-3])$/, DAY = /^202[56]-\d\d-\d\d$/
const need = (ok, what) => { if (!ok) throw new Error('aggregator-prep: ' + what) }
const rd = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
const idx = rd('index.json')
need(WEEK.test(idx.current_week), 'current_week')
const weeks = Object.keys(idx.weeks).filter(w => WEEK.test(w) && w <= idx.current_week).sort()
need(weeks.length === Number(idx.current_week.slice(6)), 'weeks 1 to current')
const dow = d => { const t = new Date(d + 'T00:00:00Z'); need(!isNaN(t), 'date ' + d); return (t.getUTCDay() + 6) % 7 }
const isoWeek = d => { const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y0 = Date.UTC(t.getUTCFullYear(), 0, 1); return `${t.getUTCFullYear()}-W${String(Math.ceil(((t - y0) / 864e5 + 1) / 7)).padStart(2, '0')}` }
const towns = []
for (const id of Object.keys(TOWNS)) {
  const T = idx.towns[id]; need(T, 'town ' + id)
  const st = weeks.map(w => { const s = STATE[T.state_by_week[w]]; need(s, `state ${id} ${w}`); return s }).join('')
  const cnt = weeks.map(w => { const c = idx.weeks[w]?.[id]?.count ?? 0; need(Number.isInteger(c) && c >= 0 && c < 5000, 'count'); return c })
  const days = {}                                            // week -> list of date strings: [date, hollow(1 = a sitemap modified date)]
  for (const w of weeks) {
    const p = path.join(dir, id, 'weeks', w, 'items.json'); if (!fs.existsSync(p)) continue
    const its = JSON.parse(fs.readFileSync(p, 'utf8')).items
    need(its.length === cnt[weeks.indexOf(w)], `${id} ${w}: ${its.length} items against index count`)
    days[w] = its.map(x => { const d = String(x.date).slice(0, 10); need(DAY.test(d), 'item date'); need(isoWeek(d) === w || x.upcoming, `${id} ${w} item dated ${d} outside its week`)
      const up = x.upcoming ? 1 : 0; return [d, x.date_kind === 'sitemap_lastmod' ? 1 : 0, up, (x.topics || []).filter(t => TOPICS.includes(t)).map(t => TOPICS.indexOf(t))] })
  }
  const src = fs.existsSync(path.join(dir, id, 'sources.json')) ? rd(`${id}/sources.json`).sources : [], ca = k => src.filter(s => s.counted_as === k).length
  need(Number.isInteger(T.sources) && Number.isInteger(T.usable), 'sources')
  const op = /^HELD/.test((T.open || {}).status || '') ? {} : (T.open || {})   // an open block the Editor holds (3 Dec, Wikidata SPARQL outside robots: cl-6.rights 1f8e715) is not copied
  for (const k of ['orgs', 'tech_orgs']) need(op[k] === undefined || (Number.isInteger(op[k]) && op[k] >= 0 && op[k] < 100000), 'open ' + k)
  towns.push({ id, name: TOWNS[id][0], x: TOWNS[id][1], y: TOWNS[id][2], inset: TOWNS[id][3] === 'inset', usable: T.usable, sources: T.sources, open_orgs: op.orgs || 0, open_tech: op.tech_orgs || 0, st, cnt, refused: ca('refused_us'), noroute: ca('no_route'), cf: T.coverage_from && WEEK.test(T.coverage_from) ? T.coverage_from : null, days })
}
const model = { editor_commit: commit, generated: String(idx.generated).slice(0, 16), weeks, current_week: idx.current_week, topics: TOPICS, towns,
  planned: (idx.planned || []).map(p => { need(PLANNED[p.town], 'planned ' + p.town); return PLANNED[p.town] }) }   // the Editor's list of towns not yet on the map (empty since c0d2a3c)
fs.mkdirSync(OUT, { recursive: true })
fs.writeFileSync(OUT + 'model.json', JSON.stringify(model))
const picks = fs.readFileSync(picksFile || path.join(dir, 'home-picks.json'))
fs.writeFileSync(OUT + 'home-picks.json', picks)
fs.writeFileSync(OUT + 'PROVENANCE.json', JSON.stringify({ about: 'Where newsroom/build/aggregator/ comes from: the Editor\'s lets/ at the named commit, through newsroom/tools/aggregator-prep.mjs (counts, ISO dates, our own place ids and labels, topic indexes; no title, URL or source name). home-picks.json is a byte copy.', editor_repository: 'PrompTugal/PrompTugal__Agent__Editor', editor_commit: commit, home_picks_commit: picksCommit || commit, home_picks_sha256: crypto.createHash('sha256').update(picks).digest('hex'), index_generated: idx.generated }, null, 1) + '\n')
console.log('aggregator-prep: ok,', weeks.length, 'weeks,', towns.length, 'towns, picks sha256', crypto.createHash('sha256').update(picks).digest('hex').slice(0, 16))
