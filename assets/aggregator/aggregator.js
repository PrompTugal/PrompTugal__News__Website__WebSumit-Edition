// The aggregator home's map, swarm, week bar, Play and video (H4). Reads the build's own data from #agg-data; makes no network request and stores nothing,
// except that a tap on "Play here" makes the one frame below. Text on the canvases is only our own labels. cl-6.dev@PrompTugal.dinis.
(function () {
  'use strict'
  var root = document.getElementById('agg'), dEl = document.getElementById('agg-data'); if (!root || !dEl) return
  var D; try { D = JSON.parse(dEl.textContent) } catch (e) { return }
  var PT = "M72.9,48.9L115.8,10.0L164.0,-12.4L193.8,62.6L263.7,62.6L283.7,43.2L352.7,48.6L385.9,125.4L330.9,167.0L329.7,286.6L310.6,309.0L305.8,381.6L254.7,394.0L302.0,486.2L269.2,586.8L310.1,632.3L293.9,674.0L250.0,731.7L259.8,782.3L212.1,822.0L149.9,800.4L89.1,817.2L107.0,697.3L95.8,603.2L43.1,588.9L14.6,530.8L23.9,430.7L71.1,374.9L79.6,312.8L104.3,220.6L101.9,155.8L78.0,100.7L72.9,48.9Z"
  var T = D.towns, CUR = D.cur, BARN = 10, B0 = CUR - BARN + 1
  var wk = CUR, fresh = false, prog = 1, playing = false, timer = 0
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  var $ = function (id) { return document.getElementById(id) }
  var cv = $('agg-cv'), cx = cv.getContext('2d'), sw = $('agg-sw')
  function n(t, i) { return t.n[i] || 0 }
  function tot(i) { return T.reduce(function (a, t) { return a + n(t, i) }, 0) }
  function state(t, i) { var s = t.st.charAt(i); return s === 'i' ? 'data' : s === 'n' ? 'none-week' : 'none-yet' }
  function before(t, i) { return t.st.charAt(i) === 'b' }
  var nums = PT.match(/-?\d+\.?\d*/g).map(Number), poly = []; for (var i = 0; i < nums.length; i += 2) poly.push([nums[i], nums[i + 1]])
  function inside(x, y) { var c = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i][0], b = poly[i][1], p = poly[j][0], q = poly[j][1]; if ((b > y) !== (q > y) && x < (p - a) * (y - b) / (q - b) + a) c = !c } return c }
  var land = []; for (var y = -20; y < 830; y += 11) for (var x = 20; x < 400; x += 11) if (inside(x, y)) land.push([x, y])
  // Madeira and the Azores: two framed insets east of the mainland, not to scale
  var INSETS = [['Azores', 300, 520, 100, 80], ['Madeira', 300, 640, 100, 80]]
  function insets(k) {
    var f = Math.max(k, .9); cx.strokeStyle = 'rgba(150,175,150,.5)'; cx.lineWidth = 1; cx.font = 9 * f + 'px "IBM Plex Mono",monospace'; cx.fillStyle = '#8fa08f'
    INSETS.forEach(function (b) { cx.strokeRect(b[1] * k, b[2] * k, b[3] * k, b[4] * k); cx.fillText(b[0], (b[1] + 4) * k, (b[2] + 11) * k) })
  }
  // open data: one node per ten organisations the town has in Wikidata (at most 40), the tech ones brighter; a ring outside the item dots
  function nodes(k) {
    var R = labelRects(k)
    T.forEach(function (t) {
      var n = Math.min(40, Math.ceil((t.o || 0) / 10)), tn = Math.min(n, Math.ceil((t.ot || 0) / 10))
      for (var i = 0; i < n; i++) {
        var a = i * 2.39996 + 1, r = 25 + 2.6 * Math.sqrt(i), x = (t.x + r * Math.cos(a)) * k, y = (t.y + r * Math.sin(a)) * k, tech = i < tn
        if (t.inset) { x = (t.x + (r - 12) * Math.cos(a)) * k; y = (t.y + (r - 12) * Math.sin(a)) * k }
        if (R.some(function (q) { return x > q[0] && x < q[2] && y > q[1] && y < q[3] })) continue   // never on a label's text
        cx.fillStyle = tech ? 'rgba(207,234,255,.95)' : 'rgba(127,196,255,.55)'; cx.beginPath(); cx.arc(x, y, (tech ? 2.1 : 1.6) * k, 0, 7); cx.fill()
      }
    })
  }
  function size() { var r = window.devicePixelRatio || 1, w = cv.clientWidth, h = w * 820 / 420; cv.width = w * r; cv.height = h * r; return [r, w / 420] }
  function base(k) { cx.fillStyle = '#10241a'; cx.fillRect(0, 0, cv.width, cv.height); cx.fillStyle = 'rgba(150,175,150,.28)'; land.forEach(function (p) { cx.beginPath(); cx.arc(p[0] * k, p[1] * k, 1.3 * k, 0, 7); cx.fill() }) }
  // where a town's label sits and what it says: shared by the labels and by the open-data nodes, which keep clear of the text
  function labelGeom(t, k) { var left = t.id === 'aveiro'; return { f: Math.max(k, .9), left: left, tx: (t.inset ? t.x - 46 : left ? t.x - 12 : t.x + 24) * k, ty: t.inset ? t.y + 12 : t.y } }
  function labelSub(t, s) { return s === 'data' ? '' : s === 'none-yet' ? (!t.op ? 'not tried yet' : before(t, wk) ? 'before our sources reach' : 'still to source') : 'none this week' }
  function label(k) {
    T.forEach(function (t) {
      var s = state(t, wk), g = labelGeom(t, k), f = g.f, sub = labelSub(t, s)
      cx.textAlign = g.left ? 'right' : 'left'
      cx.fillStyle = s === 'data' ? '#f6f3ec' : '#aeb8ae'; cx.font = (s === 'data' ? 600 : 400) + ' ' + 11 * f + 'px "IBM Plex Mono",monospace'; cx.fillText(t.name, g.tx, (g.ty + (s === 'data' || t.inset ? 4 : -1)) * k)
      if (sub) { cx.font = 10 * f + 'px "IBM Plex Mono",monospace'; cx.fillText(sub, g.tx, (g.ty + (t.inset ? 15 : 11)) * k) }
    })
    cx.textAlign = 'left'
  }
  // the label rectangles, in canvas pixels, with a small margin
  function labelRects(k) {
    return T.map(function (t) {
      var s = state(t, wk), g = labelGeom(t, k), f = g.f, sub = labelSub(t, s)
      cx.font = (s === 'data' ? 600 : 400) + ' ' + 11 * f + 'px "IBM Plex Mono",monospace'; var w = cx.measureText(t.name).width
      if (sub) { cx.font = 10 * f + 'px "IBM Plex Mono",monospace'; w = Math.max(w, cx.measureText(sub).width) }
      var x0 = g.left ? g.tx - w : g.tx, y0 = (g.ty + (s === 'data' || t.inset ? 4 : -1)) * k - 12 * f, y1 = (g.ty + (sub ? (t.inset ? 15 : 11) : (s === 'data' || t.inset ? 4 : -1))) * k + 4 * f
      return [x0 - 3, y0 - 2, x0 + w + 3, y1 + 2]
    })
  }
  // how many of the week's dots are shown: all of them, or those whose day has come while Play runs
  function shown(t, i, p) { var d = t.d[i] || []; if (p >= 1) return d.length; var day = Math.floor(p * 7); return d.filter(function (v) { return (v >> 1) <= day }).length }
  function dots(k, ph) {
    var pw = wk > 0 ? wk - 1 : -1
    T.forEach(function (t) {
      var s = state(t, wk), c = 2.7, nn = shown(t, wk, prog), pn = pw >= 0 ? n(t, pw) : 0
      if (s === 'none-yet') { cx.setLineDash([3 * k, 3 * k]); cx.strokeStyle = 'rgba(255,214,120,.9)'; cx.lineWidth = 1.5 * k; cx.beginPath(); cx.arc(t.x * k, t.y * k, 7 * k, 0, 7); cx.stroke(); cx.setLineDash([]); return }
      if (s === 'none-week') { cx.fillStyle = 'rgba(150,175,150,.55)'; cx.beginPath(); cx.arc(t.x * k, t.y * k, 2.4 * k, 0, 7); cx.fill() }
      if (!fresh && pn) for (var i = 0; i < pn; i++) { var a = i * 2.39996, r = c * Math.sqrt(i + .5); cx.strokeStyle = 'rgba(255,214,120,.4)'; cx.lineWidth = 1; cx.beginPath(); cx.arc((t.x + r * Math.cos(a)) * k, (t.y + r * Math.sin(a)) * k, 1.6 * k, 0, 7); cx.stroke() }
      cx.globalCompositeOperation = 'lighter'
      for (var j = 0; j < nn; j++) {
        var a2 = j * 2.39996, r2 = c * Math.sqrt(j + .5), x = (t.x + r2 * Math.cos(a2)) * k, y = (t.y + r2 * Math.sin(a2)) * k
        var d = (t.d[wk] || [])[j] >> 1, pop = playing && prog < 1 ? Math.max(0, 1 - (prog * 7 - d)) : 0
        var tw = reduce ? 1 : 1 + .25 * Math.sin(ph * 2 + j), rr = 4.5 * k * tw * (1 + pop * .8)
        var g = cx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,214,120,1)'); g.addColorStop(1, 'rgba(255,190,90,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, rr, 0, 7); cx.fill()
      }
      cx.globalCompositeOperation = 'source-over'
    })
  }
  var t0 = performance.now(), raf = 0
  function frame(now) { var rk = size(), k = rk[1] * rk[0]; cx.setTransform(1, 0, 0, 1, 0, 0); base(k); insets(k); nodes(k); dots(k, reduce ? 0 : (now - t0) / 1000); label(k); raf = 0; if (!reduce && !document.hidden) raf = requestAnimationFrame(frame) }
  function draw() { if (!raf) raf = requestAnimationFrame(frame) }
  // the beeswarm: the last ten weeks, a row per town
  function swarm() {
    var g = sw.getContext('2d'), r = window.devicePixelRatio || 1, w = sw.clientWidth || 300, left = w < 500 ? 58 : 78, ndays = BARN * 7, dw = (w - left - 4) / ndays, ink = '#e8eadf'
    var order = T.filter(function (t) { return t.op }).sort(function (a, b) { var f = function (t) { var s = 0; for (var i = B0; i <= CUR; i++) s += n(t, i); return s }; return f(b) - f(a) })
    var dr = Math.max(1.1, Math.min(1.9, dw * .38)), pitch = dr * 2 + .6
    var hs = order.map(function (t) { var m = 1, per = {}; for (var i = B0; i <= CUR; i++) (t.d[i] || []).forEach(function (v) { var key = i * 7 + (v >> 1); per[key] = (per[key] || 0) + 1; if (per[key] > m) m = per[key] }); return Math.max(22, Math.min(64, m * pitch + 10)) })
    var h = hs.reduce(function (a, b) { return a + b }, 0) + 26; sw.style.height = h + 'px'; sw.width = w * r; sw.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.font = '11px "IBM Plex Mono",monospace'
    for (var j = 0; j < BARN; j++) {
      var i = B0 + j, x0 = left + j * 7 * dw
      if (i === wk) { g.fillStyle = 'rgba(224,160,74,.22)'; g.fillRect(x0, 0, 7 * dw, h - 22) }
      if (i === CUR) { g.strokeStyle = '#e0a04a'; g.setLineDash([3, 3]); g.strokeRect(x0 + .5, .5, 7 * dw - 1, h - 23); g.setLineDash([]) }
      g.strokeStyle = 'rgba(232,234,223,.12)'; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0, h - 22); g.stroke()
      g.fillStyle = ink; g.globalAlpha = .7; g.textAlign = 'center'; g.fillText(D.weeks[i].slice(1) + (i === CUR ? '*' : ''), x0 + 3.5 * dw, h - 8); g.globalAlpha = 1
    }
    var y0 = 0
    order.forEach(function (t, q) {
      var rh = hs[q], bs = y0 + rh - 5
      g.save(); g.beginPath(); for (var j = 0; j < BARN; j++) { var c = t.st.charAt(B0 + j); if (c === 'b' || c === 's') g.rect(left + j * 7 * dw, y0, 7 * dw, rh) } g.clip()
      g.strokeStyle = 'rgba(232,234,223,.28)'; g.lineWidth = 1; for (var hx = left - rh; hx < w; hx += 6) { g.beginPath(); g.moveTo(hx, y0 + rh); g.lineTo(hx + rh, y0); g.stroke() } g.restore()
      g.fillStyle = ink; g.textAlign = 'left'; g.fillText(t.name, 2, y0 + rh / 2 + 4); g.globalAlpha = .15; g.fillRect(left, y0 + rh - .5, w - left, 1); g.globalAlpha = 1
      var stack = {}
      for (var j2 = 0; j2 < BARN; j2++) { var wi = B0 + j2; (t.d[wi] || []).forEach(function (v) {
        var day = v >> 1, key = j2 * 7 + day, qd = stack[key] = (stack[key] || 0) + 1, x = left + (key + .5) * dw, y = bs - dr - (qd - 1) * pitch
        var col = wi === CUR ? 'rgba(224,160,74,1)' : (wi === wk ? 'rgba(255,190,70,1)' : 'rgba(150,200,160,.9)')
        if (v & 1) { g.strokeStyle = col; g.lineWidth = 1; g.beginPath(); g.arc(x, y, dr * .85, 0, 7); g.stroke() } else { g.fillStyle = col; g.beginPath(); g.arc(x, y, dr, 0, 7); g.fill() } }) }
      y0 += rh
    })
    sw.onclick = function (e) { var rect = sw.getBoundingClientRect(), x = e.clientX - rect.left - left; if (x >= 0) { var j = Math.min(BARN - 1, Math.floor(x / (7 * dw))); stop(); fresh = false; go(B0 + j, 1) } }
  }
  var bars = [].slice.call(document.querySelectorAll('#agg-bar button'))
  function lab(i) { return 'W' + D.weeks[i].slice(1) }
  function ui() {
    var mx = Math.max.apply(null, [].concat(bars.map(function (b, j) { return tot(B0 + j) }), [1]))
    bars.forEach(function (b, j) { var i = B0 + j; b.querySelector('i').style.height = (tot(i) / mx * 100) + '%'; b.querySelector('span').textContent = D.weeks[i].slice(1) + ' ' + tot(i); b.classList.toggle('on', i === wk); b.classList.toggle('so', i === CUR); b.setAttribute('aria-pressed', i === wk ? 'true' : 'false') })
    $('agg-wtot').textContent = lab(wk) + (wk === CUR ? ' (in progress)' : '') + ': ' + tot(wk) + ' items'
    $('agg-range').value = wk; $('agg-scrubl').textContent = lab(wk)
    ;[].forEach.call(document.querySelectorAll('.agg-chip[data-f]'), function (c) { c.classList.toggle('on', (c.dataset.f === '1') === fresh) })
    var ranked = T.slice().sort(function (a, b) { return n(b, wk) - n(a, wk) }), pos = ranked.filter(function (t) { return n(t, wk) > 0 })
    var thr = pos.length ? n(pos[Math.min(2, pos.length - 1)], wk) : 0, top = pos.filter(function (t) { return n(t, wk) >= thr }).map(function (t) { return t.name + ' ' + n(t, wk) }).join(', ')
    var nw = T.filter(function (t) { return state(t, wk) === 'none-week' }).map(function (t) { return t.name }).join(', ') || 'none'
    var ny = T.filter(function (t) { return state(t, wk) === 'none-yet' }).map(function (t) { return t.name + (!t.op ? ' (official sources not tried)' : before(t, wk) ? ' (before our sources reach)' : '') }).join(', ') || 'none'
    var rd = $('agg-read'); rd.textContent = ''
    var b = document.createElement('b'); b.textContent = lab(wk) + (top ? ', most: ' + top + '.' : ': no items.'); rd.appendChild(b)
    var s1 = document.createElement('span'); s1.className = 'agg-mono'; s1.textContent = ' Items are what the town’s institutions published, counted, not read.'; rd.appendChild(s1); rd.appendChild(document.createElement('br'))
    var s2 = document.createElement('span'); s2.className = 'agg-mono'; s2.textContent = 'No data this week: ' + nw + '. No data yet: ' + ny + '.'; rd.appendChild(s2)
    var near = T.filter(function (t) { return ['aveiro', 'braga', 'faro', 'loule'].indexOf(t.id) >= 0 }).map(function (t) { return t.name + ' (' + t.u + ' of ' + t.s + ' sources usable; ' + t.rf + ' refused us, ' + t.nr + ' no route)' }).join('; ')
    var nr = $('agg-near'); nr.textContent = ''; var nb = document.createElement('b'); nb.textContent = 'Thin so far: '; nr.appendChild(nb); nr.appendChild(document.createTextNode(near + '.'))
    swarm(); draw()
  }
  function go(i, p) { wk = Math.max(0, Math.min(CUR, i)); prog = p == null ? 1 : p; ui() }
  function setPlayLabel(running) { var b = $('agg-play'); b.textContent = running ? '❚❚ Pause' : (reduce ? '▶ Next week' : '▶ Play'); b.setAttribute('aria-label', running ? 'Pause on the current week' : (reduce ? 'Next week' : 'Play: step week by week from week 1')) }
  function stop() { playing = false; clearInterval(timer); timer = 0; prog = 1; setPlayLabel(false) }
  // Play: W01 to the week in progress, about a second a week; each week's dots appear on their days. Under reduced motion it steps on click, with no timer.
  function play() {
    if (reduce) { fresh = false; go(wk >= CUR ? 0 : wk + 1, 1); return }
    if (playing) { stop(); ui(); return }
    fresh = false; playing = true; setPlayLabel(true); var start = wk >= CUR ? 0 : wk, step = 0, ticks = 7
    go(start, 0)
    timer = setInterval(function () {
      step++; var wi = start + Math.floor(step / ticks), p = (step % ticks) / ticks
      if (wi >= CUR) { stop(); go(CUR, 1); return }
      go(wi, p)
    }, 1000 / ticks)
  }
  bars.forEach(function (b, j) { b.onclick = function () { stop(); fresh = false; go(B0 + j, 1) } })
  ;[].forEach.call(document.querySelectorAll('.agg-chip[data-f]'), function (c) { c.onclick = function () { stop(); fresh = c.dataset.f === '1'; go(fresh ? CUR : wk, 1) } })
  $('agg-play').onclick = play
  $('agg-range').oninput = function () { stop(); fresh = false; go(+this.value, 1) }
  // the folds start closed on a phone and open on a wide screen
  if (matchMedia('(min-width: 900px)').matches) [].forEach.call(root.querySelectorAll('details.agg-fold'), function (d) { d.open = true })
  // the video: the poster and a link-out first, nothing requested. On a tap, one frame (cl-6.security's terms, 2 Dec): the youtube-nocookie host, a validated id, a sandbox that
  // lets it keep YouTube's own origin (never ours: the frame is cross-origin, so it cannot reach this page or its storage; Dinis, 3 Dec: the player must run), the referrer as cl-6.rights asked, rel=0 only, and nothing else from this script: no API, no listener.
  var vb = $('agg-vb'), vid = root.getAttribute('data-video') || ''
  if (vb && /^[A-Za-z0-9_-]{11}$/.test(vid)) vb.onclick = function () {
    var f = document.createElement('iframe')
    f.src = 'https://www.youtube-nocookie.com/embed/' + vid + '?rel=0'
    f.title = 'PrompTugal.news: Portugal, town by town (showreel)'
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation allow-popups'); f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin')
    f.setAttribute('allow', 'encrypted-media; picture-in-picture; fullscreen'); f.setAttribute('allowfullscreen', '')
    var p = $('agg-vp'); p.textContent = ''; p.className = 'agg-poster'; p.appendChild(f); vb.remove()
  }
  else if (vb) vb.remove()
  var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { swarm(); draw() }, 120) })
  document.addEventListener('visibilitychange', function () { if (!document.hidden) draw() })
  stop(); ui()
})()
