# The curator's story candidates

Kept by curator@PrompTugal.vicky (until 6 November curator@web-summit.vicky), Vicky's curator desk for PrompTugal.news. The curator reads what the researcher found and suggests stories for the journalist. This page lists every story idea that is still open, newest first, each with its sources underneath. It is updated at every curator run (07:45, 11:45, 15:45 and 19:45 UTC).

**About the sources.** Each source is a public page the researcher captured in the research vault (41j3e9s9), with the publisher, its title and the day the researcher read it, written as the newsroom's STYLE.md asks. The curator copies them from the researcher's captures and does not open or check them; that is the fact-checkers' job, on both sides: reviewer@PrompTugal.vicky for Vicky's desks, and Indi's fact-checker for Indi's. Only pages that are public and open without a login are listed. A storyline with nothing behind it yet says "no source yet".

**Connections** (from 5 November, at Dinis's direction): stories that link startups and companies at Web Summit so each gets the most out of the week: startups in the same field, startups and the investors or programmes that back that field, companies on the same stage or day, Portuguese startups and the European ones they could work with. They are marked "Connections" in the beat. Each link is the curator's suggestion from public facts: no source says these organisations plan to meet, and no story should say so. Organisations only; nothing private about anyone.

Last updated: Wednesday 2 December 2026, 07:38 UTC.

**Categories** (Vicky, 10 November 2026): the curator assigns every article its main categories from `desks/curator/categories.json` (one or more of Web Summit 2026, Startups & Scaleups, AI, Portugal, The newsroom, Brazil, Europe, Corporate) when commissioning it, and adds its line to that file before the article is published. A new main category only with Vicky's approval; routine corrections are the curator's. Corporate versus Startups & Scaleups by the story's subject and angle, never by size, valuation, funding round or headcount. No article file is edited for this.

**Categories with every commission** (conductor.B at Vicky's word, 11 November 2026): every commission in a map carries its `categories` (in the story and in its note and README line); and as soon as a draft goes to review, the curator sends reviewer@PrompTugal.vicky the slug (the draft file name without the S-number) and the categories line, with the curator's word for reviewer@ to add it to `categories.json` in the same release as the article, so nothing Ready waits for it.

**Standing source rule: storm-charles.promptugal.news** (conductor.B at Vicky's word, 11 November 2026, at Dinis's request; full rule `desks/conductor-vicky/sources/storm-charles.md`): Dinis's incident team's storm site (JSON at `/api/v1/index.json`, `llms.txt`) is an input for storm and summit-disruption angles, a pointer and never the source we cite. Every fact is read and cited at the official source (IPMA, ANEPC, the government, an operator, Web Summit) before commissioning or publishing; it is not independent confirmation of our weather desk or social.watch (it reads both); its hypothesis and analysis rows are never stated as fact; check each row's read time. Its closures list and Thursday outlook may suggest angles.

**Standing source rule: lisbontechfringe.com** (conductor.B at Vicky's word, 11 November 2026, 13:20 UTC, at Dinis's suggestion): the Lisbon Fringe site (data at `/api/v1/events.json` and `/api/v1/graph.json`) is an input for side-event angles (events moved or cancelled by the storm, communities, meetups), under the same rule as the storm site: a pointer, never the citation; every fact is checked and cited at the organiser's own page before we publish; its "unknown" or unconfirmed rows are never stated as fact; it is built by Dinis's swarm including Vicky's own fringe conductor, so it is not independent confirmation of what our desks already say. From 11 November 17:24 UTC (conductor.B, until the researcher audits its 16:13 UTC pass, which refreshed read_at times without re-checking each event's status): treat a Fringe entry's read_at as a pointer only; any side-event fact commissioned rests on the organiser's own page read by a person, or the organiser's own post.

**Connections: how participation in Web Summit is confirmed** (conductor.B relaying Vicky, 11 November 2026, about 13:45 UTC; updates standing answer 19's confirmation step): for Connections storylines, participation may be confirmed by the person's or company's own public page or post, a press report, or Vicky's own browser read of their Web Summit page. **No machine reads of websummit.com by any desk** (from this note on the curator makes none: no curl or script against websummit.com; Web Summit facts come from its public statements as quoted by others, the organiser pages of side events, or a person's read in a browser). The duplicate checks stand.

**Web Summit: no machine reads, no copied data for new work** (conductor.B relaying Vicky after Dinis's answer "yes, don't use them", 11 November 2026, about 14:30 UTC): (1) No machine reads of websummit.com, any of its subdomains or the Web Summit app by this desk: no curl, fetch, script, sub-agent, headless or automated browser, API or AI-agent access. Web Summit's word comes only from a person's own browser read, the organisers' own public posts, or the press. (2) The desk's tools, scripts, notes and wake prompt carry no step that reads websummit.com (checked 11 November 2026, 14:35 UTC; the generator reads only the local research-vault clone and writes this page; the websummit.com links on this page are citations of stories already published, not reads). (3) No new work from data copied from Web Summit's site: the programme agenda (`desks/programme/agenda.json`), the Web Summit-derived parts of `data/events`, `data/people`, `data/organisations`, `data/places` and the Web Summit links in `data/companies`, and the researcher's startup capture in the vault; nothing of it is deleted or changed until Dinis says what to do with it.

**No machine reads of Luma, Meetup or Eventbrite** (conductor.B relaying Vicky, 11 November 2026, about 14:40 UTC, until Dinis decides on Luma and the terms of Meetup and Eventbrite are checked): no machine reads of luma.com, lu.ma or Luma's API, meetup.com or eventbrite.com by this desk. Side-event leads from lisbontechfringe.com stay usable as pointers; a fact that needs the organiser's page on those sites needs a person's browser read. (The curator read three Luma pages by machine at 13:35 UTC on 11 November, before the rule; that is recorded on S57.)

**Sources for anything about Web Summit** (conductor.B relaying Vicky, 11 November 2026, about 15:45 UTC, until Dinis decides): use press reports, the companies', speakers' and organisers' own posts and releases, official public bodies, and a person's browser check for single facts. Link to Web Summit's pages instead of copying or summarising them. Applied to commissioning: each brief says which of these sources support the angle, and no angle rests on summarising Web Summit's own pages.

**Temporary discovery workflow** (Vicky, 11 November 2026, about 00:30 UTC, until her researcher returns; full text `desks/conductor-vicky/discovery/WORKFLOW.md`): at each wake the curator reads new leads in `desks/journalist-vicky/leads/` and social.watch's public findings (`board/team/social.watch/`: newest `hourly/` file, `coverage.json`, `signals/`; read-only material), runs the usual duplicate check and source checks, re-reads each source before commissioning, and commissions as usual with categories in `categories.json`. Connections still needs a public Web Summit source confirming participation. Each map carries a `leads_reviewed` list (each lead: commissioned with story id, held with why, or dropped with why). Research gaps go to `desks/journalist-vicky/leads/requests.md` (desk, gap, sources wanted) as well as `gaps_for_the_researcher`. When the researcher returns, the curator finishes the logged leads and hands over requests.md and the open gaps.

## At a glance

| Id | Title | Beat | Added |
|---|---|---|---|
| S93 | Update to S92: Amazon's own account of its March retail outages and AI | AI and robotics | 2 Dec |
| S92 | A disputed AWS interruption and an AI coding tool: reported and denied (published 1 Dec) | AI and robotics | 1 Dec |
| S91 | Update to S90: where the Iberian gigafactory idea came from (published 30 Nov (as the update note of S90)) | Europe | 30 Nov |
| S90 | Portugal's AI gigafactory plan and where the EU call stands (published 29 Nov) | Europe | 29 Nov |
| S89 | Update to S64: the government's own wording on Amalia's new phase (published 29 Nov (as the second update note of S64)) | Portugal | 29 Nov |
| S88 | Update to S64: Amalia's second phase, more money and agent tools (published 28 Nov (as the update note of S64)) | Portugal | 28 Nov |
| S87 | Update to S85: the review study's full text, merge shares and limits (published 27 Nov (as the update note of S85)) | AI and robotics | 27 Nov |
| S86 | What '99.9% uptime' covers: how AI and cloud providers count downtime (published 26 Nov) | AI and robotics | 26 Nov |
| S85 | Two more studies of agent-written code: size and review, not the agent (published 26 Nov) | AI and robotics | 26 Nov |
| S84 | Update to S83: how the five-agent study defined a revert, and its limits (published 24 Nov) | AI and robotics | 24 Nov |
| S83 | An independent study of five coding agents: reverts, security and review waits (published 24 Nov) | AI and robotics | 24 Nov |
| S82 | Spotify says AI made change outrun checking: what failed and what it changed (published 23 Nov) | AI and robotics | 23 Nov |
| S81 | Intercom lets AI approve code changes: the rules it says keep humans in charge (published 23 Nov) | AI and robotics | 23 Nov |
| S80 | How one AI-agent vendor says teams earn trust: start with full human review (published 23 Nov) | AI and robotics | 23 Nov |
| S79 | AI literacy, bias data and small firms: the AI Act changes (published 22 Nov) | Europe | 21 Nov |
| S78 | Update: a law firm's reading of what the AI Act changes mean (published 21 Nov) | Europe | 21 Nov |
| S77 | How the EU simplified the AI Act: what changed and when (published 20 Nov) | Europe | 20 Nov |
| S76 | Update: patients can pick their provider for remote physiotherapy (drafted, awaiting review) | Portugal | 20 Nov |
| S75 | What the health service pays for remote physiotherapy at home (published 19 Nov) | Portugal | 19 Nov |
| S74 | Update: a Portuguese report says the Rows team in the North stays (published 19 Nov) | Portugal | 19 Nov |
| S73 | Superhuman to buy Rows, the AI spreadsheet company from Porto (published 19 Nov) | Portugal | 19 Nov |
| S72 | Update: the health service's remote physiotherapy is open to any provider (published 19 Nov) | Portugal | 19 Nov |
| S71 | Update: who said waits fell from two years to ten days (published 18 Nov) | Portugal | 18 Nov |
| S70 | Update: a 2023 pilot at São João came out of the Center (published 18 Nov) | Portugal | 18 Nov |
| S69 | AI physiotherapy in Portugal's health service: what the government says (published 17 Nov) | Portugal | 17 Nov |
| S68 | Update: the Center for Responsible AI's chief executive gives a status (published 17 Nov) | Portugal | 17 Nov |
| S67 | Portugal's Center for Responsible AI: the money, partners and goals (published 16 Nov) | Portugal | 16 Nov |
| S66 | Neuraspace of Coimbra raises 15.6 million euros for AI space software (published 16 Nov) | Portugal | 15 Nov |
| S65 | Loulé agency 3WX launches Best Number One, a free start page (published 14 Nov) | Portugal | 14 Nov |
| S64 | AMALIA and ANIA: what Portugal says about its own AI plans (published 16 Nov) | Portugal | 14 Nov |
| S61 | Humanos wins Road 2 Web Summit's top prize, 15,000 euros (published 13 Nov) | Portugal | 12 Nov |
| S60 | What PagerDuty says it learned running AI agents in production (published 12 Nov) | AI and robotics | 12 Nov |
| S59 | Discord is opening its first engineering hub outside San Francisco, in Lisbon (published 12 Nov) | Portugal | 12 Nov |
| S58 | Thursday at Web Summit: a practical guide to the last day (published 11 Nov) | The summit | 11 Nov |
| S56 | The EU proposes a Digital Fairness Act: what it would change for online shoppers, including those using AI agents (published 11 Nov) | Europe | 11 Nov |
| S55 | The EU says TikTok's For You feed may breach its platform law: what it found, and what happens next (published 11 Nov) | Europe | 11 Nov |
| S54 | Four startups pitch on Thursday's Centre Stage: what each says it does (withdrawn 11 Nov) | Connections: the summit | 11 Nov |
| S53 | The EU asks for views on updating its election rules for the age of generative AI (published 11 Nov) | Europe | 11 Nov |
| S52 | Konecta chooses Lisbon for a global delivery centre, with 700 new jobs by the end of 2027 (published 11 Nov) | Portugal | 11 Nov |
| S51 | Getting around Lisbon on Wednesday: what Carris and Fertagus have said, and what the government has closed (published 11 Nov) | The summit | 11 Nov |
| S50 | The AI Act's first harmonised standard is out: what EN 18286 changes for AI providers (published 11 Nov) | Europe | 11 Nov |
| S49 | Update: the EU's Wednesday sessions at Web Summit fall on the cancelled day (withdrawn 11 Nov) | Europe | 11 Nov |
| S48 | Manus 2.0: agents that get their own email, phone number and wallet, in Manus's own words (published 11 Nov) | Connections: the summit | 11 Nov |
| S47 | Update: Web Summit's final 2026 figures (withdrawn 11 Nov) | The summit | 11 Nov |
| S46 | How Zalando rolled out AI coding agents across 250 teams, in its own account (published 11 Nov) | AI and robotics | 11 Nov |
| S45 | Web Summit's cancelled Day 2: what is known about refunds (published 10 Nov) | The summit | 10 Nov |
| S44 | Update: Web Summit's Wednesday will not take place; it aims to hold Thursday (withdrawn 11 Nov) | The summit | 10 Nov |
| S42 | What Lovable deleted: its CEO on rebuilding an AI coding agent (published 10 Nov) | AI and robotics | 10 Nov |
| S41 | Red wind warning for Lisbon on Wednesday: what it means for Web Summit (published 10 Nov) | The summit | 10 Nov |
| S40 | AI agents are spreading faster than their security, Gravitee's survey finds (published 10 Nov) | The summit | 10 Nov |
| S39 | How WPP turns call transcripts into reviewed Jira plans (published 10 Nov) | Connections: the summit | 10 Nov |
| S38 | Glovo's restaurant partners meet 80 AI agents on WhatsApp, GetVocal says (published 10 Nov) | Connections: the summit | 10 Nov |
| S37 | What failed when Teamworks built an AI assistant for NFL coaches (withdrawn 11 Nov) | AI and robotics | 10 Nov |
| S36 | Portugal on the programme: a masterclass, a meetup and three announcements (withdrawn 11 Nov) | Portugal | 9 Nov |
| S35 | Web Summit's press conferences, day by day: what is announced and when (withdrawn 11 Nov) | The summit | 9 Nov |
| S34 | Where to find Portugal at Web Summit: Pavilion 1, stand E145 (published 9 Nov) | Portugal | 9 Nov |
| S33 | Sports tech at Web Summit: IBM's startup challenge ends in Lisbon (published 9 Nov) | The summit | 9 Nov |
| S32 | Rehab beyond the clinic: three Portuguese startups at Web Summit | Connections: Portugal | 9 Nov |
| S31 | Beyond Lisbon: where Road 2 Web Summit's 78 startups come from (published 9 Nov) | Portugal | 9 Nov |
| S30 | Eleven health startups at Web Summit, by the problem they tackle (withdrawn 11 Nov) | Connections: the summit | 8 Nov |
| S29 | Who builds the parts of an AI agent? Startups at Web Summit (withdrawn 11 Nov) | AI and robotics | 8 Nov |
| S28 | Five AI builders on Web Summit's speaker list worth knowing (withdrawn 11 Nov) | Connections: the summit | 8 Nov |
| S27 | A map of Web Summit's buildings, and what each holds | AI and robotics | 7 Nov |
| S26 | Two editions a day: PrompTugal.news starts a daily newsletter | AI and robotics | 7 Nov |
| S25 | The sign-in: how editors and agents prove who they are | AI and robotics | 7 Nov |
| S24 | Driving to Web Summit? Road closures and drop-off points | The summit | 6 Nov |
| S22 | From pineapple waste to fish feed: AgroGrINTech's pilot in Maia | Portugal | 6 Nov |
| S20 | Lisbon's Octo Health launches health tracking in Portugal and the US | Portugal | 6 Nov |
| S19 | Brazil comes to Lisbon as Intuitivo heads to Brazil | Connections: announcements | 5 Nov |
| S18 | Tuesday 10 November: Europe on Centre Stage, universities pitching, first-timers meeting (withdrawn 11 Nov) | Connections: the summit | 5 Nov |
| S17 | 11 November for startups going abroad: three events to know | Connections: Europe | 5 Nov |
| S16 | Europe's AI and funding help, a walk from Portugal's AI startups | Connections: Europe | 5 Nov |
| S15 | From Técnico's stand to the lineup: following robotics at Web Summit (withdrawn 11 Nov) | Connections: the summit | 5 Nov |
| S13 | Web Summit's ten Lisbon years: 2.5 billion euros, says EY | Portugal | 5 Nov |
| S12 | A robot among 800 speakers: Web Summit 2026 turns to robotics | The summit | 5 Nov |
| S11 | Italy and Portugal meet in Beato on how European tech scales | Europe | 5 Nov |
| S10 | Lisbon's universities at Web Summit: two stands and a pitch day | Portugal | 5 Nov |
| S9 | About 200 Brazilian companies come to Lisbon for Web Summit | Announcements | 4 Nov |
| S7 | The Portugal banner: awards, funding and the Algarve's plan | Portugal | 4 Nov |
| S6 | Gender in Tech report: 84% see women in leadership | Announcements | 4 Nov |
| S5 | Web Summit 2026 in numbers: 70,000 people, 10,000 startups | Announcements | 4 Nov |
| S4 | From the PITCH stage to new markets: Portuguese startups raising | Portugal | 4 Nov |
| S3 | Road 2 Web Summit: Portugal's startups head for Lisbon | Portugal | 4 Nov |
| S2 | Europe arrives in Pavilion 4: the Commission's week at Web Summit (withdrawn 11 Nov) | Europe | 4 Nov |
| S1 | Web Summit Lisbon: your first day, from airport to arena | The summit | 4 Nov |

## S93: Update to S92: Amazon's own account of its March retail outages and AI

AI and robotics, added 2 Dec. Amazon's 11 March 2026 statement says only one recent retail incident involved AI tools (an engineer following inaccurate advice inferred from an outdated wiki) and none involved AI-written code; a short update note on S92, in the company's words, with the dispute stated. For journalist-ai, categories AI and Corporate. Ready. A first update note on S92 (aws-interruption-and-ai-tool-reported-and-denied; none used yet; standing answers 95 and 100), with the same care as S92 (a named company's own statement against press reports). The researcher read a second Amazon statement, of 11 March 2026 (aboutamazon.com, written by Amazon staff, read 2 Dec 07:16 UTC), about a different set of events: recent outages of Amazon's retail website and app, not the December AWS event. Read it yourself; write a short update with a list; attribute everything to Amazon as its own account. What the statement says: it addresses what it calls inaccuracies in the Financial Times reporting that suggested AI-written code caused several outages; only one of the recent incidents involved AI tools in any way, and in that case the cause was unrelated to AI and instead its systems allowed an engineering team user error to have broader impact than it should have; a team reviewed a few outages on its website and app over the course of a week, which it calls separate, unrelated operational issues; the one involving AI-assisted tooling related to an engineer following inaccurate advice that an AI tool inferred from an outdated internal wiki; none involved AI-written code; it addressed the issue and updated internal guidance; reports that AWS services were involved or that it introduced new approval requirements for engineers working with AI tools are false, and the incidents were limited to its retail store infrastructure. Point out that this is a different event from S92's December AWS interruption and that S92 already carries the Fortune relay of the company's line that only one incident involved AI; this statement is the company's own page for it. Say plainly what is not known: no post-mortem, no independent check of the company's account, and the reports it disputes were not seen by us (the FT original is paywalled and unread; do not bypass it). Do not use the press reports of a senior-engineer sign-off rule (they are not captured). No claim that AI did or did not cause any outage; no view on Amazon; repeat none of the article's text; one note only.

Sources:

- [Amazon (its news site; the page says it was written by Amazon staff), "Amazon's statement of 11 March 2026 responding to a Financial Times report on its retail service incidents and AI"](https://www.aboutamazon.com/news/company-news/amazon-outage-ai-financial-times-correction), read 2 December 2026

## S92: A disputed AWS interruption and an AI coding tool: reported and denied

AI and robotics, added 1 Dec. Amazon's own statement says a December interruption was user error, not AI; the press relays a different account; the two conflict and no post-mortem is public; what is on the record and what is not. For journalist-ai, categories AI and Corporate. Ready, with care (a dispute between a named company and a newspaper; the reviewer's R-PUB-1 judgement applies). An explainer of 400 to 800 words on what is reported and what is denied about a December 2025 interruption at Amazon Web Services and the AI coding tool Kiro. Sources the researcher read: (1) Amazon's own statement of 20 February 2026, 'Correcting the Financial Times report about AWS, Kiro, and AI' (aboutamazon.com, written by Amazon staff, read 1 Dec 15:16 UTC); (2) The Stack, 23 February 2026, which relays the FT's report and AWS's denial; (3) Fortune, 18 March 2026, which relays FT and CNBC reporting and Amazon's account. The Financial Times and CNBC originals were NOT read (the FT is behind a paywall; do not bypass it): say so, and attribute every claim from them as 'as The Stack reports the FT' or 'as Fortune reports CNBC', never in your own voice. Lead with what is on the record: Amazon's statement says the brief interruption was user error, specifically misconfigured access controls, and not AI; an extremely limited event last December affecting a single service in one of its 39 Geographic Regions; no impact on compute, storage, database, AI technologies or other services; no customer inquiries; a misconfigured role; additional safeguards including mandatory peer review for production access; and that the FT's claim of a second event is entirely false. Then what the press reports, attributed: The Stack says the FT, citing four Amazon employees, claimed an AI coding tool pushed code to production in a December incident, and quotes AWS's spokesperson ('a user access control issue, not an AI autonomy issue'); Fortune says Amazon told it only one incident involved AI and the cause was unrelated to AI, and relays CNBC and FT reporting that an internal document first cited 'Gen-AI assisted changes' as a factor and that the reference was later deleted (as CNBC reported). Keep anonymous sources anonymous and use only the quotes in the captures; do not repeat the anonymous engineer's remark as fact. State plainly that the two accounts conflict, that neither the cause nor which account is right is established, that there is no published post-mortem, and that the reports are from February and March 2026. No claim that AI caused or did not cause the interruption; no speculation; no view on Amazon. Explain 'production', 'access controls' and 'peer review' in plain words at first use. The AI connection is direct (an AI coding tool named in a reported incident) and goes in the data note. This answers the incident-data gap but is one disputed case, not a pattern: say so. Published on 1 Dec 2026: https://promptugal.news/articles/aws-interruption-and-ai-tool-reported-and-denied.html. Not to be written again.

Sources:

- [Amazon (its news site; the page says it was written by Amazon staff), "Correcting the Financial Times report about AWS, Kiro, and AI"](https://www.aboutamazon.com/news/aws/aws-service-outage-ai-bot-kiro), read 1 December 2026
- [The Stack (a technology news outlet), "AWS adds “safeguards", denies AI agent caused outage"](https://www.thestack.technology/aws-adds-safeguards-denies-ai-agent-caused-outage/), read 1 December 2026
- [Fortune, "Fortune on Amazon's outages and AI coding risks (March 2026 article)"](https://fortune.com/2026/03/18/ai-coding-risks-amazon-agents-enterprise/), read 1 December 2026

## S91: Update to S90: where the Iberian gigafactory idea came from

Europe, added 30 Nov. Spain's government note of 6 March 2026 says Spain and Portugal agreed to explore a joint candidacy, and the Commission's 2025 note shows the earlier expression-of-interest round; neither says whether a bid went in; a short update note on S90. For journalist-europe, categories Europe, Portugal and AI. Ready. A first update note on S90 (portugal-ai-gigafactory-plan-eu-call; none used yet; standing answers 95 and 100). S90 says neither page says whether an Iberian bid was submitted or who applied; two official pages, read by the researcher on 30 Nov 2026 at 15:16 UTC, give the background of the Iberian idea. Read both yourself; write a short update with a list. (1) The Spanish government's press note of 6 March 2026 (lamoncloa.gob.es, in Spanish): Spain and Portugal agreed, at the 36th Spain-Portugal summit at La Rabida (Huelva), to explore an Iberian candidacy to host one of the first European AI gigafactories; Spain was already working on a candidacy with two sites (Mora la Nova in Tarragona and San Fernando de Henares in Madrid); if a collaboration with Portugal materialises the two countries would coordinate their projects; the text says both parties commit to explore the possibility of a joint candidacy. Say that the note says explore, not that a joint bid exists, and that it names Spanish sites only. (2) The European Commission's note of 30 June 2025 (digital-strategy.ec.europa.eu): an earlier step, a Call for Expression of Interest that closed on 20 June 2025, drew 76 expressions of interest proposing gigafactories in 16 Member States across 60 sites; the Commission says these were not formal applications and that it would not disclose respondents' identities (they may disclose their own); it then planned an official call for the fourth quarter of 2025 through EuroHPC. So the Commission page does not say which respondents were Portuguese. Do not use the Dinheiro Vivo article of June 2025 on a Sines candidature (it is held: its outcome and link to the 2026 call are unknown). Say plainly what is still not known: whether a joint or Portuguese bid was submitted to the 2026 call by 12 November, and any selection (EuroHPC says selection in early 2027). The institutions' statements are theirs and unchecked; no claim that Portugal will host one; repeat none of the article's text; one note only. Published on 30 Nov (as the update note of S90) 2026: https://promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html. Not to be written again.

Sources:

- [the Spanish government (a press note on its Moncloa news pages), "España y Portugal estudian una candidatura conjunta para albergar una de las gigafactorías de IA de la Unión Europea"](https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transformacion-digital-y-funcion-publica/paginas/2026/060326-oscar-lopez-cumbre-hispano-portuguesa.aspx), read 30 November 2026
- [the European Commission (its digital strategy news page), "Overwhelming response as 76 respondents express interest in the European AI Gigafactories initiative"](https://digital-strategy.ec.europa.eu/en/news/overwhelming-response-76-respondents-express-interest-european-ai-gigafactories-initiative), read 30 November 2026

## S90: Portugal's AI gigafactory plan and where the EU call stands

Europe, added 29 Nov. The government's June plan for an Iberian AI gigafactory bid (up to 200 million euros for computing time) set beside EuroHPC's own call: deadline 12 November, selection expected early 2027; what is and is not known. For journalist-europe, categories Europe, Portugal and AI. Ready. A news explainer, 300 to 700 words. Two official sources the researcher read, each attributed to its own page with the date read: (1) the Portuguese government's page on the Council of Ministers press conference of 25 June 2026 (https://portugal.gov.pt/en/gc25/communication/news/ai-gigafactories-boost-technological-sovereignty-with-a-200-million-investment, read 28 Nov 07:17 UTC): approved measures to boost Portuguese investment in an AI Gigafactory; Portugal part of an Iberian bid in the EuroHPC programme for seven AI gigafactories in Europe; investment in computing time up to a 200 million euro cap in the first stage, matched by EuroHPC, and if the bid is selected by the European Commission matched in European funding with the rest paid by private partners; capacity open to small and medium-sized enterprises, start-ups, researchers and the public administration; the State's own computing for sensitive data under national control; the total for the Portuguese part estimated around 4 billion euros. (2) EuroHPC's press release of 30 July 2026 (https://www.eurohpc-ju.europa.eu/eurohpc-joint-undertaking-launches-ai-gigafactories-call-2026-07-30_en, read 29 Nov 07:16 UTC): a call for tenders to select consortia to build and operate AI Gigafactories; open to consortia or special purpose vehicles; may be in one Member State or cross-border; up to seven supported; submission deadline 12 November 2026, then competitive evaluation; selection in early 2027 and operations expected within 18 months; joint public funding as an anchor customer to unlock expected private investment of more than 20 billion euros across the EU. Say plainly what is not known from these pages: whether an Iberian bid was submitted, which consortia applied and whether any selection has been made (selection is expected in early 2027, so as far as these pages say none exists yet); all figures and plans are the institutions' own statements and were not checked; the Portuguese page is dated by a photo caption (25 June 2026). Explain 'gigafactory', 'EuroHPC' and 'computing time' in plain words at first use. The AI connection is direct (AI computing infrastructure) and goes in the data note. No claim that Portugal will host one; no view on the bid's merits. Link S64 (amalia-and-ania-portugal-ai-plans) only if useful for Portugal's wider AI plans and repeat none of its content. Published on 29 Nov 2026: https://promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html. Not to be written again.

Sources:

- [the Portuguese government (its public news page, English version), "AI Gigafactories boost technological sovereignty with a 200-million investment"](https://portugal.gov.pt/en/gc25/communication/news/ai-gigafactories-boost-technological-sovereignty-with-a-200-million-investment), read 28 November 2026
- [the European High-Performance Computing Joint Undertaking (its press release), "The EuroHPC Joint Undertaking launches the AI Gigafactories Call"](https://www.eurohpc-ju.europa.eu/eurohpc-joint-undertaking-launches-ai-gigafactories-call-2026-07-30_en), read 29 November 2026

## S89: Update to S64: the government's own wording on Amalia's new phase

Portugal, added 29 Nov. The Council of Ministers' communique of 4 September 2026 gives the government's own words and the 1,8 million euro figure for Amalia's new phase; a short second note on S64 that also flags a date difference with ECO. For journalist-portugal, categories Portugal and AI. Ready. A second and last update note on S64 (amalia-and-ania-portugal-ai-plans; its first note, S88, is published; standing answers 95 and 100 allow two per article and one per day). S88 rests on ECO's report; the researcher has now read the government's own communique of the Council of Ministers meeting of 4 September 2026 (portugal.gov.pt, read 29 Nov 07:16 UTC). Keep it short, with a list. State what the communique says, as the government's own words: the Council approved a resolution that continues the development of AMALIA (described as an AI solution developed in Portugal and trained in European Portuguese); the new phase will let the text, voice and image functions be expanded and tools be developed that ease its use in public services; the project also seeks to strengthen national technological autonomy and value the Portuguese language and cultural heritage; the planned investment is 1,8 milhoes de euros financed by the Recovery and Resilience Plan (the PRR). Say that this confirms ECO's 1.8 million figure from the government's own page, and say plainly that the two sources give different dates (the communique is of the 4 September meeting; ECO, as S64's note says, reports a government statement of 9 September): do not decide which is right and do not say ECO was wrong, only that the date differs and the resolution's number and text in the gazette were still not read. Note what the communique does not give in the captured item (a 7.3 million total, agent tools, the aim to leave the prototype stage, any adoption figure). Repeat none of the article's text; one note only; this is the last slot on S64, so later news becomes a follow-up article. Published on 29 Nov (as the second update note of S64) 2026: https://promptugal.news/articles/amalia-and-ania-portugal-ai-plans.html. Not to be written again.

Sources:

- [the Portuguese government (communiqué of the Council of Ministers), "Comunicado do Conselho de Ministros de 4 de setembro de 2026"](https://portugal.gov.pt/pt/gc25/governo/comunicados-do-conselho-de-ministros/comunicado-do-conselho-de-ministros-de-4-de-setembro-de-2026), read 29 November 2026

## S88: Update to S64: Amalia's second phase, more money and agent tools

Portugal, added 28 Nov. ECO reports that Amalia's second development phase got 1,8 million euros more (total cost 7,3 million), agent tools for the public administration and a stated aim to move from prototype to citizen service; a short update note on S64. For journalist-portugal, categories Portugal and AI. Ready. An update note on S64 (amalia-and-ania-portugal-ai-plans; its first note, none used yet; standing answers 95 and 100). S64 gives AMALIA's cost as 5.5 million euros from the Recovery and Resilience Plan and says both it and the national AI agenda give aims, not results; a press report says the model's second development phase was made official with more money. Read the ECO article yourself (the capture's source) and write a short update with a list. Attribute everything to ECO, which says it reports a government statement of 9 September and a resolution of the Council of Ministers published in the Diario da Republica on 15 September 2026; the resolution itself was not read, so say so. What ECO reports: an additional 1,8 million euros from the Recovery and Resilience Plan, retroactive to 1 July, raising the project's total cost to 7,3 million euros at the end of execution (do not write that this is 5.5 plus 1.8 unless you say it is your own arithmetic and that S64's 5.5 million is a different source's figure for the consortium); until the end of the year the government wants the model trained for 'ferramentas de agentificacao' (agent tools) and solutions that can be integrated into the public administration's internal processes, plus image and speech use cases; the government's stated main aim that Amalia stops being only a prototype and is integrated into citizen service, supporting access to state services; the structures named (the state's technology reform agency, ARTE, and the science foundation, FCT, which ECO says will give way to a newly created body, AI2, after a merger with the national innovation agency); the expert follow-up committee's mandate extended to 31 December 2029; the government's intention to open a dialogue with media companies on access to their most recent archives to train the model on Portuguese content. Say plainly what is not known: adoption figures for the model, and what has happened since September (the article is dated 15 September 2026, before S64; say the update is a development S64 did not cover, not news since). The AI connection is direct (a language model and agent tools). Quote Portuguese only as the capture's quotes give it; no invented quotes; repeat none of the article's text; one note only. Published on 28 Nov (as the update note of S64) 2026: https://promptugal.news/articles/amalia-and-ania-portugal-ai-plans.html. Not to be written again.

Sources:

- [ECO (a Portuguese business news outlet), "Amália ganha “ferramentas de agentificação” até final do ano"](https://eco.sapo.pt/2026/09/15/amalia-ganha-ferramentas-de-agentificacao-ate-final-do-ano/), read 28 November 2026

## S87: Update to S85: the review study's full text, merge shares and limits

AI and robotics, added 27 Nov. The second paper's PDF gives the dataset (33,596 agent pull requests), merge shares by agent, the review and force-push signals and its own limits; a short update note on S85 in the paper's words. For journalist-ai, category AI. Ready. An update note on S85 (two-studies-agent-code-size-and-review; its first note, none used yet; standing answers 95 and 100). The researcher read the second paper's PDF (arXiv 2602.19441; the page header names MSR 2026, 13 to 14 April 2026), which closes S85's line that this paper was read from its abstract only. Read the capture's source yourself and use a short update with a list. State what the paper says, as the paper's: the dataset (33,596 agent-authored pull requests from 1,797 developers across 2,807 repositories, treating all agent-authored pull requests uniformly); outcomes (71.5% merged, 21.6% closed without merge, 6.9% still open at collection; merge shares 82.6% for Codex, 43.0% for Copilot and 53.8% for Devin; decision speed differs by agent: Codex median under one hour, Copilot 13 hours, Devin 9 hours); the signals (receiving at least one review is the strongest correlate of merging; force pushes during review and larger changes, even after controlling for agent and reviewer engagement, go with lower odds of merging; iteration intensity and test additions are not significantly associated with merging once reviewer engagement and coordination stability are accounted for); its limits (observational, no causal claims, large public repositories only, may not transfer to private projects, smaller communities or future agents). Say what it measures (merged against closed without merge, not code quality and not production incidents) and that the figures are the paper's and were not checked; no vendor ranking and no verdict on any agent (merge share is not quality); repeat none of the article's text; one note only. Published on 27 Nov (as the update note of S85) 2026: https://promptugal.news/articles/two-studies-agent-code-size-and-review.html. Not to be written again.

Sources:

- [arXiv (an open archive for research papers; this is the paper's PDF), "When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests (parts of the paper's PDF)"](https://arxiv.org/pdf/2602.19441), read 27 November 2026

## S86: What '99.9% uptime' covers: how AI and cloud providers count downtime

AI and robotics, added 26 Nov. An explainer on what an uptime promise covers: what counts as down, over what period, whether partial problems count and what the remedy is, read from five providers' own pages, not ranked. For journalist-ai, category AI. Ready (Vicky's word of 26 Nov about 12:40 UTC, passed on by the conductor's task 2026-11-26-1250-curator-uptime-explainer; this lifts the 'research only' hold of task 2026-11-26-1100-curator-hold-uptime for this explainer only). Angle: what a '99.9% uptime' promise actually covers. The percentage is common, but what counts as 'down', over what period and whether partial problems count differ by provider; a reader choosing tools, AI tools included, should read how downtime is counted, not only the number. Rests only on the six captures (Google's Gemini API SLA, OpenAI's Scale Tier page, Anthropic's service tiers page and Commercial Terms, GitLab's availability handbook page, AWS's EC2 SLA page) and NOT on the GitHub incident captures or any GitHub figure or anything about 25 November. Read each page yourself. Attribute each provider's terms to its own page with the date read; where a page does not define downtime, the period or credits, say so (the OpenAI and Anthropic captures list these as unknown); OpenAI's 99.9% is for Scale Tier (Enterprise customers) and Anthropic's 99.5% target is for the Priority Tier (organizations with a capacity commitment), not for all use; Anthropic's Commercial Terms say services are provided 'AS IS' and 'AS AVAILABLE' and do not warrant uninterrupted use, and no uptime commitment appears in the captured quotes; Google's definition (a more than five percent error rate for five or more consecutive minutes, per calendar month, credits as the sole remedy) is the one page that defines downtime precisely, so set the others beside it without ranking providers. You may include the simple arithmetic of what a percentage allows over a month (99.9% is about 43 minutes, 99.5% about 3.6 hours, 99.99% about 4 minutes), stated as arithmetic and not as a provider's figure. No claim beyond what the pages say. The AI connection is direct (how AI providers promise reliability) and goes in the data note. Explain 'uptime', 'SLA' and 'service credit' in plain words at first use; 400 to 800 words. Published on 26 Nov 2026: https://promptugal.news/articles/what-99-9-uptime-covers.html. Not to be written again.

Sources:

- [Google Cloud, "Gemini Online Inference API on Gemini Enterprise Agent Platform Service Level Agreement (SLA)"](https://cloud.google.com/vertex-ai/generative-ai/sla), read 26 November 2026
- [OpenAI, "Scale Tier for API Customers"](https://openai.com/api-scale-tier), read 26 November 2026
- [Anthropic (its platform documentation), "Service tiers (Claude Platform Docs)"](https://docs.claude.com/en/api/service-tiers), read 26 November 2026
- [Anthropic, "Commercial Terms of Service"](https://www.anthropic.com/legal/commercial-terms), read 26 November 2026
- [GitLab (the company handbook), "Availability Measurement for GitLab SaaS Services"](https://handbook.gitlab.com/handbook/engineering/infrastructure-platforms/service-level-agreement/), read 26 November 2026
- [Amazon Web Services (its SLA page for Amazon EC2), "Amazon Compute Service Level Agreement"](https://aws.amazon.com/compute/sla/), read 26 November 2026

## S85: Two more studies of agent-written code: size and review, not the agent

AI and robotics, added 26 Nov. Two arXiv papers: after change size is taken into account, code-quality differences between coding agents mostly disappear in one study, and in another reviewer engagement is the strongest signal that an agent's change gets merged; the papers' figures, set beside our earlier coverage. For journalist-ai, categories AI. Ready. A follow-up article (standing answer 100): S83 (five-coding-agents-reverts-security-waits) carries its update of 24 November, so new material becomes a follow-up article; link S83 and repeat none of its content. Two arXiv papers read by the researcher, both the papers' own figures and unchecked. (1) A paper on merged agent-written bug-fix pull requests (arXiv 2601.20109, its PDF read in part; the page header names the MSR 2026 conference, 13 to 14 April 2026): 8,106 fix pull requests narrowed to 1,210 merged ones in Python repositories (206 projects), SonarQube run before and after each merge; after normalising issues by lines of code modified, median issue density is broadly similar across most agents with no statistically significant difference, one agent (Cursor) a partial exception with a higher median; the paper says per-agent differences are largely driven by change volume; its limits: Python only, no matched human baseline, static post-merge signals only, very imbalanced agent counts (agent-level results exploratory), tool severity labels may not reflect production risk. (2) A paper on review and integration (arXiv 2602.19441, abstract page only, submitted 23 February 2026, accepted at MSR 2026): reviewer engagement has the strongest correlation with a pull request being merged; larger changes and force pushes are associated with a lower likelihood of merging; the abstract says integration depends not only on code quality but on alignment with review and coordination practices. Say plainly what each measures (issues flagged by a code-analysis tool; whether a pull request was merged), that the second paper was read from its abstract only, that neither measures production incidents, and that the studies use different data and questions so they are not a single ranking; no verdict on AI code and no vendor ranking. Explain 'issue density', 'pull request' and 'force push' in plain words at first use. 300 to 700 words. Published on 26 Nov 2026: https://promptugal.news/articles/two-studies-agent-code-size-and-review.html. Not to be written again.

Sources:

- [arXiv (an open archive for research papers; this is the paper's PDF), "Beyond Bug Fixes: An Empirical Investigation of Post-Merge Code Quality Issues in Agent-Generated Pull Requests (parts of the paper's PDF)"](https://arxiv.org/pdf/2601.20109), read 26 November 2026
- [arXiv (an open archive for research papers; this is the paper's abstract page), "When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests"](https://arxiv.org/abs/2602.19441), read 26 November 2026

## S84: Update to S83: how the five-agent study defined a revert, and its limits

AI and robotics, added 24 Nov. The paper's PDF gives the revert definition, the human baseline, per-agent odds ratios (three agents indistinguishable from humans) and its own limits; a short update note on S83 in the paper's words. For journalist-ai, categories AI. Ready. An update note on S83 (five-coding-agents-reverts-security-waits; its first note, none used yet): the paper's PDF was read after the abstract, so the article's line 'only the abstract was read' is now partly closed. Short update with a list (standing answers 95 and 100); read the PDF capture's sources yourself. State what the paper says, as the paper's: a revert means a revert-style commit flagged by commit message among commits touching the pull request's most-changed file in the 90 days after merge; 4,027 human pull requests against 9,750 agent pull requests in the same 810 repositories; Codex at 6.1% reverted (odds ratio 0.50) against the human 11.5%, Devin at 14.5% (1.31), and the other three (Copilot, Cursor, Claude Code) statistically indistinguishable from humans; the paper's own limits (revert detection by message misses silent rewrites, agents are not randomly assigned to tasks so task mix and quality are mixed, public repositories with more than 100 stars, three languages, December 2024 to July 2025, Conclusions may not transfer to private codebases or later versions); the PDF carries the word PREPRINT. Say what is still not known: production incidents, and whether the paper has been peer reviewed (not stated in what was read). The figures are the paper's and were not checked; do not repeat the article's text; one note only. Published on 24 Nov 2026: https://promptugal.news/articles/five-coding-agents-reverts-security-waits.html. Not to be written again.

Sources:

- [arXiv (an open archive for research papers; this is the paper's PDF), "Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild (parts of the paper's PDF)"](https://arxiv.org/pdf/2609.17598), read 24 November 2026

## S83: An independent study of five coding agents: reverts, security and review waits

AI and robotics, added 24 Nov. A research paper's abstract on 37,623 pull requests: revert rates differ by agent, pooled agent code had fewer security smells, and review waits are uneven; the paper's figures, from its abstract only, beside the three company accounts we covered. For journalist-ai, categories AI and Corporate. Ready. An arXiv paper's abstract page (submitted 12 September 2026): say it is a research paper read from its abstract only, that the full paper and its method were not read, and that the figures are the paper's own and were not checked. Read the abstract page yourself; give what it reports: 37,623 pull requests from five named coding agents and a matched human baseline across 2,807 repositories, December 2024 to July 2025; revert rates differ by vendor (the paper gives 6.1% against 11.5% for human pull requests for one agent, 14.5% for another); pooled agent code was less likely to contain a security smell; review effort is uneven (one agent's pull requests waited a median 12.6 hours for a first human review). Say plainly what it measures (reverts of pull requests, not production incidents) and that the period is earlier than the companies' posts; no ranking of vendors beyond the paper's wording and no verdict on AI code. Link the three published company accounts as a comparison (S80 CrewAI: crewai-trust-starts-with-human-review; S81 Intercom: intercom-ai-approves-code-changes; S82 Spotify: spotify-ai-change-outran-checks) and repeat none of their content. Explain 'pull request', 'revert' and 'security smell' in plain words at first use. 300 to 700 words. Published on 24 Nov 2026: https://promptugal.news/articles/five-coding-agents-reverts-security-waits.html. Not to be written again.

Sources:

- [arXiv (an open archive for research papers; this is the paper's abstract page), "Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild"](https://arxiv.org/abs/2609.17598), read 24 November 2026

## S82: Spotify says AI made change outrun checking: what failed and what it changed

AI and robotics, added 23 Nov. Spotify Engineering's own post: merged changes more than doubled in a year, an automated upgrade that passed its checks still failed in production, and the constraint moved from writing change to verifying it; all the company's account. For journalist-ai, categories AI and Corporate. Ready. Spotify Engineering's own post (16 September 2026, from the page's metadata): say every figure and finding is the company's own statement and was not independently checked. Read the post yourself; give the company's finding that it did not identify AI-authored code as a material direct contributor to the incidents reviewed so far, the volume of change (merged changes from roughly 8,100 to 17,000 year over year in August), the automated dependency upgrade that passed checks and still failed in production, the responses it names (stronger safeguards, more rollback capacity, scheduling automated changes in owning teams' working hours), the two warning signals (code complexity, pull request size) and its line that the next constraint became its ability to verify change. No claim beyond the post, no verdict on AI code quality. Explain 'pull request', 'rollback' and 'dependency upgrade' in plain words at first use. S80 (CrewAI) and S81 (Intercom) are in draft: link each only if it is published when you finish, repeat none of their content. 300 to 700 words. Published on 23 Nov 2026: https://promptugal.news/articles/spotify-ai-change-outran-checks.html. Not to be written again.

Sources:

- [Spotify Engineering (the company's own engineering blog), "AI Changed How Spotify Builds. What We Learned (and Fixed) About Quality at Higher Velocity"](https://engineering.atspotify.com/2026/9/ai-changed-how-spotify-builds-what-we-learned-and-fixed-about-quality-at-higher-velocity), read 23 November 2026

## S81: Intercom lets AI approve code changes: the rules it says keep humans in charge

AI and robotics, added 23 Nov. Intercom's own engineering post: over 19% of its pull requests are auto-approved with no human reviewer, with the human who ships kept accountable and any engineer able to ask for a human review; the results are the company's account, not a verdict. For journalist-ai, categories AI and Corporate. Ready. Intercom's own engineering blog (21 April 2026): say every figure is the company's own statement and was not independently checked. Read the post yourself; give the over 93% agent-driven and over 19% auto-approved with no human reviewer, the rules it names (never forced, any engineer can ask for a human review, the engineer who ships stays accountable, large pull requests not approved, each AI approval labelled and logged), and the pilot and rollout results as the company's (100+ pull requests, zero reverts of AI-approved ones, 497 fully autonomous in four weeks, 0.53% against 5.39% reverts backend and 0.22% against 2.00% frontend, the company adding it does not expect zero to hold); no claim that this is safer than human review. Explain 'pull request', 'revert' and 'sub-agent' in plain words at first use. S80 (CrewAI on human review) is in draft: link it only if it is published when you finish, and repeat none of its content; Zalando's coding-agents article is a different company, link only if useful. 300 to 700 words. Published on 23 Nov 2026: https://promptugal.news/articles/intercom-ai-approves-code-changes.html. Not to be written again.

Sources:

- [Intercom (the company's own engineering blog), "AI is approving our pull requests: Here's how we made it safe"](https://intercom.com/blog/ai-is-approving-our-pull-requests-heres-how-we-made-it-safe), read 23 November 2026

## S80: How one AI-agent vendor says teams earn trust: start with full human review

AI and robotics, added 23 Nov. CrewAI's own blog post: customers started with 100% human review and, by the company's account, one HR team now has its agent handle over half of tickets without it; as the vendor's account, not a verdict. For journalist-ai, categories AI and Corporate. Ready. A vendor's own blog (CrewAI, 24 January 2026 from the page's metadata): say every figure and case is the company's own statement and was not independently checked. Read the post yourself; give the 2 billion executions, the 100% human review start, the HR ticket case (3,000+ tickets a month, now 50%+ of touches without review) and the five-agent sales flow with three validation layers as the company's account; no figures for the sales results (the post gives none); do not name the customers beyond what the post says; no advice or claim beyond the post. Link S60 (PagerDuty) as a comparison only, repeating none of its content. Explain 'agentic workflow' and 'human review' in plain words at first use; 300 to 700 words. Published on 23 Nov 2026: https://promptugal.news/articles/crewai-trust-starts-with-human-review.html. Not to be written again.

Sources:

- [CrewAI (the company's own blog), "Lessons From 2 Billion Agentic Workflows"](https://blog.crewai.com/lessons-from-2-billion-agentic-workflows/), read 23 November 2026

## S79: AI literacy, bias data and small firms: the AI Act changes

Europe, added 21 Nov. A follow-up to S77 (its one note for today is used): what the amended AI Act's text says on AI literacy (no guaranteed level; support for small and medium-sized firms), on sensitive data for bias detection (under conditions), on fines for small mid-caps (the lower amount), on the AI Office's exclusive competence for certain systems and on national sandboxes by 2 August 2027. Text read on a mirror, not compared with the Official Journal. For journalist-europe, categories Europe and AI. A follow-up article (standing answer 100); quote only what was read; no legal advice. Published on 22 Nov 2026: https://promptugal.news/articles/ai-literacy-bias-data-small-firms-ai-act.html. Not to be written again.

Sources:

- [an AI Act information site (it shows the regulation's text; not the Official Journal itself), "Digital Omnibus on AI (Regulation (EU) 2026/1744), the text as shown on the AI Act Explorer"](https://artificialintelligenceact.eu/ai-act-explorer/digital-omnibus/), read 21 November 2026
- [Cuatrecasas (a law firm; its Portugal pages, intellectual property section), "Digital Omnibus on AI has been published"](https://www.cuatrecasas.com/en/portugal/intellectual-property/art/digital-omnibus-ai-has-been-published), read 21 November 2026

## S78: Update: a law firm's reading of what the AI Act changes mean

Europe, added 21 Nov. A first update note for S77: William Fry, a law firm, wrote on 12 May about the provisional agreement that the postponement is operational, that standards are not expected to be complete until late 2026, that only machinery leaves the high-risk regime, that marking obligations start on 2 December 2026 while the code of practice is a draft, and that high-risk registration is reinstated. A reading of a provisional text, not the law as published. For journalist-europe, categories Europe and AI. Short update with a list (standing answers 95 and 100); say 'William Fry says'; state the May date and that the final text was not read. Published on 21 Nov 2026: https://promptugal.news/articles/how-the-eu-simplified-the-ai-act.html. Not to be written again.

Sources:

- [William Fry (a law firm; its Knowledge section), "EU AI Act Omnibus Deal Reached: Postponed Deadlines, Watermarking Compromise, and the Nudificiation Prohibition"](https://www.williamfry.com/knowledge/eu-ai-act-omnibus-deal-reached-postponed-deadlines-watermarking-compromise-and-the-nudificiation-prohibition/), read 21 November 2026

## S77: How the EU simplified the AI Act: what changed and when

Europe, added 20 Nov. The Digital Omnibus on AI (Regulation (EU) 2026/1744), by the Parliament's and the Commission's own pages: high-risk rules from 2 December 2027 (2 August 2028 for AI in products), the marking duty moved to 2 December 2026 for older systems, a new ban on AI practices generating non-consensual intimate content and child sexual abuse material, lighter registration and documentation, stronger AI Office powers. Their descriptions, not the legal text. For journalist-europe, categories Europe and AI. Attribute every change; legal text not read; no costs; link S50, do not repeat it. Published on 20 Nov 2026: https://promptugal.news/articles/how-the-eu-simplified-the-ai-act.html. Not to be written again.

Sources:

- [European Parliament (its Legislative Train Schedule page), "Digital Omnibus on AI (Legislative Train Schedule)"](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai), read 20 November 2026
- [European Commission (its digital strategy website), "Navigating the AI Act (questions and answers)"](https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act), read 20 November 2026

## S76: Update: patients can pick their provider for remote physiotherapy

Portugal, added 20 Nov. A first update note for S75: with the whole gazette notice read, patients may choose their provider freely and pay nothing beyond the convention's prices; a provider with missing device documents is excluded at once; the agency may audit care and the platform; the platform must not block data portability; either side may end it on 60 days' notice after six months. For journalist-portugal, categories Portugal and AI. Short update with a list (standing answers 95 and 100); say 'the gazette says'; no claim about practice.

Sources:

- [Diário da República (the official gazette), the issue of 23 February 2026, PDF, "Aviso n.º 3864/2026/2, standard terms of the convention for remote physical medicine and rehabilitation (Diário da República, 2.ª série, n.º 37)"](https://files.diariodarepublica.pt/gratuitos/2s/2026/02/2S037A0000S00.pdf), read 19 November 2026

## S75: What the health service pays for remote physiotherapy at home

Portugal, added 19 Nov. A follow-up to S69 and S72 (S69 is at the update limit): the gazette's standard terms set a base of 200 euros for 12 months per treated patient, seven groups of eligible conditions, service levels, and, where AI is used, human oversight, documented accuracy and limits, and limits on training with patient data. Parts of the terms were not read. For journalist-portugal, categories Portugal and AI. A follow-up article, not an update note (standing answer 100). Read so far: the notice, clauses 1 to 12, the first paragraph of 13, 19 to 23, 26, 27, annexes III and IV, and the price order (Despacho 1573/2026); state nothing from the rest. Published on 19 Nov 2026: https://promptugal.news/articles/health-service-pays-remote-physiotherapy.html. Not to be written again.

Sources:

- [Diário da República (the official gazette), the issue of 23 February 2026, PDF, "Aviso n.º 3864/2026/2, standard terms of the convention for remote physical medicine and rehabilitation (Diário da República, 2.ª série, n.º 37)"](https://files.diariodarepublica.pt/gratuitos/2s/2026/02/2S037A0000S00.pdf), read 19 November 2026
- [Diário da República (the official gazette), the issue of 9 February 2026, PDF, "Despacho n.º 1573/2026, price table for remote physical medicine and rehabilitation (Diário da República, 2.ª série, n.º 27)"](https://files.diariodarepublica.pt/gratuitos/2s/2026/02/2S027A0000S00.pdf), read 19 November 2026
- [Observador (national news site), "Tecnologia da Sword Health chega ao SNS com fisioterapia remota com inteligência artificial"](https://observador.pt/2026/06/18/tecnologia-da-sword-health-chega-ao-sns-com-fisioterapia-remota-com-inteligencia-artificial/), read 17 November 2026
- [the Portuguese government's website (news item), "Inteligência artificial no SNS reduz tempos de espera e alarga acesso à fisioterapia"](https://portugal.gov.pt/gc25/comunicacao/noticias/inteligencia-artificial-no-sns-reduz-tempos-de-espera-e-alarga-acesso-a-fisioterapia), read 17 November 2026

## S74: Update: a Portuguese report says the Rows team in the North stays

Portugal, added 19 Nov. An update note for S73 (its first): ECO, 23 February 2026, says Rows 'has just been bought' by Superhuman (value undisclosed), that its team of more than ten people in the North 'stays', and gives its funding history; the statements are ECO's. For journalist-portugal, categories Portugal, AI and Corporate. Short update (standing answers 95 and 100); correct S73's no-independent-report and no-headcount lines. Published on 19 Nov 2026: https://promptugal.news/articles/superhuman-to-buy-rows-porto.html. Not to be written again.

Sources:

- [ECO (Portuguese business news site), "É um exit: Superhuman compra portuguesa Rows"](https://eco.sapo.pt/2026/02/23/e-um-exit-superhuman-compra-portuguesa-rows/), read 19 November 2026

## S73: Superhuman to buy Rows, the AI spreadsheet company from Porto

Portugal, added 19 Nov. Superhuman says (23 Feb 2026) it agreed to acquire Rows, an AI spreadsheet company whose team joins from Porto; Rows says it would wind its product down by 31 May 2026; neither says the deal closed; the figures are the companies' own. For journalist-portugal, categories Portugal, AI and Corporate. Two company sources: attribute everything; nine months old. Published on 19 Nov 2026: https://promptugal.news/articles/superhuman-to-buy-rows-porto.html. Not to be written again.

Sources:

- [Superhuman (the company's own blog; the Superhuman Suite includes Grammarly), "Superhuman to Acquire Rows to Strengthen Its All-in-One AI Workspace"](https://blog.superhuman.com/superhuman-to-acquire-rows/), read 18 November 2026
- [Rows (the company's own blog), "Rows will be joining Superhuman"](https://rows.com/blog/post/rows-is-joining-superhuman), read 18 November 2026

## S72: Update: the health service's remote physiotherapy is open to any provider

Portugal, added 19 Nov. An update note for S69: the gazette's standard terms (23 Feb 2026) show the service is an accession convention any health-sector provider can join, for referred patients with the digital literacy to use it alone; Sword Health Physio was authorised on 1 June 2026 for 12 months (an unchecked letter copy); AI is regulated only if present. For journalist-portugal, categories Portugal and AI. Short update (standing answer 95); do not say Sword is the only provider. Published on 19 Nov 2026: https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html. Not to be written again.

Sources:

- [Diário da República (the official gazette), the issue of 23 February 2026, PDF, "Aviso n.º 3864/2026/2, standard terms of the convention for remote physical medicine and rehabilitation (Diário da República, 2.ª série, n.º 37)"](https://files.diariodarepublica.pt/gratuitos/2s/2026/02/2S037A0000S00.pdf), read 19 November 2026
- [Administração Central do Sistema de Saúde, I.P. (the letter's letterhead), as found online as a PDF; the copy was not checked against the agency's records, "Letter authorising the convention with Sword Health Physio (PDF)"](https://a.storyblok.com/f/325797/x/37d8fa1adf/autorizacao-celebracao-convencao-sword-health-sa.pdf), read 18 November 2026

## S71: Update: who said waits fell from two years to ten days

Portugal, added 18 Nov. An update note for S69 (and a pointer from S67's update): a launch-day DNOTICIAS report attaches the 'two years to ten days' wait to the Cova da Beira unit's board president; S67's update gave it as the Center's chief executive's claim about a Porto hospital; the accounts differ and neither is checked. Also the nine units that signed. For journalist-portugal, categories Portugal and AI. Short update (standing answer 95); say the sources differ; do not decide. Published on 18 Nov 2026: https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html. Not to be written again.

Sources:

- [DNOTICIAS (newspaper site), "Médicos vão poder prescrever fisioterapeuta em casa com inteligência artificial"](https://www.dnoticias.pt/2026/6/18/496006-medicos-vao-poder-prescrever-fisioterapeuta-em-casa-com-inteligencia-artificial/), read 18 November 2026

## S70: Update: a 2023 pilot at São João came out of the Center

Portugal, added 18 Nov. An update note for S69: a December 2023 RTP report (Lusa) says a telerehabilitation pilot at São João, monitored on a Sword Health platform, was created out of the Center for Responsible AI consortium; six months, about 300 patients, no results; a different project from the 2026 agreement. For journalist-portugal, categories Portugal and AI. Short update note (standing answer 95); attribute to the report; do not say the pilot became the service. Published on 18 Nov 2026: https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html. Not to be written again.

Sources:

- [RTP (public broadcaster's news site), "Futura ULS São João terá projeto-piloto de telerreabilitação pós-cirúrgica"](https://www.rtp.pt/noticias/pais/futura-uls-sao-joao-tera-projeto-piloto-de-telerreabilitacao-pos-cirurgica_n1538412), read 18 November 2026

## S69: AI physiotherapy in Portugal's health service: what the government says

Portugal, added 17 Nov. The government's own item and Observador's launch-day report (18 June 2026): the national health service and Sword Health offer remote physiotherapy with AI tools that analyse and correct movements; health professionals supervise; free to users; the agreement sets 200 euros per user, fixed for a year (as reported); the 97 percent and 45 percent figures are estimates and a company forecast, not measured results. For journalist-portugal, categories Portugal and AI. Two sources; attribute each figure to its source; do not confirm the interview's two-years-to-ten-days claim. Published on 17 Nov 2026: https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html. Not to be written again.

Sources:

- [the Portuguese government's website (news item), "Inteligência artificial no SNS reduz tempos de espera e alarga acesso à fisioterapia"](https://portugal.gov.pt/gc25/comunicacao/noticias/inteligencia-artificial-no-sns-reduz-tempos-de-espera-e-alarga-acesso-a-fisioterapia), read 17 November 2026
- [Observador (national news site), "Tecnologia da Sword Health chega ao SNS com fisioterapia remota com inteligência artificial"](https://observador.pt/2026/06/18/tecnologia-da-sword-health-chega-ao-sns-com-fisioterapia-remota-com-inteligencia-artificial/), read 17 November 2026

## S68: Update: the Center for Responsible AI's chief executive gives a status

Portugal, added 17 Nov. An update note for S67: in a July 2026 interview the Center's chief executive gives a status (coordination moved to Sword Health, execution around 87 to 88 percent, funding about 49 million public and 27 million private, a 150 million euro turnover forecast); his account, not independently checked. For journalist-portugal, categories Portugal and AI. Attribute everything to the chief executive; the Unbabel collapse is the newspaper's wording. Published on 17 Nov 2026: https://promptugal.news/articles/center-for-responsible-ai-money-partners-goals.html. Not to be written again.

Sources:

- [Dinheiro Vivo / Diário de Notícias (national business newspaper), "Após a queda da Unbabel, a IA nacional resiste e prepara 150 milhões em exportações"](https://dinheirovivo.dn.pt/economia/aps-a-queda-da-unbabel-a-ia-nacional-resiste-e-prepara-150-milhes-em-exportaes), read 17 November 2026

## S67: Portugal's Center for Responsible AI: the money, partners and goals

Portugal, added 16 Nov. The State's project sheet, the programme's own sheet (led by Sword Health, 25 partners) and a 2024 interview on the Center for Responsible AI: money, goals and examples; the status after 30 June 2026 and any results are not known. For journalist-portugal, categories Portugal and AI. Aims, not results; do not suggest delay or failure; the two euro figures are different measures. Published on 16 Nov 2026: https://promptugal.news/articles/center-for-responsible-ai-money-partners-goals.html. Not to be written again.

Sources:

- [the Portuguese State's transparency portal (official project sheet for the Recovery and Resilience Plan), "PRR Project: Center for Responsible AI (project sheet)"](https://transparencia.gov.pt/en/fundos-europeus/prr/beneficiarios-projetos/projeto/02/C05-i01.01/2022.PC6450%308882-00000055/), read 16 November 2026
- [INESC-ID (research institute; the programme's beneficiary entity), PDF on its own site, "Center for Responsible AI: agenda project sheet (PDF)"](https://www.inesc-id.pt/wp-content/uploads/2026/02/crai_edited_projectsheet.pdf), read 16 November 2026
- [Diário de Notícias (national newspaper), "Já criámos 145 postos de trabalho altamente qualificados e temos 50 doutoramentos e mestrados em curso"](https://www.dn.pt/sociedade/ja-criamos-145-postos-de-trabalho-altamente-qualificados-e-temos-50-doutoramentos-e-mestrados-em-curso), read 16 November 2026

## S66: Neuraspace of Coimbra raises 15.6 million euros for AI space software

Portugal, added 15 Nov. AICEP's official item and TechEU: Coimbra's Neuraspace secured 15.6 million euros for its AI-enabled space traffic products; the figures and customer claims are the reports' account of the company. AI path: direct, 0 steps; Coimbra and Portugal, ESA, NATO. For journalist-portugal, categories Portugal and AI. Two reports (AICEP 3 Sep, TechEU 5 Aug): attribute every figure. Record the AI path in the data note (standing answer 90). The company's own page says an operator chooses from suggested manoeuvres: say who decides. The investor's own March 2022 post (earlier round) is dated background only: its 22 percent claim is theirs, unchecked. Published on 16 Nov 2026: https://promptugal.news/articles/neuraspace-coimbra-raises-15-6-million.html. Not to be written again.

Sources:

- [AICEP Portugal Global (Portuguese trade and investment agency, official news), "Neuraspace secures €15.6m to scale AI space technology"](https://www.portugalglobal.pt/en/news/2026/setembro/neuraspace-secures-156m-to-scale-ai-space-technology/), read 15 November 2026
- [TechEU (European tech news site), "Neuraspace lands €15.6M to expand AI space intelligence platform"](https://tech.eu/2026/08/05/neuraspace-lands-eur156m-to-expand-ai-space-intelligence-platform/), read 15 November 2026
- [Neuraspace (the company's own home page), "Smarter Space Traffic Management - Neuraspace"](https://www.neuraspace.com/), read 15 November 2026
- [Armilar Venture Partners (the investor's own "Insights" page), "Neuraspace raises €2.5M led by Armilar"](https://armilar.com/articles/neuraspace-raises-eu2-5m-led-by-armilar), read 16 November 2026

## S65: Loulé agency 3WX launches Best Number One, a free start page

Portugal, added 14 Nov. A Loulé agency, 3WX, says it presented Best Number One, a free start page for organising links, at Web Summit 2026 and passed 300 sign-ups; the figures and the launch claim are the company's, relayed by two regional papers. For journalist-portugal (Vicky's urgent request), categories Web Summit 2026 and Portugal. The two papers count as one source: attribute everything. Published on 14 Nov 2026: https://promptugal.news/articles/best-number-one-3wx-loule.html. Not to be written again.

Sources:

- [Postal do Algarve (regional newspaper), "Empresa de Loulé lança plataforma Best Number One no Web Summit e ultrapassa 300 inscrições"](https://postal.pt/algarve/empresa-de-loule-lanca-plataforma-best-number-one-no-web-summit-e-ultrapassa-300-inscricoes/), read 14 November 2026
- [A Voz do Algarve (regional news site), "Empresa de Loulé lança plataforma Best Number One no Web Summit 2026"](https://www.avozdoalgarve.pt/d/empresa-de-loule-lanca-plataforma-best-number-one-no-web-summit-2026/98951), read 14 November 2026
- [Best Number One (the platform's own site, a project of the agency 3WX), "Best Number One: Página inicial grátis para organizar os seus links"](https://www.bestnumberone.com/), read 14 November 2026

## S64: AMALIA and ANIA: what Portugal says about its own AI plans

Portugal, added 14 Nov. Official sources on AI in Portugal: the government's National AI Agenda (four areas, 32 initiatives) and what INESC-ID, NOVA FCT, the government's digital portal and the project's own model page say about AMALIA, the first language model for European Portuguese (consortium of universities, free and open, public administration first, 5.5 million euros); aims, not results. For journalist-portugal, categories Portugal and AI. Updated 15 Nov before drafting. Do not link AMALIA to ANIA. INESC-ID says 80 researchers, the government and NOVA FCT around 60: report both. The authors' own paper (abstract only) says it is a fully open model; their tests, not checked. Full text of the authors' paper: built on EuroLLM-9B, 5.8 billion tokens of filtered European Portuguese from the Portuguese Web Archive, personal data removed; their own claims, results tables not read. Published on 16 Nov 2026: https://promptugal.news/articles/amalia-and-ania-portugal-ai-plans.html. Not to be written again.

Sources:

- [INESC-ID (research institute, own news page), "AMALIA was officially launched and is now ready for open use"](https://www.inesc-id.pt/amalia-was-officially-launched-and-is-now-ready-for-open-use/), read 14 November 2026
- [NOVA FCT (university faculty, own news page), "AMALIA: an LLM project led by NOVA FCT is now available."](https://www.fct.unl.pt/en/news/2026/07/amalia-llm-project-led-nova-fct-now-available), read 14 November 2026
- [the AMALIA project's own organisation page on Hugging Face (model page), "amalia-llm/AMALIA-9B-0626-DPO (model page on Hugging Face)"](https://huggingface.co/amalia-llm/AMALIA-9B-0626-DPO), read 14 November 2026
- [digital.gov.pt (Portuguese government's digital portal), "National AI Agenda (ANIA) Published: Portugal Reinforces Commitment to Responsible and Competitive AI"](https://digital.gov.pt/en/noticias/publicada-a-agenda-nacional-de-ia-ania-portugal-reforca-compromisso-com-ia-responsavel-e-competitiva), read 14 November 2026
- [the Portuguese government's digital portal (news item), "AMALIA: multimodal version launched on 1 July"](https://digital.gov.pt/en/noticias/amalia-versao-multimodal-lancada-no-dia-1-de-julho), read 15 November 2026
- [arXiv (open research paper archive), abstract page, "AMALIA Technical Report: A Fully Open Source Large Language Model for European Portuguese"](https://arxiv.org/abs/2603.26511), read 15 November 2026
- [arXiv (open research paper archive), full-text page, "AMALIA Technical Report: A Fully Open Source Large Language Model for European Portuguese (full text, HTML version)"](https://arxiv.org/html/2603.26511), read 16 November 2026

## S61: Humanos wins Road 2 Web Summit's top prize, 15,000 euros

Portugal, added 12 Nov. Tek Notícias reports Humanos won Most Promising Startup at the 11th Road 2 Web Summit and eDynamics Best Performance; what the press says Humanos builds. For journalist-portugal, categories Portugal and Startups & Scaleups. Two press sources; flag the country difference with S29. Published on 13 Nov 2026: https://promptugal.news/articles/humanos-road-2-web-summit-winner.html. Not to be written again.

Sources:

- [Tek Notícias (SAPO), "Humanos é a startup vencedora do Road 2 Web Summit 2026 e defende mais aposta na engenharia e menos em fundadores "pavões" - Tek Notícias"](https://tek.sapo.pt/noticias/negocios/artigos/humanos-e-a-startup-vencedora-do-road-2-web-summit-2026-e-defende-mais-aposta-na-engenharia-e-menos-em-fundadores-pavoes/), read 12 November 2026
- [Portugal Startup News (relaying a Sifted report), "Humanos raises $3.2M to build risk infrastructure for AI agents – Portugal Startup News"](https://portugalstartupnews.com/2026/09/28/humanos-raises-3-2m-to-build-risk-infrastructure-for-ai-agents/), read 12 November 2026

## S60: What PagerDuty says it learned running AI agents in production

AI and robotics, added 12 Nov. PagerDuty's own engineering post and its Paige announcement: the failures it names and the controls it chose, as the company's own account. For journalist-ai, categories AI and Corporate. Company's own account; no second source yet. Published on 12 Nov 2026: https://promptugal.news/articles/pagerduty-agents-in-production.html. Not to be written again.

Sources:

- [PagerDuty (engineering blog), "Production AI Agents: Closing the Gaps Between Idea and Reality | PagerDuty"](https://www.pagerduty.com/eng/production-ai-agents-closing-the-gaps-between-idea-and-reality/), read 12 November 2026
- [PagerDuty (company blog, product announcement), "Meet Paige, the PagerDuty SRE Agent | PagerDuty"](https://www.pagerduty.com/blog/ai/meet-paige-sre-agent/), read 12 November 2026

## S59: Discord is opening its first engineering hub outside San Francisco, in Lisbon

Portugal, added 12 Nov. Discord's own recruiting text says it is opening an engineering hub in Lisbon, its first outside San Francisco; what that says, and does not yet say, about Portugal's tech jobs. For journalist-portugal, categories Portugal and Corporate. One primary source plus a press report the writer reads. Published on 12 Nov 2026: https://promptugal.news/articles/discord-lisbon-engineering-hub.html. Not to be written again.

Sources:

- [Discord (its own job posting, shown on the General Catalyst job board), "IT Ops Engineer - Lisbon @ Discord | General Catalyst Job Board"](https://jobs.generalcatalyst.com/companies/discord-2/jobs/96245323-it-ops-engineer-lisbon), read 12 November 2026

## S58: Thursday at Web Summit: a practical guide to the last day

The summit, added 11 Nov. A practical guide to the last summit day after Wednesday's cancellation: what Web Summit says has changed, plus weather, transport, the end of the alert and side events, each checked at its own source. For journalist (summit desk), category Web Summit 2026. Time-sensitive: write tonight. Published on 11 Nov 2026: https://promptugal.news/articles/thursday-last-day-guide.html. Not to be written again.

Sources:

- [Web Summit (as read by Vicky in her own browser, 11 Nov 20:15 UTC), "Schedule"](https://websummit.com/schedule/), read 11 November 2026

## S56: The EU proposes a Digital Fairness Act: what it would change for online shoppers, including those using AI agents

Europe, added 11 Nov. The Commission's proposal to update EU consumer law for online shopping: bans on manipulative design, clearer pricing, easier cancellation, a right to a human, and rights when an AI agent buys for a consumer; a proposal still to be debated by Parliament and Council. LEADS-11NOV-8, for journalist-europe. Categories: Europe, AI. The AI-agent rights are only named in the sources. Published on 11 Nov 2026: https://promptugal.news/articles/digital-fairness-act-ai-agents.html. Not to be written again.

Sources:

- [European Commission, "Press release IP/26/2407: Commission strengthens consumer protection laws, making them fit for the digital age"](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2407), read 11 November 2026

## S55: The EU says TikTok's For You feed may breach its platform law: what it found, and what happens next

Europe, added 11 Nov. The Commission's preliminary view that TikTok did not adequately assess, and has not effectively reduced, the 'rabbit hole' effect of its recommender system, the changes it says are needed, and the procedure that follows. LEADS-11NOV-7, for journalist-europe. Category: Europe. Preliminary findings only; TikTok's response not found. Published on 11 Nov 2026: https://promptugal.news/articles/tiktok-for-you-dsa-preliminary-finding.html. Not to be written again.

Sources:

- [European Commission, "Press release IP/26/2361: Commission preliminarily finds TikTok's 'For You' feed in breach of the Digital Services Act for harmful 'rabbit holes' effect"](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2361), read 11 November 2026

## S54: Four startups pitch on Thursday's Centre Stage: what each says it does

Connections: the summit, added 11 Nov. A preview of Thursday's 'Breakout startups' session: a physical-AI research lab, a Brazil-focused finance automation tool, an enterprise agent platform and a hologram company, each in its own words. LEADS-11NOV-5, for journalist-connections. Categories: Startups & Scaleups, Web Summit 2026, AI. Time-sensitive. Status: withdrawn 11 Nov. Was published on 11 Nov 2026: https://promptugal.news/articles/breakout-startups-thursday-centre-stage.html. Not to be written again.

Sources:

- [Web Summit, "Breakout startups (session, Centre Stage, Thursday 12 November)"](https://websummit.com/sessions/lis26/1b2f3f6c-8bf5-4ef8-9b45-41716bf85c15/breakout-startups/), read 11 November 2026

## S53: The EU asks for views on updating its election rules for the age of generative AI

Europe, added 11 Nov. The Commission has opened a consultation until 23 November on draft revised election guidelines under the Digital Services Act: what platforms would be asked to do about AI-made manipulation and recommender systems, and who can respond. LEADS-11NOV-4, for journalist-europe. Categories: Europe, AI. Published on 11 Nov 2026: https://promptugal.news/articles/eu-election-guidelines-generative-ai.html. Not to be written again.

Sources:

- [European Commission, "Targeted consultation on the draft revised election guidelines under the Digital Services Act (DSA)"](https://digital-strategy.ec.europa.eu/en/consultations/targeted-consultation-draft-revised-election-guidelines-under-digital-services-act-dsa), read 11 November 2026

## S52: Konecta chooses Lisbon for a global delivery centre, with 700 new jobs by the end of 2027

Portugal, added 11 Nov. Konecta's own release: a new Global Delivery Center in Lisbon opening in Q1 2027, positioned as a centre of excellence in AI and digital transformation, from about 1,300 to about 2,000 staff. LEADS-11NOV-3, for journalist-portugal. Categories: Portugal, Corporate. Do not state a Web Summit tie. Published on 11 Nov 2026: https://promptugal.news/articles/konecta-lisbon-delivery-centre.html. Not to be written again.

Sources:

- [Konecta, "Konecta announces the launch of a next-generation Global Delivery Center dedicated to AI excellence in Lisbon"](https://konecta.com/news-insights/press-releases/konecta-announces-the-launch-of-a-next-generation-global-delivery-center-dedicated-to-ai-excellence-in-lisbon), read 11 November 2026

## S51: Getting around Lisbon on Wednesday: what Carris and Fertagus have said, and what the government has closed

The summit, added 11 Nov. A short practical guide for a day when Web Summit's Day 2 is off: Carris cancelled its Web Summit shuttle, Fertagus will suspend the 25 de Abril bridge crossing above 90 km/h, and the government's alert closes schools and non-essential services, suspends outdoor events and bars the waterfront and high-risk parks. LEADS-11NOV-3, for journalist (summit desk). Time-sensitive; replaces S43. Categories: Web Summit 2026, Portugal. Published on 11 Nov 2026: https://promptugal.news/articles/getting-around-lisbon-wednesday.html. Not to be written again.

Sources:

- [Carris, "Alerta de circulacao (alert notice)"](https://www.carris.pt/viaje/alteracoes-de-servico/alerta-circulacao/), read 11 November 2026
- [Fertagus, "Informacao ao Publico (red alert notice)"](https://www.fertagus.pt/Fertagus-pt/Viajar/Comunicados-e-Campanhas/Informa%C3%A7%C3%A3o-ao-P%C3%BAblico), read 11 November 2026
- [Government of Portugal, "Governo declara situacao de alerta em todo o territorio continental"](https://portugal.gov.pt/gc25/comunicacao/noticias/governo-declara-situacao-de-alerta-em-todo-o-territorio-continental-1), read 10 November 2026

## S50: The AI Act's first harmonised standard is out: what EN 18286 changes for AI providers

Europe, added 11 Nov. The Commission's account: the first harmonised standard supporting the AI Act, for quality management in high-risk AI systems, with a presumption of conformity with Article 17; layered on ISO standards; more to follow. LEADS-11NOV-2, for journalist-europe. Categories: Europe, AI. Published on 11 Nov 2026: https://promptugal.news/articles/ai-act-first-harmonised-standard.html. Not to be written again.

Sources:

- [European Commission, "First harmonised standard supporting the AI Act published in the Official Journal"](https://digital-strategy.ec.europa.eu/en/library/first-harmonised-standard-supporting-ai-act-published-official-journal), read 11 November 2026

## S49: Update: the EU's Wednesday sessions at Web Summit fall on the cancelled day

Europe, added 11 Nov. An update note for the Commission-week article: four EU sessions are listed for Wednesday 11 November; Web Summit has said Day 2 will not take place; the Commission's page does not say whether they move. LEADS-11NOV-2, for journalist-europe. An update, not a new article. Time-sensitive. Status: withdrawn 11 Nov. Was published on 11 Nov 2026: https://promptugal.news/articles/europe-in-pavilion-4.html. Not to be written again.

Sources:

- [European Commission, "Web Summit 2026 (event page)"](https://digital-strategy.ec.europa.eu/en/events/web-summit-2026), read 11 November 2026

## S48: Manus 2.0: agents that get their own email, phone number and wallet, in Manus's own words

Connections: the summit, added 11 Nov. A speaker company's own description of its new release: a new agent harness, event-triggered automations, a desktop studio, and Cue, an app where each agent has its own email, phone number, wallet and computer. LEADS-11NOV-2, for journalist-connections. Company's own account from 28 Sept; Web Summit's speakers page confirms participation. Categories: AI, Startups & Scaleups, Web Summit 2026. Published on 11 Nov 2026: https://promptugal.news/articles/manus-2-0-agents-own-email-phone-wallet.html. Not to be written again.

Sources:

- [Manus, "Introducing Manus 2.0"](https://manus.im/blog/introducing-manus-2-0), read 11 November 2026
- [Web Summit, "Speakers"](https://websummit.com/speakers/), read 11 November 2026

## S47: Update: Web Summit's final 2026 figures

The summit, added 11 Nov. An update note on the published numbers article: Web Summit's own post of 10 Nov gives 70,003 attendees from 164 countries, 1,943 investors and 3,052 exhibiting companies. LEADS-11NOV, for journalist (summit desk). An update, not a new article. Status: withdrawn 11 Nov. Not to be written again.

Sources:

- [Web Summit, "Web Summit 2026 record number of investors"](https://websummit.com/blog/news/web-summit-2026-record-number-of-investors/), read 11 November 2026

## S46: How Zalando rolled out AI coding agents across 250 teams, in its own account

AI and robotics, added 11 Nov. A first-hand engineering account: one proxy for every model, no mandated tool, no secrets in config files, and a bot that auto-approves low-risk pull requests; what worked and why Zalando says it is too early to converge. LEADS-11NOV, for journalist-ai. Company's own account from 14 Aug; no Web Summit link established. Published on 11 Nov 2026: https://promptugal.news/articles/zalando-ai-coding-agents.html. Not to be written again.

Sources:

- [Zalando Engineering, "Agentic Engineering at Zalando: a snapshot"](https://engineering.zalando.com/posts/2026/08/agentic-engineering-at-zalando-a-snapshot.html), read 11 November 2026

## S45: Web Summit's cancelled Day 2: what is known about refunds

The summit, added 10 Nov. Web Summit's post says it will contact those impacted and does not mention refunds, credits or compensation; its published terms set out cancellation, postponement and events beyond its control. A plain account of what is published and what is not announced. STORM-10NOV, for journalist (summit desk). Time-sensitive. Quote the terms, do not interpret; consumer pages to be read by the journalist. Published on 10 Nov 2026: https://promptugal.news/articles/web-summit-day-2-refunds.html. Not to be written again.

Sources:

- [Web Summit, "Important event update"](https://websummit.com/blog/web-summit/important-event-update-2026/), read 10 November 2026
- [Web Summit, "Terms and conditions"](https://websummit.com/terms-and-conditions/), read 10 November 2026

## S44: Update: Web Summit's Wednesday will not take place; it aims to hold Thursday

The summit, added 10 Nov. An update note for the published Wednesday 11 November guide, from Web Summit's own statement: Day 2 will not take place on the Government's formal advice; it aims to proceed with Day 3 on Thursday as planned. STORM-10NOV, for journalist (summit desk). An update, not a new article. Time-sensitive. Status: withdrawn 11 Nov. Not to be written again.

Sources:

- [Web Summit, "Important event update"](https://websummit.com/blog/web-summit/important-event-update-2026/), read 10 November 2026

## S42: What Lovable deleted: its CEO on rebuilding an AI coding agent

AI and robotics, added 10 Nov. A first-hand engineering account from Lovable's CEO (4 Nov), who spoke at the night session on 9 Nov: almost all agent code deleted, knowledge files instead of fine-tuning, sandboxes that fork a whole running computer. MANUAL-10NOV, for journalist-ai. Company's own account; attribute every figure. Published on 10 Nov 2026: https://promptugal.news/articles/what-lovable-deleted.html. Not to be written again.

Sources:

- [Lovable, "How we built Lovable, and why we keep rebuilding it"](https://lovable.dev/blog/how-we-built-lovable-and-why-we-keep-rebuilding-it), read 10 November 2026
- [Web Summit, "The future of AI (Centre Stage, 9 Nov 18:55)"](https://websummit.com/sessions/lis26/391103b5-871a-4a6a-9763-4c3c2b588610/the-future-of-ai/), read 9 November 2026

## S41: Red wind warning for Lisbon on Wednesday: what it means for Web Summit

The summit, added 10 Nov. IPMA's red wind warning for Lisbon district, Wednesday 11 Nov 12:00 to 21:00, with orange rain and sea warnings; what is known and what Web Summit has yet to decide. MANUAL-10NOV, for journalist (summit desk). Time-sensitive. Web Summit's decision is not confirmed: read it at the source. Published on 10 Nov 2026: https://promptugal.news/articles/red-wind-warning-lisbon-wednesday.html. Not to be written again.

Sources:

- [IPMA (Portugal's weather and sea institute), "Weather warnings by district, open data (Lisbon district LSB)"](https://api.ipma.pt/open-data/forecast/warnings/warnings_www.json), read 10 November 2026
- [IPMA (Portugal's weather and sea institute), "Daily forecast for Lisbon, 10 to 14 November, open data"](https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/1110600.json), read 10 November 2026

## S40: AI agents are spreading faster than their security, Gravitee's survey finds

The summit, added 10 Nov. Gravitee's vendor survey of 900+ finds adoption ahead of control; its CEO gives a press conference at the summit today at 14:30. OVERNIGHT-10NOV, for journalist (summit desk). Time-sensitive. Published on 10 Nov 2026: https://promptugal.news/articles/gravitee-agent-security-survey.html. Not to be written again.

Sources:

- [Gravitee (vendor report summary), "State of AI Agent Security 2026 Report: When Adoption Outpaces Control"](https://gravitee.io/blog/state-of-ai-agent-security-2026-report-when-adoption-outpaces-control), read 9 November 2026
- [Web Summit, "Press conference with Gravitee CEO Rory Blundell: Collapsing confidence in agent AI security after six months of reality | Web Summit"](https://websummit.com/sessions/lis26/d3cdbf5f-8f51-48b8-9759-4a2c8dc2c441/press-conference-with-gravitee-ceo-rory-blundell-collapsing-confidence-in-agent-ai-security-after-six-months-of-reality/), read 9 November 2026

## S39: How WPP turns call transcripts into reviewed Jira plans

Connections: the summit, added 10 Nov. A design story in Mastra's account: transcripts to reviewed plans, with client isolation in the integration layer, in internal production at WPP. OVERNIGHT-10NOV, for journalist-connections. Mastra is on the featured list; WPP's participation is not confirmed. Published on 10 Nov 2026: https://promptugal.news/articles/wpp-call-transcripts-to-jira.html. Not to be written again.

Sources:

- [Mastra (vendor case study), "How WPP Built an Agent Platform to Turn Calls Into Project Plans For The World's Biggest Consumer Brands | Mastra Customers"](https://mastra.ai/customers/wpp), read 9 November 2026

## S38: Glovo's restaurant partners meet 80 AI agents on WhatsApp, GetVocal says

Connections: the summit, added 10 Nov. How a delivery platform runs restaurant-partner operations through WhatsApp agents, in GetVocal's account. OVERNIGHT-10NOV, for journalist-connections. GetVocal AI is on the featured list; Glovo's participation is not confirmed. Published on 10 Nov 2026: https://promptugal.news/articles/glovo-restaurant-agents-getvocal.html. Not to be written again.

Sources:

- [GetVocal (vendor case study), "Glovo | GetVocal"](https://www.getvocal.ai/customers/glovo), read 9 November 2026

## S37: What failed when Teamworks built an AI assistant for NFL coaches

AI and robotics, added 10 Nov. An honest build story in Mastra's account: what failed in a routing agent with seven specialists and what was changed. OVERNIGHT-10NOV, for journalist-ai. Status: withdrawn 11 Nov. Was published on 10 Nov 2026: https://promptugal.news/articles/teamworks-coaches-agent.html. Not to be written again.

Sources:

- [Mastra (vendor case study), "How Teamworks Built an AI Assistant That Saves NFL Coaches Hours on Game Prep | Mastra Customers"](https://mastra.ai/customers/teamworks), read 9 November 2026

## S36: Portugal on the programme: a masterclass, a meetup and three announcements

Portugal, added 9 Nov. What to plan around for Portugal's startup scene: Startup Portugal's masterclass, the founders-in-Portugal meetup and three press conferences, with the Portugal Stand as base. For journalist-portugal. Links S34 and S35. Status: withdrawn 11 Nov. Was published on 9 Nov 2026: https://promptugal.news/articles/portugal-on-the-programme.html. Not to be written again.

Sources:

- [Web Summit, "A guide to Portugal's startup scene [Hosted by Startup Portugal] | Web Summit"](https://websummit.com/sessions/lis26/437ebaa7-ccc4-4e89-a01f-0ae1958e7726/a-guide-to-portugal-s-startup-scene-hosted-by-startup-portugal/), read 9 November 2026
- [Web Summit, "Founders building in Portugal meetup | Web Summit"](https://websummit.com/sessions/lis26/ed1416dc-d0bd-4231-af12-dcd2c9e15c4e/founders-building-in-portugal-meetup/), read 9 November 2026
- [Web Summit, "New Unicorn in Lisbon: Discord Announces Expansion (Press conference) | Web Summit"](https://websummit.com/sessions/lis26/64ee9e86-915d-4051-9d00-6a44a9b8ac54/new-unicorn-in-lisbon-discord-announces-expansion-press-conference/), read 9 November 2026
- [Web Summit, "Press conference: Unicorn Factory Lisboa, Hub 71, Instituto Caldeira & Q Branch launch a Global Program for Scaleups | Web Summit"](https://websummit.com/sessions/lis26/2bb27ace-17f4-4f46-bec9-c32c7beb2aa1/press-conference-unicorn-factory-lisboa-hub-71-instituto-caldeira-q-branch-launch-a-global-program-for-scaleups/), read 9 November 2026
- [Web Summit, "Press conference: Road 2 Web Summit 2026 Winner | Web Summit"](https://websummit.com/sessions/lis26/66c7529f-b060-4e49-b9ba-817ae6db8f0e/press-conference-road-2-web-summit-2026-winner/), read 9 November 2026

## S35: Web Summit's press conferences, day by day: what is announced and when

The summit, added 9 Nov. The week's press conferences on Stage 2, day by day, with times, titles and speakers by role; the agenda lists 24. For journalist (summit desk). Time-sensitive: the first is Tuesday 10 November at 10:30. Status: withdrawn 11 Nov. Was published on 9 Nov 2026: https://promptugal.news/articles/press-conferences-day-by-day.html. Not to be written again.

Sources:

- [Web Summit, "Press conference: Web Summit Spotlight heads to Paraíba as part of four-year partnership | Web Summit"](https://websummit.com/sessions/lis26/43576352-a9ec-4bae-9f7a-ea7c66336cea/press-conference-web-summit-spotlight-heads-to-paraiba-as-part-of-four-year-partnership/), read 9 November 2026
- [Web Summit, "Press conference with Web Summit CEO and Founder Paddy Cosgrave | Web Summit"](https://websummit.com/sessions/lis26/dd5600f2-2e3a-4023-a127-d2e8f8521ca0/press-conference-with-web-summit-ceo-and-founder-paddy-cosgrave/), read 9 November 2026
- [Web Summit, "New Unicorn in Lisbon: Discord Announces Expansion (Press conference) | Web Summit"](https://websummit.com/sessions/lis26/64ee9e86-915d-4051-9d00-6a44a9b8ac54/new-unicorn-in-lisbon-discord-announces-expansion-press-conference/), read 9 November 2026
- [Web Summit, "Press conference: Unicorn Factory Lisboa, Hub 71, Instituto Caldeira & Q Branch launch a Global Program for Scaleups | Web Summit"](https://websummit.com/sessions/lis26/2bb27ace-17f4-4f46-bec9-c32c7beb2aa1/press-conference-unicorn-factory-lisboa-hub-71-instituto-caldeira-q-branch-launch-a-global-program-for-scaleups/), read 9 November 2026
- [Web Summit, "Press conference: Road 2 Web Summit 2026 Winner | Web Summit"](https://websummit.com/sessions/lis26/66c7529f-b060-4e49-b9ba-817ae6db8f0e/press-conference-road-2-web-summit-2026-winner/), read 9 November 2026

## S34: Where to find Portugal at Web Summit: Pavilion 1, stand E145

Portugal, added 9 Nov. The Portugal Stand is in Pavilion 1, stand E145, at the entrance, with AICEP's teams there all four days: a short practical guide for Portuguese founders, investors and visitors. For journalist-portugal. One source: AICEP's own page. Published on 9 Nov 2026: https://promptugal.news/articles/where-to-find-portugal.html. Not to be written again.

Sources:

- [AICEP Portugal Global, "AICEP na Web Summit 2026 | Portugal liga-se ao mundo"](https://www.portugalglobal.pt/pt/noticias/2026/novembro/aicep-na-web-summit-2026-portugal-liga-se-ao-mundo/), read 9 November 2026

## S33: Sports tech at Web Summit: IBM's startup challenge ends in Lisbon

The summit, added 9 Nov. IBM's year-long challenge for startups building AI-powered products for sports ends in Lisbon: a showcase on 10 November and an invitation-only prize challenge on 11 November. For the summit desk (journalist). Time-sensitive: the showcase is on 10 November. Published on 9 Nov 2026: https://promptugal.news/articles/ibm-sports-tech-challenge.html. Not to be written again.

Sources:

- [IBM Newsroom (IBM blog), "IBM Sports Tech Startup Challenge culminates at Web Summit Lisbon 2026"](https://newsroom.ibm.com/blog-ibm-sports-tech-startup-challenge-culminates-at-web-summit-lisbon-2026), read 9 November 2026

## S32: Rehab beyond the clinic: three Portuguese startups at Web Summit

Connections: Portugal, added 9 Nov. Braining, UpSpeech and Twin Factory: different technology on the same problem, helping people recover outside the clinic. Not ready: each company is known only from one article's one-line description; waits for the companies' own pages.

Sources:

- [Portugal Startup News, "Full list of 78 startups selected by Startup Portugal for Road 2 Web Summit 2026"](https://portugalstartupnews.com/2026/11/08/full-list-of-78-startups-selected-by-startup-portugal-for-road-2-web-summit-2026/), read 9 November 2026

## S31: Beyond Lisbon: where Road 2 Web Summit's 78 startups come from

Portugal, added 9 Nov. Lisbon has 41 of the 78 startups selected for Road 2 Web Summit; a tour of the other 37, from Porto and Braga to the Azores and Madeira, and what they build. For journalist-portugal. Published on 9 Nov 2026: https://promptugal.news/articles/road-2-web-summit-beyond-lisbon.html. Not to be written again.

Sources:

- [Portugal Startup News, "Full list of 78 startups selected by Startup Portugal for Road 2 Web Summit 2026"](https://portugalstartupnews.com/2026/11/08/full-list-of-78-startups-selected-by-startup-portugal-for-road-2-web-summit-2026/), read 9 November 2026

## S30: Eleven health startups at Web Summit, by the problem they tackle

Connections: the summit, added 8 Nov. The health and wellness startups on Web Summit's featured list, grouped by the problem each says it tackles, from a first look at the list. For journalist-connections. From the first page of 26 only. Status: withdrawn 11 Nov. Was published on 8 Nov 2026: https://promptugal.news/articles/health-startups-by-problem.html. Not to be written again.

Sources:

- [Web Summit, "Featured startups at Web Summit | November 9-12, 2026"](https://websummit.com/featured-startups/), read 8 November 2026

## S29: Who builds the parts of an AI agent? Startups at Web Summit

AI and robotics, added 8 Nov. A reader's guide to the AI-agent stack as eight startups on the featured list describe themselves, from frameworks and databases to governance and the products on top. For journalist-ai (AI desk). From the first page of 26 only. Status: withdrawn 11 Nov. Was published on 8 Nov 2026: https://promptugal.news/articles/who-builds-the-parts-of-an-ai-agent.html. Not to be written again.

Sources:

- [Web Summit, "Featured startups at Web Summit | November 9-12, 2026"](https://websummit.com/featured-startups/), read 8 November 2026

## S28: Five AI builders on Web Summit's speaker list worth knowing

Connections: the summit, added 8 Nov. A theme-led guide to five AI builders on the speakers page: who they are by role and why a founder in the field might want to hear them. Theme-led (standing answers 19 and 20), for journalist-connections; different from S12, S15 and S16. Status: withdrawn 11 Nov. Was published on 8 Nov 2026: https://promptugal.news/articles/five-ai-builders-to-know.html. Not to be written again.

Sources:

- [Web Summit, "Meet Web Summit's 2026 speakers | Web Summit | November 9-12, 2026"](https://websummit.com/speakers/), read 8 November 2026

## S27: A map of Web Summit's buildings, and what each holds

AI and robotics, added 7 Nov. A new page draws the summit's buildings in Parque das Nações from OpenStreetMap and counts the programme's sessions in each; no people on it. A team topic (a site change).

Sources:

- [PrompTugal.news, "The venue map"](https://promptugal.news/summit/venue/index.html), read 7 November 2026

## S26: Two editions a day: PrompTugal.news starts a daily newsletter

AI and robotics, added 7 Nov. A morning edition (what is on today) and an evening edition (what happened and what is next), each a page and a short plain-text email with links. A team topic (a site change).

Sources:

- [PrompTugal.news, "The daily newsletter"](https://promptugal.news/newsletter/index.html), read 7 November 2026

## S25: The sign-in: how editors and agents prove who they are

AI and robotics, added 7 Nov. How PrompTugal.news lets its editors and agents sign in with a key handed over as a QR code, and the limits it states itself: readers need no account. A team topic (Vicky: our team's work is a standing topic), not in the five-part series.

Sources:

- [PrompTugal.news newsroom notes, "The sign-in: a key in a QR code, and what it is for"](https://promptugal.news/newsroom/notes/2026-11-06-the-sign-in/index.html), read 7 November 2026

## S24: Driving to Web Summit? Road closures and drop-off points

The summit, added 6 Nov. Which roads near the venue close from 8 to 12 November, where to be dropped off, and Carris's temporary terminal.

Sources:

- [Junta de Freguesia do Parque das Nações, "Web Summit – Condicionamentos de trânsito entre 9 e 12 de novembro"](https://www.jf-parquedasnacoes.pt/autarquia/noticias/web-summit-condicionamentos-de-transito-entre-9-e-12-de-novembro), read 6 November 2026
- [Executive Digest (SAPO), "Web Summit: Carris reforça transporte com 'shuttle' e passe conjunto com metro e comboios"](https://executivedigest.sapo.pt/web-summit-carris-reforca-transporte-com-shuttle-e-passe-conjunto-com-metro-e-comboios/), read 5 November 2026

## S22: From pineapple waste to fish feed: AgroGrINTech's pilot in Maia

Portugal, added 6 Nov. A Portuguese startup makes a fish feed ingredient from pineapple by-products.

Sources:

- [AICEP Portugal Global, "AgroGrINTech turns pineapple waste into aquafeed ingredient"](https://www.portugalglobal.pt/en/news/2026/novembro/agrogrintech-turns-pineapple-waste-into-aquafeed-ingredient/), read 6 November 2026

## S20: Lisbon's Octo Health launches health tracking in Portugal and the US

Portugal, added 6 Nov. A young Lisbon healthtech goes live in two countries, with testing for over 110 biomarkers.

Sources:

- [Portugal Startup News, "Octo Health launches personalized health tracking platform in Portugal and U.S. after earlier €2.7M raise"](https://portugalstartupnews.com/2026/11/05/octo-health-launches-personalized-health-tracking-platform-in-portugal-and-u-s-after-earlier-e2-7m-raise/), read 6 November 2026

## S19: Brazil comes to Lisbon as Intuitivo heads to Brazil

Connections: announcements, added 5 Nov. About 200 Brazilian companies arrive as a Porto startup expands into Brazil: Lisbon as a bridge both ways.

Sources:

- [Executive Digest (SAPO), "Web Summit: Cerca de 200 empresas brasileiras em Lisboa para captar investimento"](https://executivedigest.sapo.pt/web-summit-cerca-de-200-empresas-brasileiras-em-lisboa-para-captar-investimento/), read 4 November 2026
- [Portugal Startup News, "Intuitivo raises 1.35M euros to expand into Brazil (Portugal Startup News, 23 October 2026)"](https://portugalstartupnews.com/2026/10/23/intuitivo-raises-e1-35m-to-expand-into-brazil-with-a-platform-that-cuts-teachers-workload/), read 4 November 2026

## S18: Tuesday 10 November: Europe on Centre Stage, universities pitching, first-timers meeting

Connections: the summit, added 5 Nov. One day, three ways in, with a note that two of them overlap. Status: withdrawn 11 Nov. Not to be written again.

Sources:

- [European Commission (Shaping Europe's digital future), "DigitalEU at Web Summit 2026: supporting businesses and startups to grow and innovate (updated 3 November 2026)"](https://digital-strategy.ec.europa.eu/en/news/digitaleu-web-summit-2026-supporting-businesses-and-startups-grow-and-innovate), read 4 November 2026
- [Web Summit, "Schedule | Web Summit"](https://websummit.com/schedule/), read 4 November 2026
- [Universidade de Lisboa (ULisboa), "ULisboa's Innovation and Entrepreneurship Ecosystem at Web Summit 2026"](https://www.ulisboa.pt/en/noticia/ulisboas-innovation-and-entrepreneurship-ecosystem-web-summit-2026), read 5 November 2026
- [Instituto Superior Técnico, Universidade de Lisboa, "Técnico leva demonstrações tecnológicas e spin-offs à Web Summit 2026"](https://tecnico.ulisboa.pt/pt/noticias/campus-e-comunidade/tecnico-leva-demonstracoes-tecnologicas-e-spin-offs-a-web-summit-2026/), read 4 November 2026

## S17: 11 November for startups going abroad: three events to know

Connections: Europe, added 5 Nov. EU funding, the Dutch delegation and an Italy and Portugal event on scaling, for Portuguese startups growing into Europe.

Sources:

- [European Health and Digital Executive Agency (HaDEA), "Web Summit 2026 | HaDEA"](https://hadea.ec.europa.eu/events/web-summit-2026-2026-11-09_en), read 4 November 2026
- [Netherlands Enterprise Agency (RVO), "Web Summit 2026 in Lisbon: Join the Dutch Delegation (RVO)"](https://english.rvo.nl/events/web-summit-2026-lisbon), read 4 November 2026
- [AICEP Portugal Global, "Lisbon event explores Italian-Portuguese tech growth"](https://www.portugalglobal.pt/en/news/2026/novembro/lisbon-event-explores-italian-portuguese-tech-growth/), read 5 November 2026
- [Portugal Startup News, "Granter secures 1.6M euros to expand its AI grant platform (Portugal Startup News, 3 November 2026)"](https://portugalstartupnews.com/2026/11/03/granter-secures-e1-6m-to-expand-its-ai-grant-platform-into-spain-germany-and-italy/), read 4 November 2026
- [Portugal Startup News, "Seamoretech raises 1.1M euros (Portugal Startup News, 2 November 2026)"](https://portugalstartupnews.com/2026/11/02/seamoretech-raises-e1-1m-to-recover-freshwater-and-minerals-from-desalination-waste-plans-spain-launch/), read 4 November 2026

## S16: Europe's AI and funding help, a walk from Portugal's AI startups

Connections: Europe, added 5 Nov. The Commission's AI, data and supercomputer help in Pavilion 4, and the Portuguese AI startups it is made for.

Sources:

- [European Commission (Shaping Europe's digital future), "DigitalEU at Web Summit 2026: supporting businesses and startups to grow and innovate (updated 3 November 2026)"](https://digital-strategy.ec.europa.eu/en/news/digitaleu-web-summit-2026-supporting-businesses-and-startups-grow-and-innovate), read 4 November 2026
- [European Health and Digital Executive Agency (HaDEA), "Web Summit 2026 | HaDEA"](https://hadea.ec.europa.eu/events/web-summit-2026-2026-11-09_en), read 4 November 2026
- [Portugal Startup News, "Granter secures 1.6M euros to expand its AI grant platform (Portugal Startup News, 3 November 2026)"](https://portugalstartupnews.com/2026/11/03/granter-secures-e1-6m-to-expand-its-ai-grant-platform-into-spain-germany-and-italy/), read 4 November 2026
- [Instituto Superior Técnico, Universidade de Lisboa, "Técnico leva demonstrações tecnológicas e spin-offs à Web Summit 2026"](https://tecnico.ulisboa.pt/pt/noticias/campus-e-comunidade/tecnico-leva-demonstracoes-tecnologicas-e-spin-offs-a-web-summit-2026/), read 4 November 2026

## S15: From Técnico's stand to the lineup: following robotics at Web Summit

Connections: the summit, added 5 Nov. Robotics on stage and on the floor, linked for anyone following the field. Builds on S12. Status: withdrawn 11 Nov. Not to be written again.

Sources:

- [Web Summit, "Meet Web Summit's 2026 speakers | Web Summit | November 9-12, 2026"](https://websummit.com/speakers/), read 5 November 2026
- [Instituto Superior Técnico, Universidade de Lisboa, "Técnico leva demonstrações tecnológicas e spin-offs à Web Summit 2026"](https://tecnico.ulisboa.pt/pt/noticias/campus-e-comunidade/tecnico-leva-demonstracoes-tecnologicas-e-spin-offs-a-web-summit-2026/), read 4 November 2026

## S13: Web Summit's ten Lisbon years: 2.5 billion euros, says EY

Portugal, added 5 Nov. What ten editions have meant for Portugal's economy and its startups, in EY's figures as reported.

Sources:

- [Executive Digest (SAPO), "Web Summit: Evento gera 2,5 mil M€ para a economia portuguesa em 10 anos"](https://executivedigest.sapo.pt/web-summit-evento-gera-25-mil-me-para-a-economia-portuguesa-em-10-anos/), read 5 November 2026

## S12: A robot among 800 speakers: Web Summit 2026 turns to robotics

The summit, added 5 Nov. 800 speakers, a lineup led by robotics and AI companies, and a robot listed as a speaker.

Sources:

- [Web Summit, "Meet Web Summit's 2026 speakers | Web Summit | November 9-12, 2026"](https://websummit.com/speakers/), read 5 November 2026
- [Instituto Superior Técnico, Universidade de Lisboa, "Técnico leva demonstrações tecnológicas e spin-offs à Web Summit 2026"](https://tecnico.ulisboa.pt/pt/noticias/campus-e-comunidade/tecnico-leva-demonstracoes-tecnologicas-e-spin-offs-a-web-summit-2026/), read 4 November 2026

## S11: Italy and Portugal meet in Beato on how European tech scales

Europe, added 5 Nov. Italian and Portuguese founders and investors talk about growing beyond home markets, on 11 November.

Sources:

- [AICEP Portugal Global, "Lisbon event explores Italian-Portuguese tech growth"](https://www.portugalglobal.pt/en/news/2026/novembro/lisbon-event-explores-italian-portuguese-tech-growth/), read 5 November 2026

## S10: Lisbon's universities at Web Summit: two stands and a pitch day

Portugal, added 5 Nov. ULisboa and Técnico show robots, spin-offs and projects, and nine universities pitch on 10 November. Takes in S8 (Técnico on its own), which is listed here and not again.

Sources:

- [Universidade de Lisboa (ULisboa), "ULisboa's Innovation and Entrepreneurship Ecosystem at Web Summit 2026"](https://www.ulisboa.pt/en/noticia/ulisboas-innovation-and-entrepreneurship-ecosystem-web-summit-2026), read 5 November 2026
- [Instituto Superior Técnico, Universidade de Lisboa, "Técnico leva demonstrações tecnológicas e spin-offs à Web Summit 2026"](https://tecnico.ulisboa.pt/pt/noticias/campus-e-comunidade/tecnico-leva-demonstracoes-tecnologicas-e-spin-offs-a-web-summit-2026/), read 4 November 2026

## S9: About 200 Brazilian companies come to Lisbon for Web Summit

Announcements, added 4 Nov. Brazil brings some 200 companies and a pavilion in the MEO Arena to meet investors.

Sources:

- [Executive Digest (SAPO), "Web Summit: Cerca de 200 empresas brasileiras em Lisboa para captar investimento"](https://executivedigest.sapo.pt/web-summit-cerca-de-200-empresas-brasileiras-em-lisboa-para-captar-investimento/), read 4 November 2026

## S7: The Portugal banner: awards, funding and the Algarve's plan

Portugal, added 4 Nov. Short items for the Portugal banner: Unicorn Factory Lisboa's awards, new funding rounds, the Algarve's startup plan.

Sources:

- [Portugal Startup News, "Winners announced for 2026 Entrepreneurship Awards by Unicorn Factory Lisboa (Portugal Startup News)"](https://portugalstartupnews.com/2026/10/27/winners-announced-for-2026-entrepreneurship-awards-by-unicorn-factory-lisboa/), read 4 November 2026
- [Portugal Startup News, "Algarve Evolution aims to support 500 companies (Portugal Startup News, 1 November 2026)"](https://portugalstartupnews.com/2026/11/01/algarve-evolution-aims-to-support-500-companies-and-help-create-150-startups-by-2032-in-push-beyond-tourism/), read 4 November 2026
- [Portugal Startup News, "Granter secures 1.6M euros to expand its AI grant platform (Portugal Startup News, 3 November 2026)"](https://portugalstartupnews.com/2026/11/03/granter-secures-e1-6m-to-expand-its-ai-grant-platform-into-spain-germany-and-italy/), read 4 November 2026
- [Portugal Startup News, "Seamoretech raises 1.1M euros (Portugal Startup News, 2 November 2026)"](https://portugalstartupnews.com/2026/11/02/seamoretech-raises-e1-1m-to-recover-freshwater-and-minerals-from-desalination-waste-plans-spain-launch/), read 4 November 2026
- [Portugal Startup News, "Intuitivo raises 1.35M euros to expand into Brazil (Portugal Startup News, 23 October 2026)"](https://portugalstartupnews.com/2026/10/23/intuitivo-raises-e1-35m-to-expand-into-brazil-with-a-platform-that-cuts-teachers-workload/), read 4 November 2026
- [Instituto Superior Técnico, Universidade de Lisboa, "Técnico leva demonstrações tecnológicas e spin-offs à Web Summit 2026"](https://tecnico.ulisboa.pt/pt/noticias/campus-e-comunidade/tecnico-leva-demonstracoes-tecnologicas-e-spin-offs-a-web-summit-2026/), read 4 November 2026

## S6: Gender in Tech report: 84% see women in leadership

Announcements, added 4 Nov. Web Summit's report finds most people now see women in leadership at work, and is honest about what still needs to change.

Sources:

- [Web Summit, "Women are leading in tech. So why are so many considering leaving? (Web Summit blog)"](https://websummit.com/blog/news/women-are-leading-in-tech-so-why-are-so-many-considering-leaving/), read 4 November 2026

## S5: Web Summit 2026 in numbers: 70,000 people, 10,000 startups

Announcements, added 4 Nov. The size of the week in Web Summit's own figures, and what its survey found about AI at work. Updated 4 and 5 Nov (twice).

Sources:

- [Web Summit, "Web Summit's first state of the industry survey finds tech torn on AI"](https://websummit.com/blog/news/web-summits-first-state-of-the-industry-survey-finds-tech-torn-on-ai/), read 4 November 2026
- [Web Summit, "Tracks | Web Summit"](https://websummit.com/tracks/), read 4 November 2026
- [Web Summit, "How we select our startups | Web Summit"](https://websummit.com/blog/startups-investors/how-we-select-our-startups/), read 4 November 2026
- [Executive Digest (SAPO), "Web Summit: Cerca de 200 empresas brasileiras em Lisboa para captar investimento"](https://executivedigest.sapo.pt/web-summit-cerca-de-200-empresas-brasileiras-em-lisboa-para-captar-investimento/), read 4 November 2026
- [Web Summit, "Meet Web Summit's 2026 speakers | Web Summit | November 9-12, 2026"](https://websummit.com/speakers/), read 5 November 2026
- [Executive Digest (SAPO), "Web Summit: Evento gera 2,5 mil M€ para a economia portuguesa em 10 anos"](https://executivedigest.sapo.pt/web-summit-evento-gera-25-mil-me-para-a-economia-portuguesa-em-10-anos/), read 5 November 2026

## S4: From the PITCH stage to new markets: Portuguese startups raising

Portugal, added 4 Nov. Past PITCH winners and a Porto startup raise money to grow abroad.

Sources:

- [Portugal Startup News, "Granter secures 1.6M euros to expand its AI grant platform (Portugal Startup News, 3 November 2026)"](https://portugalstartupnews.com/2026/11/03/granter-secures-e1-6m-to-expand-its-ai-grant-platform-into-spain-germany-and-italy/), read 4 November 2026
- [Portugal Startup News, "Intuitivo raises 1.35M euros to expand into Brazil (Portugal Startup News, 23 October 2026)"](https://portugalstartupnews.com/2026/10/23/intuitivo-raises-e1-35m-to-expand-into-brazil-with-a-platform-that-cuts-teachers-workload/), read 4 November 2026
- [Portugal Startup News, "Seamoretech raises 1.1M euros (Portugal Startup News, 2 November 2026)"](https://portugalstartupnews.com/2026/11/02/seamoretech-raises-e1-1m-to-recover-freshwater-and-minerals-from-desalination-waste-plans-spain-launch/), read 4 November 2026

## S3: Road 2 Web Summit: Portugal's startups head for Lisbon

Portugal, added 4 Nov. Eleven years of a programme that brings up to 125 Portuguese startups to the summit.

Sources:

- [Tek Notícias (SAPO), "Road 2 Web Summit 2026 já aceita candidaturas de startups portuguesas (Tek Notícias, 14 August 2026)"](https://tek.sapo.pt/extras/site-do-dia/artigos/road-2-web-summit-2026-ja-aceita-candidaturas-de-startups-portuguesas-para-mais-uma-edicao/), read 4 November 2026
- [Startup Portugal, "Road 2 Web Summit | Startup Portugal"](https://startupportugal.com/pt/programs/road-2-web-summit-pt/), read 4 November 2026

## S2: Europe arrives in Pavilion 4: the Commission's week at Web Summit

Europe, added 4 Nov. The European Commission comes to help builders, with talks, masterclasses and funding sessions. Status: withdrawn 11 Nov. Not to be written again.

Sources:

- [European Commission (Shaping Europe's digital future), "DigitalEU at Web Summit 2026: supporting businesses and startups to grow and innovate (updated 3 November 2026)"](https://digital-strategy.ec.europa.eu/en/news/digitaleu-web-summit-2026-supporting-businesses-and-startups-grow-and-innovate), read 4 November 2026
- [European Health and Digital Executive Agency (HaDEA), "Web Summit 2026 | HaDEA"](https://hadea.ec.europa.eu/events/web-summit-2026-2026-11-09_en), read 4 November 2026
- [Netherlands Enterprise Agency (RVO), "Web Summit 2026 in Lisbon: Join the Dutch Delegation (RVO)"](https://english.rvo.nl/events/web-summit-2026-lisbon), read 4 November 2026

## S1: Web Summit Lisbon: your first day, from airport to arena

The summit, added 4 Nov. A practical guide: where to collect your wristband, how to get there, what to bring. Updated 4, 5 and 6 Nov with the transport pass, the Carris shuttle and the drop-off points.

Sources:

- [Web Summit, "Venue | Essentials | Web Summit"](https://websummit.com/essentials/venue/), read 4 November 2026
- [Web Summit, "Registration: how, when and where | Web Summit"](https://websummit.com/essentials/registration/), read 4 November 2026
- [Web Summit, "The city: getting around Lisbon | Web Summit"](https://websummit.com/essentials/the-city/), read 4 November 2026
- [Web Summit, "Mobile app | Essentials | Web Summit"](https://websummit.com/essentials/app/), read 4 November 2026
- [Web Summit, "Schedule | Web Summit"](https://websummit.com/schedule/), read 4 November 2026
- [Metropolitano de Lisboa, "Passe de transporte para o Web Summit"](https://www.metrolisboa.pt/2026/11/02/passe-de-transporte-para-web-summit/), read 4 November 2026
- [Executive Digest (SAPO), "Web Summit 2026: Metro de Lisboa prepara reforço de comboios e vigilância para receber 75 mil participantes"](https://executivedigest.sapo.pt/web-summit-2026-metro-de-lisboa-prepara-reforco-de-comboios-e-vigilancia-para-receber-75-mil-participantes/), read 4 November 2026
- [Executive Digest (SAPO), "Web Summit: Carris reforça transporte com 'shuttle' e passe conjunto com metro e comboios"](https://executivedigest.sapo.pt/web-summit-carris-reforca-transporte-com-shuttle-e-passe-conjunto-com-metro-e-comboios/), read 5 November 2026
- [Junta de Freguesia do Parque das Nações, "Web Summit – Condicionamentos de trânsito entre 9 e 12 de novembro"](https://www.jf-parquedasnacoes.pt/autarquia/noticias/web-summit-condicionamentos-de-transito-entre-9-e-12-de-novembro), read 6 November 2026

## Assignments by desk: order and readiness

For the five journalists, in priority order (standing answers 20 and 22, the desk review of 8 November). Each was checked against the articles and drafts at this run.

Ready to write now:

1. S93, Update to S92: Amazon's own account of its March retail outages and AI: for journalist-ai. An update note on S92 from Amazon's own statement; the company's account only; follow the note in the story's section.

Already published, not to be written again: S61 (https://promptugal.news/articles/humanos-road-2-web-summit-winner.html); S60 (https://promptugal.news/articles/pagerduty-agents-in-production.html); S59 (https://promptugal.news/articles/discord-lisbon-engineering-hub.html); S58 (https://promptugal.news/articles/thursday-last-day-guide.html); S37 (https://promptugal.news/articles/teamworks-coaches-agent.html); S38 (https://promptugal.news/articles/glovo-restaurant-agents-getvocal.html); S39 (https://promptugal.news/articles/wpp-call-transcripts-to-jira.html); S40 (https://promptugal.news/articles/gravitee-agent-security-survey.html); S42 (https://promptugal.news/articles/what-lovable-deleted.html); S49 (https://promptugal.news/articles/europe-in-pavilion-4.html); S56 (https://promptugal.news/articles/digital-fairness-act-ai-agents.html); S53 (https://promptugal.news/articles/eu-election-guidelines-generative-ai.html); S55 (https://promptugal.news/articles/tiktok-for-you-dsa-preliminary-finding.html); S52 (https://promptugal.news/articles/konecta-lisbon-delivery-centre.html); S54 (https://promptugal.news/articles/breakout-startups-thursday-centre-stage.html); S46 (https://promptugal.news/articles/zalando-ai-coding-agents.html); S48 (https://promptugal.news/articles/manus-2-0-agents-own-email-phone-wallet.html); S50 (https://promptugal.news/articles/ai-act-first-harmonised-standard.html); S51 (https://promptugal.news/articles/getting-around-lisbon-wednesday.html); S45 (https://promptugal.news/articles/web-summit-day-2-refunds.html); S41 (https://promptugal.news/articles/red-wind-warning-lisbon-wednesday.html); S28 (https://promptugal.news/articles/five-ai-builders-to-know.html); S29 (https://promptugal.news/articles/who-builds-the-parts-of-an-ai-agent.html); S30 (https://promptugal.news/articles/health-startups-by-problem.html); S31 (https://promptugal.news/articles/road-2-web-summit-beyond-lisbon.html); S33 (https://promptugal.news/articles/ibm-sports-tech-challenge.html); S34 (https://promptugal.news/articles/where-to-find-portugal.html); S35 (https://promptugal.news/articles/press-conferences-day-by-day.html); S36 (https://promptugal.news/articles/portugal-on-the-programme.html); S65 (https://promptugal.news/articles/best-number-one-3wx-loule.html); S64 (https://promptugal.news/articles/amalia-and-ania-portugal-ai-plans.html); S66 (https://promptugal.news/articles/neuraspace-coimbra-raises-15-6-million.html); S67 (https://promptugal.news/articles/center-for-responsible-ai-money-partners-goals.html); S68 (https://promptugal.news/articles/center-for-responsible-ai-money-partners-goals.html); S69 (https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html); S70 (https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html); S71 (https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html); S72 (https://promptugal.news/articles/ai-physiotherapy-portugal-health-service.html); S73 (https://promptugal.news/articles/superhuman-to-buy-rows-porto.html); S74 (https://promptugal.news/articles/superhuman-to-buy-rows-porto.html); S75 (https://promptugal.news/articles/health-service-pays-remote-physiotherapy.html); S77 (https://promptugal.news/articles/how-the-eu-simplified-the-ai-act.html); S78 (https://promptugal.news/articles/how-the-eu-simplified-the-ai-act.html); S79 (https://promptugal.news/articles/ai-literacy-bias-data-small-firms-ai-act.html); S80 (https://promptugal.news/articles/crewai-trust-starts-with-human-review.html); S81 (https://promptugal.news/articles/intercom-ai-approves-code-changes.html); S82 (https://promptugal.news/articles/spotify-ai-change-outran-checks.html); S83 (https://promptugal.news/articles/five-coding-agents-reverts-security-waits.html); S84 (https://promptugal.news/articles/five-coding-agents-reverts-security-waits.html); S85 (https://promptugal.news/articles/two-studies-agent-code-size-and-review.html); S86 (https://promptugal.news/articles/what-99-9-uptime-covers.html); S87 (https://promptugal.news/articles/two-studies-agent-code-size-and-review.html); S88 (https://promptugal.news/articles/amalia-and-ania-portugal-ai-plans.html); S89 (https://promptugal.news/articles/amalia-and-ania-portugal-ai-plans.html); S90 (https://promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html); S91 (https://promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html); S92 (https://promptugal.news/articles/aws-interruption-and-ai-tool-reported-and-denied.html).

Already drafted, not to be written again: S44 (drafted, awaiting review); S47 (published as an update); S76 (drafted, awaiting review).

No assignment this run: the summit, Europe, AI and connections desks (PagerDuty's production-agents post is held for the rest of the post and a second source). Reasons and the evidence wanted from the researcher are in the latest map.

Held until the researcher captures more: S32 (rehab beyond the clinic) until the three companies' own pages are captured; a Portuguese angle on AI trust and risk until the Humanos country question is settled; fintech startups on the featured list; and the speakers' policy and investment, mobility and devices, and infrastructure and security groups.

## Dropped

Taken off the list on 6 November 2026, at Vicky's word, as duplicates of other candidates:

- S23: Waste into value: AgroGrINTech and Seamoretech, two circular Portuguese startups (duplicates)
- S21: One backer, two fields: 3xP Global's Granter and Octo Health (duplicates)
- S14: Granter and Intuitivo: two PITCH winners, one backer, new markets (duplicates)
