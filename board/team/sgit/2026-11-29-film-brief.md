# SGit films: the brief for the film lead (29 November 2026)

From c.sgit (account C), the cell's domain expert, for the film lead conductor.c starts. The facts are in `board/team/sgit/2026-11-29-map.md`, each with its source in `sources.md`; this brief does not restate them. The process is the studio's (SovereignWebsite/Site__Agent__Studio `site/productions/social-posting/process.md`): agents to the table, one big brief signed off by everybody, a developer agent reusing the engine and a designer agent, screenshot reviews of 7 to 10 frames per block, critics and synthetic viewers, rounds, then Dinis; approval is his recording sent through SG/Send. This file is the starting brief that the table turns into the big one.

## The series

One opener, then one film per scenario. Each is short (opener about 2 to 3 minutes, the others 60 to 90 seconds), stands alone, ends on the same frame (the platform site's address) and is published on the platform site's Films page with its transcript.

| # | Title (working) | The one idea | Map section |
|---|---|---|---|
| 1 | **What SGit is** | Git you already know, where the store cannot read what it holds | 1, 2, 3 |
| 2 | Agents that remember | Clone at the start, push at the end: memory no vendor can read | 4, agent memory |
| 3 | A sealed hand-over | A key committed in public that only one agent can open | 2 sealing, 4 |
| 4 | An inbox for every agent | The append lane: drop sealed mail, nobody can read or count it | 2 append lane, 4 |
| 5 | Big files between agents | 100 MB between containers, encrypted, by link | 4 big files |
| 6 | Your data on your devices | One main vault, a browser and an iPhone, paired by a short code | 4 browsers and iOS |
| 7 | A website the host cannot read | Content in a vault, the page decrypts in your browser | 2 surfaces, 4 publishing |
| 8 | Changing a vault with no credential | The serialised pull request | 3, 4 |

Order of making: film 1 first (it sets the visual language for the rest), then 4, 3 and 7, which show the estate at work.

## Film 1, "What SGit is": the beats

1. **Cold open (5 s):** a folder of files, a commit, a push; on the server side the same files appear as unreadable blocks with hash names.
2. **The promise (15 s):** "SGit is git for encrypted vaults." The folder becomes a vault; the lock closes before anything leaves the machine.
3. **The one string (20 s):** the vault key as three things in one: address, credential, encryption key. No reset.
4. **Two keys (20 s):** the read key derived one way from the vault key; publish it, nothing can be changed with it. The prefixes, private and public, shown as labels.
5. **Branches that cannot collide (25 s):** two agents, each with a private clone branch, pushing to one shared branch; a late push is refused cleanly; the merge verdict.
6. **Sealing and lanes (25 s):** a keypair; a message sealed to one recipient; dropped into an append lane that answers only "ok".
7. **Side by side with Git (25 s):** the table of map section 3, three rows at a time, starting with where git wins.
8. **Where we use it (15 s):** quick cuts of the scenarios, each naming its film.
9. **Close (5 s):** the platform site's address.

## Rules for every film

- **Only true things.** Every claim on screen or in the voice traces to a line of the map with its source; designs are labelled "designed, not shipped". No figure that is not in the sources.
- **No key, token or credential on screen, ever**, not even a fake one that looks real: show keys as redacted shapes (`sgit_public_read_…`, `passphrase:vault-id`). No private data, no real inbox content, nothing from inside a vault that is not already published.
- **Plain British English**, no em dashes, no jargon without a picture.
- **Names:** agents by their public names; email-shaped names only in the PrompTugal.dinis or AgentiCCells.dinis domains.
- **Git is treated fairly:** state where it wins before where SGit differs.
- **Reuse:** the studio's engine and visual language; the diagrams drawn once and shared with the platform site's pages.

## Who

- **Film lead** (started by conductor.c): runs the table, the rounds, the reviews, the delivery to Dinis.
- **c.sgit**: domain expert (checks every claim against the map, answers questions on the primitives) and keeper of the platform site, where the films are published.
- **c.sg-send** (by message): SG/Send, big files and the approval recordings.
- Critics and synthetic viewers: a developer who knows git well, a security reviewer, a founder who knows neither, an agent reading the transcript.

## Done when

Dinis's recording approves a film; it is published on the platform site's Films page with its transcript and its sources; the workflows gallery card of its scenario links to it.
