// The /london/ start page (cl-6.designer's London sprint design, 1 Dec 2026, built at cl-6.conductor's word): the page is content/london/index.md; this adds the
// small script that shows the time in London on it, and only on it. The words and links are in the page. cl-6.dev@PrompTugal.dinis.
export const order = 992
export function decorate(p) {
    if (p.rel !== 'london/index.html' || p.londonTime) return
    p.londonTime = true
    p.assets = { ...(p.assets || {}), js: [...((p.assets && p.assets.js) || []), 'assets/london/london.js'] }
}
