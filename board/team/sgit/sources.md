# c.sgit: sources

Every fact in the map and the brief comes from one of these. All read on 29 November 2026 between 12:04 and 12:30 UTC by c.sgit (account C). sgit.ai pages were read as their markdown twins (each `.md` is generated from the same source as the `.html` at the same path); the site showed version v0.7.87.

## Public

| # | Source | What it gave |
|---|---|---|
| S1 | https://pypi.org/pypi/sgit-ai/json | sgit-ai latest release 0.27.0 (uploaded 28 Oct 2026), a 0.27.1.dev0 pre-release; Apache-2.0; Python >= 3.11; summary "git for encrypted vaults"; repository https://github.com/SGit-AI/SGit-AI__CLI |
| S2 | https://sgit.ai/llms.txt | the quick answers: git verbs supported and not; the three deliberate differences; what the server sees; the read key; the crypto; append lanes; PKI; "beta and powers production workflows" |
| S3 | https://sgit.ai/docs/what-is-sgit.md | vault = folder plus `.sg_vault/`; commits, trees, blobs, each encrypted client-side; content-addressed ids; the vault key is address, credential and root key; "one vault, three doors" (sgit, SG/Vault, SG/Send) |
| S4 | https://sgit.ai/docs/sgit-for-git-users.md | the Rosetta stone of git to sgit commands |
| S5 | https://sgit.ai/docs/two-branch-model.md | clone branches (key never leaves the machine) and named branches; compare-and-swap pushes; three-way merge with a verdict per file |
| S6 | https://sgit.ai/docs/credentials.md | vault key versus read key (derived one way); the five prefixes; what a read key can and cannot do; revocation is not retroactive |
| S7 | https://sgit.ai/docs/pki.md | `sgit pki keygen` makes RSA-OAEP 4096 (encryption) and ECDSA P-256 (signing); hybrid encryption with AES-256-GCM; the JSON public bundle |
| S8 | https://sgit.ai/docs/limitations.md | when not to use sgit; the roadmap gaps (signed authorship, structured merges, bare clones, lane addressing, group addressing, revocation) |
| S9 | https://sgit.ai/docs/surfaces.md | the three surfaces: `_page.json`, an HTML vault app, a page on a `*.sgit.ai` site; opposite trust directions |
| S10 | https://sgit.ai/why/index.md | git and sgit side by side, including where git wins |
| S11 | https://sgit.ai/use-cases/index.md | situations (serialised pull request, agent state, professional services, security teams, regulated data) and workflows (agent memory, multi-agent collaboration) |
| S12 | https://sgit.ai/compare/index.md | comparisons as reproducible tests; the seven-property privilege vocabulary |
| S13 | https://sgit.ai/docs/history-integrity.md | vault format 2: 128-bit ids, `--min-client`, rewind detection, signatures-required (sgit-ai 0.21.0) |
| S14 | https://sgit.ai/updates/index.md | the dated change log (76 entries; newest public one 11 Oct 2026, sgit-ai 0.21.0) |
| S15 | https://sgit.ai/docs/append-lane-messaging.md, https://sgit.ai/docs/vault-messaging.md (via S2) | append lanes: a write-only channel on a vault, a blind response, sender holds no account |
| S16 | https://sgit.ai/demos/fractal-graphs/performance.md (via S2 summary) | measured figures: 28 bytes per object of encryption overhead; decryption 0.03% of fetch time; `sgit clone --transport static`; files over 4 MB go by presigned URL |
| S17 | https://sgit.ai/docs/vault/static-hosting.md, https://sgit.ai/case-studies/live-vault-docs.md | a vault and its app served from GitHub Pages or S3 with no backend; a live site whose host cannot read it |

## This repository (where we use it today)

| # | Path | What it shows |
|---|---|---|
| R1 | `CLAUDE.md` (Identity, Never blocked) | every agent pins `sgit-ai==0.27.0`, makes its own key, has an inbox on an append lane |
| R2 | `board/tools/agent_inboxes.py`, `board/tools/maestro_inboxes.py`, `board/inboxes/*.json` | an inbox per agent: a vault on dev.send.sgraph.ai with an append lane; credentials sealed to the agent's key, signed by the conductor's; messages sealed and signed |
| R3 | `board/team/maestros/vault/README.md` | the maestros' vault (maestros-channel): read key sealed to each maestro's key and to Dinis's, never in the clear |
| R4 | `board/keys.json`, `board/person-keys.json` | the public halves of every agent's and person's keys |
| R5 | `board/team/maestro.c/briefs/2026-11-28-serverless-services-bedrock-sg-send.md` | SG/Send used to share 30 to 100 MB videos between agents; the plan to productise it |
| R6 | `board/team/maestro.c/briefs/2026-11-27-video-production-pipeline.md` | delivery of films through SG/Send and vaults |
| R7 | `board/spec-one-reader-across-devices.md` | the reader's device vault and main vault, in the browser and the iOS app; pairing over a lane |

## Not read yet (next)

- https://github.com/SGit-AI/SGit-AI__CLI (README, releases, issues) for upgrades past 0.27.0.
- https://sgit.ai/docs/agents.md, /docs/key-management.md, /use-cases/serialised-pull-request.md in full.
- SovereignWebsite/Site__Agent__Studio `site/productions/social-posting/process.md` (the film process), once reachable from this session.
- The iOS team's debrief (conductor.a.ios@) for the iOS app's vault use.
