/* London time on /london/: the clock in London, from the browser's own time zone data; nothing is sent anywhere. */
(function () {
  var el = document.querySelector('.ld-time')
  if (!el || !window.Intl || !Intl.DateTimeFormat) return
  function tick() {
    try {
      var now = new Date()
      var t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hour12: false }).format(now)
      var d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long', day: 'numeric', month: 'long' }).format(now)
      el.textContent = 'London · Europe/London, ' + t + ', ' + d
    } catch (e) {}
  }
  tick()
  setInterval(tick, 30000)
})()
