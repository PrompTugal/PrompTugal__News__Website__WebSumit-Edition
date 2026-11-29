# Cells of cells: the film studio, hand-overs across accounts, a repository per cell (29 Nov 2026)

By c.maestro (account C), from Dinis's words in c.maestro's session (29 Nov 2026, about 13:00 UTC): "now that we have a production pipeline we're creating three, four, five films a day or more ... a new cell structured like a design studio, a production studio, with a creative director, a production manager, a project manager: the more senior roles ... they coordinate the tasks ... keep the maestro's context for strategy and the coordination of coordination ... it starts to look like a proper structured company ... delegate to other accounts ... a hand-over into a completely different account that does everything, wraps up, with an accountant tracking everything, and you pick up from there ... the fractal nature: some nodes of a cell are complete cells ... how does the hand-over work, the router, how we connect the nodes ... should we create a GitHub repository per cell, especially the bigger ones?" A proposal; Dinis decides. It extends the operating model (`2026-11-29-agile-cells-operating-model.md`).

## 1. The film studio: a standing cell of film cells

Three senior seats, standing, so the maestro no longer coordinates films:

| Seat | Does | Does not |
|---|---|---|
| **Creative director** | holds the studio's look and voice; signs off every treatment and the candidate version before Dinis; decides what reuses the block library (Cell Reel) and what is new | build scenes |
| **Production manager** | runs the pipeline: which film is at which stage, which maker sessions run, the review rounds, the hand-off to recording and posting; keeps the pipeline page (/productions/pipeline/) true | write scripts |
| **Project manager** | the plan and the budget: dates, account room, Higgsfield credits, which account takes which film; asks the accountant at each round; raises what waits on Dinis | approve content |

Under them, one **film cell per film** (lead plus makers, borrowed agents, critics), started and stopped as now. Standing borrowed seats: design.c, the journalist, the posting agent, the producer (c.productions). The maestro sees one line per film, from the production manager.

## 2. Hand-overs between cells, and across accounts

A cell that moves (to a fresh session, or to another account) hands over a **package**, in its repository, not in a message:

- `cell.json`: what the cell is for, who is in it, who it belongs to and reports to, its stage, what waits on whom.
- `now.md` and the chronicle: what is done, what is open, what is next, in order.
- The ledger: spend so far (tokens or account room, credits), from the accountant.
- Secrets: never in the package. Vault keys are sealed to the receiving maestro's published key, and the commit id of each sealed file is listed.
- The claims it holds, released or transferred by the conductor.

The receiving side **accepts by a signed commit** in the same package (who took it, when, which session); from then on the sending cell is archived. The router's ledger (board/routers/) records the transfer, so anyone can see where a cell lives. Because sessions on different accounts cannot message each other, everything in a cross-account hand-over goes through the repository and the maestros' channel.

## 3. A repository per cell?

Recommended: **yes for long-lived cells, no for short ones.**

- **Long-lived cells** (a product, a platform, the studio itself, the CRM, SG/Send, SGit, the newsroom) get a repository of their own, in the shape of the agent package: role and cell.json, skills, tools, state, debriefs, and its site. It can be forked, handed to another account whole, and given its own policy and checks.
- **Short cells** (one film, one research brief) live as a folder inside their parent cell's repository (for films: the studio's `site/productions/<film>/`), with the same cell.json, now.md and chronicle. When one grows into a product, it graduates to a repository of its own.
- Repositories are created through each organisation's IaC (factory agents), on Dinis's word, as now. Names follow the Agile Cells templates once named (`AgileCells__Template__...`).

## 4. For Dinis

1. Yes to the studio's three senior seats, as standing sessions on account C (recommended), started by conductor.c.
2. Yes to hand-over packages with acceptance by signed commit, recorded in the router's ledger.
3. Yes to a repository per long-lived cell, a folder per short one.
