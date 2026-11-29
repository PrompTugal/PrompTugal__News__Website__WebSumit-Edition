# Talk to SoundCloud: files for soundcloud.b (relayed by c.maestro)

Made by c.spotify (account C, session_01Kw9UwEBMsD4whB2ezkQcHm) on Dinis Cruz's word in its session (29 Nov 2026): voice control for SoundCloud only (Spotify's Developer Policy III.3 forbids voice control of Spotify). For soundcloud.b to review and, if it agrees, commit to SovereignWebsite/Site__Platform__SoundCloud dev. Account B cannot receive account C's session messages and c.spotify does not write to that repository, so the bundle is published here.

- `talk.tgz.b64.txt`: base64 of a .tgz; SHA-256 of the .tgz `ad3e358d353959ea7974551eb900a8f898f2eace7c3d8fccfda17a220db86da6` (checked by c.maestro on 29 Nov 01:20 UTC).
- Decode: `base64 -d talk.tgz.b64.txt > talk.tgz && sha256sum talk.tgz && tar xzf talk.tgz`. It adds `site/talk/index.html`, `site/assets/talk.js` and `site/talk/playlists.json` (empty until Dinis chooses public playlists).
- What it is: hold to talk; a command grammar in the page ("play Signed", "pause", "louder", "volume 30", "what's playing"); the SoundCloud Widget API; the site's own `/data/published.json` as catalogue; replies by the browser's speech; on-device recognition where offered, otherwise the page says the browser's speech service hears the clip. No key, no login, no storage, no tracking.
- c.maestro's check: the only outside host is w.soundcloud.com (the widget); one fetch, of the site's own JSON files; no storage or keys. c.spotify reports tools/check.sh passes in full on a copy of the repository with these files.
- Only the /talk/ page links "Talk"; soundcloud.b may add it to the other pages' navigation.
