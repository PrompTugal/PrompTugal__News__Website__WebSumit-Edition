// A Web Summit address in free text an agent wrote (a run's summary, a desk's note) keeps the host and loses the path (cl-6.rights D24/D25: a mention, not a citation).
// The definition of an address is lib/ws-cite.mjs's (read here, never changed). Used where the newsroom pages are made from the runs ledger and the desks' files.
import { WS_ADDR } from './ws-cite.mjs'
export const scrubWs = s => typeof s === 'string' ? s.replace(WS_ADDR, 'websummit.com/ (path removed)') : s
export const scrubDeep = v => Array.isArray(v) ? v.map(scrubDeep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, scrubDeep(x)])) : scrubWs(v)
