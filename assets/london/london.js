/* The /london/ page: London time from the browser's own time zone data, and two live readings from data.promptugal.news (carbon intensity, the Thames),
 * each with its age and the credit line the data file carries; a feed that fails, or has no credit line, is left out. Only text is written (textContent). */
(function () {
  var el = document.querySelector('.ld-time')
  if (el && window.Intl && Intl.DateTimeFormat) {
    var tick = function () {
      try {
        var now = new Date()
        var t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hour12: false }).format(now)
        var d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long', day: 'numeric', month: 'long' }).format(now)
        el.textContent = 'London \u00b7 Europe/London, ' + t + ', ' + d
      } catch (e) {}
    }
    tick(); setInterval(tick, 30000)
  }

  var box = document.querySelector('.ld-sigs')
  if (!box || !window.fetch) return
  var API = 'https://data.promptugal.news/api/v1/'
  var INDEX = ['very low', 'low', 'moderate', 'high', 'very high']
  var num = function (v) { return typeof v === 'number' && isFinite(v) ? v : null }
  var ago = function (iso) {
    var ms = Date.parse(iso); if (!ms) return null
    var h = Math.max(0, Math.round((Date.now() - ms) / 36e5))
    return { old: h > 24, text: h < 1 ? 'read under an hour ago' : h < 48 ? 'read ' + h + ' h ago' : 'read ' + Math.round(h / 24) + ' days ago' }
  }
  var get = function (name) {
    var c = new AbortController(), t = setTimeout(function () { c.abort() }, 8000)
    return fetch(API + name + '/latest.json', { signal: c.signal }).then(function (r) { clearTimeout(t); return r.ok ? r.json() : null }).catch(function () { return null })
  }
  var carbon = function (d) {
    var n = d && d.now, v = n && num(n.forecast_gco2_kwh); if (v === null || INDEX.indexOf(n.index) < 0) return null
    return { line: 'Carbon intensity, London: ' + Math.round(v) + ' gCO2/kWh, ' + n.index, read: d.read_at, credit: d.attribution }
  }
  var tide = function (d) {
    var g = d && Array.isArray(d.gauges) ? (d.gauges.filter(function (x) { return x && x.name === 'Richmond' })[0] || d.gauges[0]) : null
    var m = g && g.latest && num(g.latest.m); if (m === null || typeof g.name !== 'string') return null
    var at = String(g.latest.at || '').slice(11, 16)
    return { line: 'Thames at ' + g.name.slice(0, 40) + ': ' + m.toFixed(1) + ' m' + (at ? ' at ' + at + ' UTC' : '') + ', as the Environment Agency publishes it', read: d.read_at, credit: d.attribution }
  }
  Promise.all([get('carbon-intensity-london'), get('ea-thames-tide')]).then(function (r) {
    var rows = [carbon(r[0]), tide(r[1])].filter(function (x) { return x && typeof x.credit === 'string' && x.credit && ago(x.read) })
    if (!rows.length) return
    var ul = document.createElement('ul'), credits = document.createElement('p')
    rows.forEach(function (x) {
      var a = ago(x.read), li = document.createElement('li'), s = document.createElement('small')
      li.textContent = x.line + ' '; s.textContent = '(' + a.text + ')'; if (a.old) li.className = 'ld-old'; li.appendChild(s); ul.appendChild(li)
    })
    credits.className = 'ld-credit'; credits.textContent = rows.map(function (x) { return x.credit.slice(0, 200) }).join(' \u00b7 ')
    box.textContent = ''; box.appendChild(ul); box.appendChild(credits)
  })
})()
