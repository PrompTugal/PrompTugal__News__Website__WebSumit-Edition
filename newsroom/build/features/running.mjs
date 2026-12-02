// The running stories' list pages (cl-6.designer's v5, N18: a chip shows a count only if it links a list of that many stories): running/<name>/index.html, one per set in
// desks/correspondent/front-page.json "running" (the correspondent's name and articles, never inferred). The titles and dates come from the articles' front matter in content/articles/,
// so the pages and the home's chips read one source at any phase; a withdrawn article, a "Withdrawn" stub and an unpublished one are left out.
import fs from 'node:fs'
import path from 'node:path'
import { isWithdrawnArticle } from '../lib/withdrawn.mjs'
export const order = 77

export const slugOfName = n => String(n || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
const field = (head, k) => { const m = new RegExp(`^${k}:\\s*(.*)$`, 'm').exec(head); return m ? m[1].trim().replace(/^["']|["']$/g, '') : '' }
const article = (root, slug) => {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(slug) || isWithdrawnArticle(slug)) return null
    let t; try { t = fs.readFileSync(path.join(root, 'content/articles', `${slug}.md`), 'utf8') } catch { return null }
    const head = (/^---\n([\s\S]*?)\n---/.exec(t) || [, ''])[1], title = field(head, 'title')
    return title && !/^withdrawn$/i.test(title) && field(head, 'status') === 'published' ? { slug, rel: `articles/${slug}.html`, title, date: field(head, 'date').slice(0, 10) } : null
}

// the sets with at least one published article, at most five, in the correspondent's order
export function runningSets(ctx) {
    let F = null; try { F = JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'desks/correspondent/front-page.json'), 'utf8')) } catch { return [] }
    const out = []
    for (const r of (Array.isArray(F && F.running) ? F.running : []).slice(0, 5)) {
        const name = String((r && r.name) || '').trim().slice(0, 40), slug = slugOfName(name)
        const arts = (Array.isArray(r && r.articles) ? r.articles : []).map(s => article(ctx.ROOT, String(s))).filter(Boolean)
        if (name && slug && arts.length) out.push({ name, slug, arts })
    }
    return out
}

// the list pages are linked only from the home's running-story chips; with the chips off the home (H2.6, "A plus freshness", 2 Dec 2026) a page would be an orphan, so none is built; set this to true when the chips return
export const CHIPS_ON_HOME = false
const clean = t => String(t || '').replace(/[\[\]]/g, '')
export function pages(ctx) {
    if (!CHIPS_ON_HOME) return []
    return runningSets(ctx).filter(s => s.arts.length > 1).map(s => {
        const rel = `running/${s.slug}/index.html`
        return { rel, type: 'site', section: 'news', title: `${s.name}: ${s.arts.length} stories`, summary: `Our stories on ${s.name}, newest first.`, crumbs: [],
            md: s.arts.map(a => `- [${clean(a.title)}](${ctx.link(rel, a.rel)}) · ${a.date}`).join('\n') }
    })
}
