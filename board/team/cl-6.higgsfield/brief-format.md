# The brief for a clip

One file per clip in `briefs/`, named `YYYY-MM-DD-<newsreel-no>-<slug>.md`. Nothing is generated from a brief that is not complete. The shape follows account C's eight-part prompt (the newsreel brief v2.1) with the header and gates PrompTugal needs.

## Header (a table)

| Field | What goes in it |
|---|---|
| id | `NR2-01`, `NR2-02`... (newsreel number, then a count) |
| for | the film and the shot it serves, with the page URL |
| story | the signed article it comes from: slug, story id, date, signature file (`articles/<slug>.md.sig`) |
| use | `plate`, `texture`, `storyboard`, `poster`, `clip` (a presenter is a separate brief and internal only) |
| what it says with no words | one sentence |
| format | aspect, length, frame rate; vertical 9:16 first, landscape later |
| model and route | the model, whether it takes subscription credits or the API balance, still first then motion |
| reference stills | up to three that we own (not another publisher's), with their licence |
| quote | credits for the still, for the clip, for one redo; the total ceiling |
| gates | key given, limit set, account named (yes/no each, with the date of Dinis's word); lead's yes on this brief |
| shown publicly | no (internal) or yes, only after the owner's signed review of the exact version |
| made by AI label | where it sits in the frame and the caption |

## The eight parts of the prompt (written out in full before a credit is spent)

1. **Shot and lens.** Shot size, lens, aspect, length.
2. **What is in frame.** Invented subjects only; the reference still, if any, and what is taken from it (colour, pose, layout, never a face).
3. **Place, light and time.**
4. **Action, second by second.**
5. **Camera move.**
6. **Framing.** Where the empty space is left for our lower third, headline and wordmark, which code draws.
7. **Mood and colour.** The palette named in hex where it must match the brand.
8. **Must NOT appear.** Always at least: readable text, letters, numbers, logos or brands; any real person's face or likeness; a real broadcaster's studio or graphics; flags or real landmarks unless the story names them and the owner agrees; extra fingers; particles or glow rings unless asked.

## Order of work for a clip

1. **Still first (S0).** Parts 1 to 3 and 6 to 8, alone, about 2 credits. Check it against the checklist. Stop here if it fails; nothing else is spent.
2. **Motion.** The kept still is the reference. One clip, as short as the model allows (5 s if offered).
3. **Judge** three frames or more, the whole clip once, and the loop point if it loops.
4. **Redo at most once** within the quoted ceiling; a second redo needs the lead's word.
5. **Deliver** to a vault, metadata stripped; a ledger line; the vault id and read key sealed to the lead.

## What the on-screen layer is (not generated)

For every clip: the headline, the figures, the source line ("Source: ..., read on <date>") and the "Made by AI" label are drawn by code by the newsreel cell on top of the clip. The brief lists them under "on-screen layer" so the empty space in part 6 is the right size. Every figure and name there comes from the signed article, not from the clip.
