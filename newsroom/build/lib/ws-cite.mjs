// What counts as a citation of a Web Summit attendee or session page, and the files no one reads as text (shared by the deploy list, features/served.mjs, and the ratchet, lib/ws-served.mjs).
// A citation is an address on Web Summit's host, any path (Dinis's 11 Nov rule covers websummit.com, its subdomains and the app, not only /attendees/ and /sessions/; cl-6.rights D24 and D25): websummit.com
// or websummit.net or a subdomain, followed by a path that starts with a letter or digit. A bare pointer may stay: Web Summit's programme page, its tickets page, its terms and its privacy policy, as
// the page itself (a trailing slash or a query is fine), never a path below it: /schedule/search/... and /schedule/date/... are session listings and count. The home page (the host with no path) may stay.
// A host that only contains the name (notwebsummit.com, websummit.com.evil.io) is not Web Summit; the bare name in a sentence is a mention and is not counted.
// the name of this definition: the baseline records the one it was made under, and a change of the definition is a change here, in reviewed code (newsroom/build/features/ws-citations.mjs)
export const RULE = 'whole-host-1'
export const POINTERS = ['schedule', 'tickets', 'terms-and-conditions', 'privacy-policy']
const HOST = String.raw`(?<![A-Za-z0-9.-])(?:[a-z0-9-]+\.)*websummit\.(?:com|net)\/`
const NOT_POINTER = String.raw`(?!(?:${POINTERS.join('|')})\/?(?![A-Za-z0-9\/_-]))`
export const CITE = new RegExp(HOST + NOT_POINTER + '[A-Za-z0-9]', 'gi')
// the whole address, to the first space or closing character: what the newsroom's commit feed rewrites
export const WS_ADDR = new RegExp(HOST + NOT_POINTER + String.raw`[A-Za-z0-9][^\s)'"\]>,]*`, 'gi')
export const BINARY = /\.(png|jpg|jpeg|gif|webp|ico|woff2?|zip|pdf|mp4|webm|mov|mp3|m4a|wasm)$/i
