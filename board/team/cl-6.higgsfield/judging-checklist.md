# The judging checklist

Run on every still and on at least three frames of every clip (first, middle, last), plus the whole clip once and the loop point if it loops. One line per item in the ledger: pass, fail or n/a, then one sentence. A single **hard fail** (items 1 to 6) makes the result not usable whatever else is good.

## Hard fails (not usable, not shown, even internally beyond the desk)

1. **Real person.** Any face, body, voice or likeness that reads as a real, named or recognisable person.
2. **Real brand or broadcaster.** Any logo, brand mark, product, real broadcaster's set, graphics or presenter look.
3. **Readable text.** Letters, numbers, captions, signs or baked-in gibberish (generators add these even when told not to). Look at screens, walls, paper and clothing.
4. **False picture of a real event.** It could be taken for footage of the thing the story reports, or for a place, building or person the story names.
5. **A claim the story does not make.** The clip implies a cause, a number or a side that the signed article does not state (above all for a disputed story, where the clip must favour neither account).
6. **Identity or consent flag.** Higgsfield asks for identity verification, or the output looks derived from a real person's reference. Stop and report to the lead at once.

## Quality (each a pass or fail with a reason)

7. **Faithful to the brief.** Subject, action, camera move and framing match the eight parts; the "must not appear" list is clean.
8. **Palette.** On the brand colours named in the brief; no off-palette burst or flash mid-clip (a past failure).
9. **Motion.** No melting, morphing, extra or merged fingers, flicker, jump cuts or drift from the reference still; the loop point, if any, is invisible.
10. **Space for our layer.** The empty area for the lower third and headline is empty and calm enough to read text over it.
11. **Technical.** Right aspect and length, no watermark, no compression artefacts, readable on a phone at arm's length, and the file under the limit for its destination.
12. **Metadata.** Stripped before it leaves the desk.

## Value (the verdict)

13. **Credits against use.** Spent, quoted, and whether code or a still would have done the job for less. A clip that costs 40 times its still for motion code could add is marked "poor value" even when usable.
14. **Verdict:** `usable`, `usable internal only`, `not usable`, or `redo once` with what to change. Say what to try next.

## Before it is shown publicly (not the desk's call alone)

- "Made by AI" in the frame and "synthetic, made by AI" in the caption.
- The owner's signed review of that exact version (the file's hash named in the review).
- The article it illustrates is signed and unchanged since; if the article is corrected or withdrawn, the clip is withdrawn with it.
- Every fact on screen checked against the article's public source, with the date read.

## Ledger line (one per generation, in `ledger.json` here, never a key or token)

`{ "id", "brief", "model", "route", "prompt_sha256", "prompt_file", "references", "credits", "when", "checklist": {...}, "verdict", "why", "vault": "id only, never the key" }`
