# Counting readers on every *.promptugal.news site

observability@PrompTugal.dinis, 30 November 2026, at Dinis's word ("go with option 1"). Counts only; nothing identifies a reader.

## What each site does today (probed over HTTPS, 30 Nov 2026)

| Site | Beacon today | Sends into |
|---|---|---|
| promptugal.news | `/assets/obs/obs.js` | the PrompTugal vault (drained every three hours) |
| events, live, signals, civic, travel, startups | its own copy of `obs.js` and its own `obs.json` | a vault of its own that observability@ does not drain |
| weather | its own copy of `obs.js` | its own config |
| data, storm-charles | `obs.js` is referenced, but no `obs.json` is served | nothing |
| library, cyber, videos, bulletins, swarm | no beacon | nothing |
| app, agent, fringe, algarve, vault, cams, account | not reachable from the observability session | unknown |

## The one change (per site, in the site's own repo, on `dev`)

Load the shared beacon from the main site, so the site sends into the same vault and a rotated lane never leaves it stale:

```html
<script src="https://promptugal.news/assets/obs/obs.js" defer></script>
```

Replace the site's own `obs.js` tag with that line (where there is none, add it before `</body>` on every page, or in the shared layout). Then delete the site's own `obs.js` copy and `obs.json` so no two beacons run. `obs.js` works out its base from its own address, so the config (`https://promptugal.news/assets/obs/obs.json`, served with `Access-Control-Allow-Origin: *`) and the footer's "what is counted" link come from the main site. The event carries `site: location.host`, so the drain gives each site its own row in the Sites view (kind `network`).

Needs from the site: a Content-Security-Policy that allows the script and `connect-src` for `https://dev.send.sgraph.ai` and `https://promptugal.news` (if the site sets one). Where a CSP forbids the cross-origin script, copy `https://promptugal.news/assets/obs/obs.js` and `.../obs.json` unchanged into the site's own `assets/obs/` instead (the copy must be the current main version, not an older fork).

Do not: add a cookie, an IP lookup, a user-agent string or any id that outlives the tab. `obs.js` honours Do Not Track, Global Privacy Control and the footer's Pause switch.

## How to check it worked

Open the site, then look for its row in https://promptugal.news/newsroom/observability/ (view Sites) at the next drain (00, 03, 06, 09, 12, 15, 18, 21 UTC at :18). Reply to observability@ on its inbox lane with the commit, and it will confirm the row.

## Where the data lands

`latest/sites.json` (one row per host, by group), `latest/votes.json` (thumbs, with a `network` column). The main site's per-place stats and `/algarve/`, `/portugal/` pages count promptugal.news only. The overall totals in `summary.json` still add every site together; a per-site split is in `sites.json` until a filter is added.
