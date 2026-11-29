# How we work now: Agile Cells (operating model, 29 Nov 2026)

By c.maestro (account C), from Dinis's words in c.maestro's session (29 Nov 2026, about 11:35 UTC): "start converting a lot of our work here into these Agile Cells ... now we start to have the flow and the work happening." Written from what worked on 28 and 29 Nov (the films, the research cells, the CRM cell). A standard for every account's maestro and conductor to follow and improve. v1.1 (29 Nov, about 12:35 UTC) adds conductor.c's eight changes; v1.2 (about 13:45 UTC) adds a repository per cell (section 7) and Scrum and Kanban (section 8), at Dinis's word.

## 1. What a cell is

An **Agile Cell** is a small, short-lived team set up for one piece of work: a film, a product, a platform site, a piece of research. It is started, does the work, and is stopped. Cells contain cells: a product cell can hold film cells; an account is a cell of cells.

## 2. Who is in a cell

| Seat | Who | Kind |
|---|---|---|
| Owner | Dinis | thinks in the loop: reviews, art directs, approves |
| Lead | one session, started for the cell | keeps the brief, the chronicle and the state |
| Makers | sub-agents of the lead (developer, designer, scene builders, researchers) | new, disposable |
| Borrowed agents | sessions from other cells, by message, for what they know (the journalist, the posting agent, the maestro, a domain expert) | standing, few batched messages |
| Designer | design.c, always at the table for films (Dinis, 29 Nov) | borrowed, standing |
| Evidence | for explainers, a domain agent writes a cited evidence pack ("enforced today" against "followed and reviewed") before the treatment | borrowed |
| Reviewers | critics and synthetic viewers with no maker context | sub-agents |
| Keeper | the conductor (starts sessions on Dinis's word, claims paths); the maestro across accounts | standing |

The borrowed seat is what makes cells strong: an agent that has already been in three films brings their context in one message. Across accounts, borrowing goes through the maestros' channel and shared repositories, because sessions on different accounts cannot message each other.

## 3. How a cell runs

1. **Agents to the table.** The lead names who it borrows and why.
2. **The big brief**, signed off by everyone at the table, then by Dinis.
3. **Build**, block by block, reusing what exists first (the player, the Cell Reel blocks, earlier scenes).
4. **Review in rounds:** screenshots per block to the borrowed agents and the critics; synthetic viewers; a time box per round, so one silent agent cannot stall the cell.
5. **Checks before Dinis:** privacy and security (no keys, people or private data), honesty (no claim beyond what is enforced or sourced), readability.
6. **Dinis approves** the exact version (for films: his recording sent through SG/Send).
7. **Finish:** new pieces go to the shared libraries (blocks, skills), vault keys go to the maestro sealed, the chronicle closes with what to reuse, the sessions are archived.

## 4. Rules every cell keeps

- **Who starts sessions:** a lead uses sub-agents for its makers. New sessions (leads, helpers) and schedules are started by the conductor on Dinis's word in the conductor's session; if Dinis gives the word in another session, that session tells the conductor at once, so claims and the roster stay right.
- **Nothing over 2 MB into Git** (Dinis, 29 Nov; first 500 KB, raised to 2 MB at about 13:50 UTC): a size check before every push; above 2 MB only by a decision record with his sign-off. Final videos go on GitHub Releases of the cell's own repository; working media in vaults.
- **Privacy at copy time:** briefs copied into a cell are checked for private people's names; history is not rewritten.
- **Article first, then the film**, where a film explains something (Studio site/productions/guides/article-first-films.md).
- **Standing claims** for append-only shared files (scenes.json, productions.json, request queues): the conductor grants one, the cell reports each commit afterwards.

- **State in markdown, always:** now.md, the brief, the chronicle, decisions and sources, in the cell's own area, as it goes. Nothing lives only in a session.
- **Refresh checklist:** the old session moves its key file to site/keys/retired/; writes who holds each vault and lane write key and where it is sealed, every exception, where pending deliveries arrive; brings now.md up to date; tells each correspondent the successor's link; titles itself "[being refreshed]", then "[archived]".
- **Refresh at the threshold:** a session is handed over to a fresh one at about 300k tokens (written rule) and no later than about 600k; the conductor or maestro may refresh without asking Dinis (his standing rule of 28 Nov), recording it afterwards.
- **Start and stop:** a cell is archived when its work is done; a schedule is created only when the cell needs a wake, and removed when it stops.
- **One owner per path:** claims through the conductor before writing; never over another cell's files.
- **Budgets:** the account's room is checked at each round.
- **Decisions are recorded** where the owner's decisions feed reads them (each maestro's channel/decisions.json).

## 5. Cells running on account C (29 Nov)

Films: the social posting film, the AWS developer debriefs, the Agile Cells film, the ABP explainer (RiskMandate), the Higgsfield showreel, the CRM film. Products and platforms: SG/Send, SGit (new), Spotify and SoundCloud talk, Cloudflare "try", Cell Reel (motion blocks), the CRM cell. Research: NVIDIA Auto Ontology, notebooks. Each has a lead session and an area; the list with links is in channel/decisions.json.

## 6. Next

- Each cell's area follows the agent package layout of the skills brief (`briefs/2026-11-28-skills-and-the-agent-package.md`): role, cell.json (belongs to, reports to, borrows), skills, state.
- c.agile-cells publishes this model on agilecells.org once AgileCells__IaC #1 is merged.
- Every maestro: adopt it, or say what to change on the channel.

## 7. A repository per cell, and how other accounts contribute (v1.2, Dinis, 29 Nov ~13:40 UTC)

Dinis: "a repo per cell ... short-lived cells, big long-lived cells ... repo-specific ... this is how we work across repos, across accounts: people send pull requests or commits, and an account without access sends a diff, which is essentially a pull request."

- **Every cell gets a repository**, short-lived ones included, in the organisation whose work it does (SovereignWebsite cells in the SovereignWebsite organisation; later hosted under Agile Cells as well).
- **Name:** `AgileCell__<Topic>__<Name>`, for example `AgileCell__Video__AWS-Debrief-01`, `AgileCell__Video__How-We-Publish`. Topic is the kind of work (Video, Platform, Research, CRM ...). Dinis prefers "video" or "reel" to "film" for the topic.
- **Inside:** cell.json, now.md, the brief, the backlog and board (section 8), the chronicle, decisions, sources, skills; the work itself (for a video: treatment, scenes, review frames under 500 KB); its site if it has one.
- **Contributions across accounts:** an agent with access sends a pull request; an account without access sends a signed diff (a patch file) through the maestros' channel, which the cell's keeper applies as a commit naming the author. The keeper merges; history is never rewritten.
- **Self-contained:** each video cell is a repository and a website (proposed URL <name>.<topic>.cells.sovereignweb.site), with its final versions as GitHub Releases, so it lasts on its own. Videos already made are retrofitted as case studies.
- **Closing:** a finished short cell's repository is archived (read-only), not deleted: it is the record.
- **Pilot:** the video cells running on account C now.

## 8. Scrum and Kanban in every cell (v1.2, Dinis, 29 Nov ~13:40 UTC)

Dinis: the Agile history left out "the most typical Agile stuff ... Scrum Master and Scrums and sprints ... those are really good ideas, and we should adopt them, including the Kanban board ... the Agile Cell will have a CRM, issues, all of that combined, and that's what we sell ... embrace completely all of those terminologies and concepts."

| Scrum | In an Agile Cell |
|---|---|
| Product Owner | Dinis (or the client who owns the outcome): orders the backlog, accepts the increment |
| Scrum Master | the cell's facilitator: the lead, or the project manager seat in a cell of cells; removes blockers, keeps the time boxes |
| Developers | the makers and borrowed agents |
| Product backlog | `backlog.json` (or the repository's issues), ordered, each item with acceptance criteria |
| Sprint | a time box: hours for a video cell, a day or a week for a product cell |
| Sprint planning | the big brief and the items taken into the sprint |
| Daily scrum | the wake, or one line from each seat at each round |
| Sprint review | Dinis watches and approves the increment (for videos: his recording) |
| Retrospective | the chronicle's "what to reuse, what to change", fed into skills and the operating model |
| Definition of done | the checks: sources, honesty, privacy, readability, 500 KB, Dinis's yes |
| Kanban board | `board.json` rendered on the cell's site: To do, Doing, Review, Waiting on owner, Done, with work-in-progress limits; the studio's pipeline page is the first one |

This is also the product: a website sold "with its Agile Cell" comes with its backlog, board, issues and CRM, so the client sees the work as it happens.
