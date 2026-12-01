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
    // "Your town": the list is in the page as JSON; the choice is kept in this browser only (localStorage, nothing sent) and shows our newest story for that town
    function town() {
        var box = document.querySelector('.fe-town'), data = box && box.querySelector('.fe-town-data'), body = box && box.querySelector('.fe-town-body'), list
        try { list = JSON.parse(data.textContent) } catch (e) { return }
        if (!list || !list.length) return
        var T = function (k) { return box.getAttribute('data-' + k) || '' }, KEY = 'pt-town', mine
        function get() { try { return localStorage.getItem(KEY) } catch (e) { return null } }
        function put(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY) } catch (e) { } }
        function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n }
        function fmt(d) { var t = Date.parse(d); return t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : '' }
        function btn(text, fn) { var b = el('button', 'fe-town-b', text); b.type = 'button'; b.addEventListener('click', fn); return b }
        function chooser() {
            body.textContent = ''
            var q = el('input', 'fe-town-q'); q.type = 'search'; q.placeholder = T('search'); q.setAttribute('aria-label', T('search'))
            var ul = el('ul', 'fe-town-l')
            function fill() { ul.textContent = ''; var v = q.value.trim().toLowerCase()
                list.filter(function (r) { return !v || r.name.toLowerCase().indexOf(v) >= 0 }).slice(0, 40).forEach(function (r) { var li = el('li'); li.appendChild(btn(r.name, function () { put(r.id); show() })); ul.appendChild(li) }) }
            q.addEventListener('input', fill); fill(); body.appendChild(q); body.appendChild(ul); q.focus()
        }
        function show() {
            var id = get(); mine = null; list.forEach(function (r) { if (r.id === id) mine = r })
            body.textContent = ''
            if (!mine) { body.appendChild(btn(T('choose'), chooser)); return }
            body.appendChild(el('h2', 'fe-town-h', T('label') + ': ' + mine.name))
            var p = el('p', 'fe-town-s')
            if (mine.a) { p.appendChild(document.createTextNode(T('newest') + ': ')); var a = el('a', null, mine.a.title); a.href = mine.a.href; p.appendChild(a); p.appendChild(document.createTextNode(' · ' + fmt(mine.a.date))) } else p.textContent = T('none').replace('{name}', mine.name)
            body.appendChild(p)
            body.appendChild(el('p', 'fe-town-c', T('count').replace('{n}', mine.n).replace('{m}', mine.m)))
            var row = el('p', 'fe-town-r'), o = el('a', null, T('open').replace('{name}', mine.name)); o.href = mine.path; row.appendChild(o)
            row.appendChild(btn(T('change'), chooser)); row.appendChild(btn(T('clear'), function () { put(null); show() })); body.appendChild(row)
            body.appendChild(el('p', 'fe-town-n', T('note')))
        }
        box.hidden = false; show()
    }
    // the interviews band (features/interviews.mjs) is in the page's body, which E's design hides: bring it into E,
    // right after the lead (sherpa@'s R5, 10 November: on a phone no reader saw either interview)
    function interviews() {
        var band = document.querySelector('.interviews-band'), lead = document.querySelector('.fe .fe-band')
        if (!band || !lead || lead.parentNode.querySelector(':scope > .fe-iv')) return
        var box = document.createElement('section'); box.className = 'fe-iv fe-w'; box.appendChild(band); lead.parentNode.insertBefore(box, lead.nextSibling)
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { ready(); interviews(); fresh(); town(); morning() }); else { ready(); interviews(); fresh(); town(); morning() }
})()
