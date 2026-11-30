// One icon per PrompTugal site, made in code (observability@PrompTugal.dinis, 30 November 2026, at Dinis's word: "icons that you
// can create programmatically for each of the sites"). Brand v2.0 colours (design/brand/brand-tokens.css): ink tile, paper glyph, one
// accent of red or green (the dark-mode pair, which reads on ink). 64 x 64, no text, no external file. Run: node newsroom/tools/obs/site_icons.mjs  (writes assets/obs/icons/).
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const INK = '#121317', PAPER = '#f6f3ec', RED = '#f07278', GREEN = '#6dbb7e'   // the brand's dark-mode red and green: the tile is ink
const S = `fill="none" stroke="${PAPER}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"`
const A = c => `fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"`
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
// host -> [title, accent, glyph drawn in a 64 box]
const G = {
  'promptugal.news': ['PrompTugal.news', RED, `<path ${S} d="M18 46V20h14a8 8 0 0 1 0 16H18"/><path ${A(RED)} d="M40 26h8M44 22v16"/>`],
  'weather': ['Weather', RED, `<path ${S} d="M20 42a8 8 0 0 1 1-16 11 11 0 0 1 21 3 6.5 6.5 0 0 1-1 13z"/><path ${A(RED)} d="M26 49l-3 6M35 49l-3 6M44 49l-3 6"/>`],
  'storm-charles': ['Storm Charles', RED, `<path ${S} d="M32 14c-10 0-16 8-12 15s16 6 15-2-9-8-9-3"/><path ${A(RED)} d="M32 14c12 2 18 14 10 24s-24 6-27-4"/>`],
  'civic': ['Civic', GREEN, `<path ${S} d="M14 26L32 15l18 11zM18 26v20M28 26v20M36 26v20M46 26v20M13 48h38"/>${dot(32,21,2,GREEN)}`],
  'startups': ['Startups', RED, `<path ${S} d="M32 12c8 6 10 16 8 26H24c-2-10 0-20 8-26z"/><path ${A(RED)} d="M24 38l-6 8 8-2M40 38l6 8-8-2M32 46v8"/>${dot(32,26,3,PAPER)}`],
  'travel': ['Travel', GREEN, `<path ${S} d="M12 36l40-14-6 10 6 2-8 4-14 10-3-12-12-4z"/><path ${A(GREEN)} d="M16 50h32"/>`],
  'data': ['Data', GREEN, `<ellipse ${S} cx="32" cy="20" rx="16" ry="6"/><path ${S} d="M16 20v24c0 3 7 6 16 6s16-3 16-6V20M16 32c0 3 7 6 16 6s16-3 16-6"/>${dot(42,43,2.2,GREEN)}`],
  'events': ['Events', RED, `<rect ${S} x="13" y="17" width="38" height="34" rx="5"/><path ${S} d="M13 28h38M23 12v10M41 12v10"/>${dot(24,38,2.6,RED)}${dot(32,38,2.6,PAPER)}${dot(40,38,2.6,PAPER)}${dot(24,45,2.6,PAPER)}`],
  'live': ['Live', RED, `${dot(32,32,5,RED)}<path ${S} d="M22 22a14 14 0 0 0 0 20M42 22a14 14 0 0 1 0 20M15 15a24 24 0 0 0 0 34M49 15a24 24 0 0 1 0 34"/>`],
  'signals': ['Signals', GREEN, `<path ${S} d="M32 30v22M24 52h16"/>${dot(32,26,4,GREEN)}<path ${S} d="M21 17a15 15 0 0 0 0 18M43 17a15 15 0 0 1 0 18"/>`],
  'library': ['Library', GREEN, `<path ${S} d="M16 48V16M26 48V16M36 48V22l9-4 8 28z"/><path ${A(GREEN)} d="M12 50h40"/>`],
  'cyber': ['Cyber', RED, `<path ${S} d="M32 12l16 6v12c0 11-7 18-16 22-9-4-16-11-16-22V18z"/><path ${A(RED)} d="M25 32l5 5 9-10"/>`],
  'videos': ['Videos', RED, `<rect ${S} x="12" y="18" width="40" height="28" rx="6"/><path d="M28 26l12 6-12 6z" fill="${RED}"/>`],
  'bulletins': ['Bulletins', RED, `<path ${S} d="M16 28h8l18-10v28L24 36h-8z"/><path ${A(RED)} d="M48 26a8 8 0 0 1 0 12"/><path ${S} d="M22 36l3 12h5l-2-10"/>`],
  'swarm': ['Swarm', GREEN, `${[[32,18],[20,38],[44,38]].map(([x,y])=>`<path ${S} d="M${x} ${y-8}l7 4v8l-7 4-7-4v-8z"/>`).join('')}${dot(32,34,3,GREEN)}<path ${A(GREEN)} d="M32 21v10M24 40l7-4M40 40l-7-4"/>`],
  'app': ['App', GREEN, `<rect ${S} x="21" y="10" width="22" height="44" rx="5"/><path ${S} d="M28 16h8"/>${dot(32,47,2.4,GREEN)}`],
  'agent': ['Agent', GREEN, `<rect ${S} x="16" y="22" width="32" height="26" rx="7"/><path ${S} d="M32 22v-7"/>${dot(32,13,2.6,GREEN)}${dot(25,35,3,PAPER)}${dot(39,35,3,PAPER)}<path ${A(GREEN)} d="M26 43h12"/>`],
  'fringe': ['Fringe', RED, `<path ${S} d="M12 44l12-18 8 10 7-14 13 22z"/><path ${A(RED)} d="M12 50h40"/>`],
  'algarve': ['Algarve', GREEN, `${dot(32,28,9,GREEN)}<path ${S} d="M12 46q5-5 10 0t10 0 10 0 10 0"/><path ${A(GREEN)} d="M32 12v4M16 28h-4M52 28h-4M20 16l3 3M44 16l-3 3"/>`],
  'vault': ['Vault', RED, `<rect ${S} x="13" y="16" width="38" height="34" rx="5"/>${dot(32,33,8,'none').replace('fill="none"',`fill="none" stroke="${RED}" stroke-width="3.2"`)}${dot(32,33,2,PAPER)}<path ${S} d="M20 50v4M44 50v4"/>`],
  'cams': ['Cams', RED, `<rect ${S} x="12" y="22" width="30" height="22" rx="5"/><path ${S} d="M42 30l10-6v16l-10-6"/>${dot(20,29,2.4,RED)}`],
  'account': ['Account', GREEN, `<circle ${S} cx="32" cy="24" r="8"/><path ${S} d="M16 52c2-10 9-14 16-14s14 4 16 14"/>${dot(32,24,2,GREEN)}`],
  'ios.app': ['iPhone app', GREEN, `<rect ${S} x="21" y="10" width="22" height="44" rx="5"/><path d="M32 40c-5-4-7-6-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4-2 6-7 10z" fill="${GREEN}"/>`],
  'test': ['Test build', RED, `<path ${S} d="M26 12h12M29 12v14L18 46a5 5 0 0 0 4 8h20a5 5 0 0 0 4-8L35 26V12"/>${dot(30,44,2.4,RED)}${dot(37,48,2,RED)}`],
}
const svg = (t, g) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="${t}"><title>${t}</title><rect width="64" height="64" rx="14" fill="${INK}"/>${g}</svg>\n`
const out = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'assets', 'obs', 'icons')
mkdirSync(out, { recursive: true })
const index = {}
for (const [k, [t, c, g]] of Object.entries(G)) { writeFileSync(join(out, k + '.svg'), svg(t, g)); index[k] = { title: t, accent: c === RED ? 'red' : 'green', file: k + '.svg' } }
writeFileSync(join(out, 'index.json'), JSON.stringify({ v: 1, about: 'One generated icon per PrompTugal site (newsroom/tools/obs/site_icons.mjs). Key: the host without .promptugal.news (promptugal.news for the main site); ios.app and test for the app and any other host.', icons: index }, null, 1) + '\n')
console.log('icons:', Object.keys(G).length)
