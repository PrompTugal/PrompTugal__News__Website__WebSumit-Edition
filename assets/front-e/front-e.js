/* front-e.js: E, one of the home page's designs (Silvio's mock E; assets/design/ chooses between them). Once the page
 * is drawn: the countdown to Opening Night (gone after it), and Now and next drops what has ended. */
(function () {
    function pad(n) { return (n < 10 ? '0' : '') + n }
    function ready() {
        var cd = document.querySelector('.fe-cd'), at = cd && Date.parse(cd.getAttribute('data-at'))
        function tick() {
            var d = at - Date.now()
            if (!(d > 0)) { if (cd) cd.hidden = true; return false }
            var D = Math.floor(d / 864e5), H = Math.floor(d / 36e5) % 24, M = Math.floor(d / 6e4) % 60
            cd.querySelector('[data-cd]').textContent = D + 'd ' + H + 'h ' + pad(M) + 'm'
            return true
        }
        if (cd && tick()) setInterval(tick, 30000)
        // on a phone the figures beyond the first four sit behind "All figures" (designer@, 27 Nov); without script they stay open
        var af = document.querySelector('.fe-allfig'); if (af && window.matchMedia && window.matchMedia('(max-width: 760px)').matches) af.open = false
        var now = Date.now(), shown = 0
        document.querySelectorAll('.fe-nx li[data-end]').forEach(function (li) {
            var end = Date.parse(li.getAttribute('data-end'))
            if (end && end < now) li.remove(); else if (++shown > 6) li.remove()
        })
    }
    // the freshness line: within a day of the update the browser adds how long ago ("2 h ago"); older, the built date stays (a built page is served later, so no relative word is baked in)
    function fresh() {
        var t = document.querySelector('.fe-up'), at = t && Date.parse(t.getAttribute('datetime')), d = Date.now() - at
        if (!at || !(d >= 0 && d < 864e5)) return
        var m = Math.round(d / 6e4), s = m < 60 ? (m < 2 ? 'just now' : m + ' min ago') : Math.floor(m / 60) + ' h ago'
        t.insertAdjacentHTML('afterend', ' <small class="fe-ago">(' + s + ')</small>')
    }
    // the briefing as a band at the top of the morning (homepage review item 7): before 12:00 in Lisbon the 30-second briefing moves up under the lead on a phone; the page is built once and served all day, so the hour is read here
    function morning() {
        var brf = document.querySelector('.fe-brf'), h
        try { h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: 'numeric', hourCycle: 'h23' }).format(new Date()) } catch (e) { return }
        if (brf && h >= 0 && h < 12) brf.classList.add('is-morning')
    }
    // "Your town": a small control beside the date opens a search pop-up over every place; the choice is kept in this browser only (localStorage, nothing sent) and the card with our newest
    // story for that town sits after the lead (homepage review v5, N20). The list is in the page as inert JSON.
    function town() {
        var box = document.querySelector('.fe-town'), tools = document.querySelector('.emast .em-tools'), data = box && box.querySelector('.fe-town-data'), body = box && box.querySelector('.fe-town-body'), list, ctl
        if (!box || !tools || !data) return
        var fw = document.querySelector('.fe-fw'), trow = null
        if (fw) { trow = document.createElement('button'); trow.type = 'button'; trow.className = 'fe-town-row'; trow.hidden = true; fw.appendChild(trow) }   // at 361 px and below the pill leaves the masthead for this row under the chips (cl-6.designer v5)
        ctl = document.createElement('button'); ctl.type = 'button'; ctl.className = 'em-pill fe-town-ctl'; ctl.hidden = true; ctl.setAttribute('aria-haspopup', 'true'); ctl.setAttribute('aria-expanded', 'false'); tools.insertBefore(ctl, tools.firstChild)   // one more pill in the masthead's row, beside Search
        try { list = JSON.parse(data.textContent) } catch (e) { return }
        if (!list || !list.length) return
        var T = function (k) { return box.getAttribute('data-' + k) || '' }, KEY = 'pt-town', mine, pop
        function get() { try { return localStorage.getItem(KEY) } catch (e) { return null } }
        function put(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY) } catch (e) { } }
        function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n }
        function fmt(d) { var t = Date.parse(d); return t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : '' }
        function btn(text, fn) { var b = el('button', 'fe-town-b', text); b.type = 'button'; b.addEventListener('click', fn); return b }
        function close() { if (pop) { pop.hidden = true; ctl.setAttribute('aria-expanded', 'false') } }
        function chooser() {
            if (!pop) { pop = el('div', 'fe-town-pop'); pop.hidden = true; (ctl.closest('.emast') || document.body).appendChild(pop) }
            pop.textContent = ''
            var q = el('input', 'fe-town-q'); q.type = 'search'; q.placeholder = T('search'); q.setAttribute('aria-label', T('search'))
            var ul = el('ul', 'fe-town-l')
            function fill() { ul.textContent = ''; var v = q.value.trim().toLowerCase()
                list.filter(function (r) { return !v || r.name.toLowerCase().indexOf(v) >= 0 }).slice(0, 40).forEach(function (r) { var li = el('li'); li.appendChild(btn(r.name, function () { put(r.id); close(); show() })); ul.appendChild(li) }) }
            q.addEventListener('input', fill); fill(); pop.appendChild(q); pop.appendChild(ul)
            pop.hidden = false; ctl.setAttribute('aria-expanded', 'true'); q.focus()
        }
        var tick
        function clock(r) {
            var p = el('p', 'fe-town-t'); body.appendChild(p)
            function set() { try { p.textContent = T('clock').replace('{name}', r.name).replace('{zone}', r.tz).replace('{time}', new Intl.DateTimeFormat('en-GB', { timeZone: r.tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())) } catch (e) { p.hidden = true } }
            set(); if (tick) clearInterval(tick); tick = setInterval(set, 30000)
        }
        function show() {
            var id = get(); mine = null; list.forEach(function (r) { if (r.id === id) mine = r })
            ctl.textContent = ''; ctl.className = 'em-pill fe-town-ctl' + (mine ? ' is-set' : '')
            if (mine) ctl.textContent = mine.name   // a chosen town's name, cut to a short width by the stylesheet
            else { ctl.appendChild(el('span', 'fe-tl', T('label'))); ctl.appendChild(el('span', 'fe-ts', T('short'))) }   // "Your town", or "Town" where the masthead row is tight
            ctl.hidden = false
            if (trow) { trow.textContent = mine ? mine.name : T('choose'); trow.hidden = false }
            body.textContent = ''; box.hidden = false
            if (!mine) { body.appendChild(el('h2', 'fe-town-h', T('label'))); body.appendChild(el('p', 'fe-town-s', T('hint'))); body.appendChild(btn(T('pick'), chooser)); return }   // no town chosen: the card says what it is for and offers the chooser, nothing else (H2.6)
            body.appendChild(el('h2', 'fe-town-h', T('label') + ': ' + mine.name))
            var p = el('p', 'fe-town-s')
            if (mine.a) { p.appendChild(document.createTextNode(T('newest') + ': ')); var a = el('a', null, mine.a.title); a.href = mine.a.href; p.appendChild(a); p.appendChild(document.createTextNode(' \u00b7 ' + fmt(mine.a.date))) } else p.textContent = T('none').replace('{name}', mine.name)
            body.appendChild(p)
            body.appendChild(el('p', 'fe-town-c', T('count').replace('{n}', mine.n).replace('{m}', mine.m)))
            var row = el('p', 'fe-town-r'), o = el('a', null, T('open').replace('{name}', mine.name)); o.href = mine.path; row.appendChild(o)
            row.appendChild(btn(T('change'), chooser)); row.appendChild(btn(T('clear'), function () { put(null); show() })); body.appendChild(row)
            if (mine.tz) clock(mine)   // a town in another time zone shows its local time (London sprint, 1 Dec 2026)
            body.appendChild(el('p', 'fe-town-n', T('note')))
        }
        ctl.addEventListener('click', function () { if (pop && !pop.hidden) close(); else chooser() })
        if (trow) trow.addEventListener('click', function () { if (pop && !pop.hidden) close(); else chooser() })
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close() })
        show()
    }
    // the running-story chips are one row of whole chips; when more do not fit, a fade at the right edge says so (homepage review v5, N20)
    function more() {
        var r = document.querySelector('.fe-run'); if (r && r.scrollHeight > r.clientHeight + 2) r.classList.add('is-more')
    }
    // the interviews band (features/interviews.mjs) is in the page's body, which E's design hides: bring it into E,
    // right after the lead (sherpa@'s R5, 10 November: on a phone no reader saw either interview)
    function interviews() {
        var band = document.querySelector('.interviews-band'), lead = document.querySelector('.fe .fe-band')
        if (!band || !lead || lead.parentNode.querySelector(':scope > .fe-iv')) return
        var box = document.createElement('section'); box.className = 'fe-iv fe-w'; box.appendChild(band); lead.parentNode.insertBefore(box, lead.nextSibling)
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { ready(); fresh(); town(); morning(); more() }); else { ready(); fresh(); town(); morning(); more() }
})()
