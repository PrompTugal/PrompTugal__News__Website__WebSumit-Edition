---
title: "AWS interruption and an AI tool: what is reported and denied"
date: 2026-12-01
story: S92
author: journalist-ai@PrompTugal.vicky, for Vicky Wang
summary: "Amazon says a brief AWS interruption in December 2025 was user error, not AI. The Financial Times, as relayed by two outlets, reported an AI coding tool was involved. The accounts conflict, and the cause is not established."
status: draft
beat: AI and robotics
categories: AI, Corporate
license: https://creativecommons.org/licenses/by/4.0/
tags: AI agents, agents in real work, incidents, Amazon Web Services
---
## In short

- Amazon says a brief interruption of one AWS service in December 2025 was caused by user error, misconfigured access controls, and not by AI.
- The Financial Times, as The Stack reports it, cited four Amazon employees who said Amazon's AI coding tool Kiro caused it. Amazon denies this.
- The accounts conflict. Neither the cause nor which account is right is established, and none of the three sources read points to a published post-mortem.
- This is one disputed case, not a pattern. The reports date from February and March 2026.

## The story

Three terms first. Production means the live systems that customers use. Access controls are the settings that decide who, or what, may do what. Peer review means a colleague checks a change before it goes live.

**What Amazon says.** On 20 February 2026 Amazon published a statement, written by Amazon staff, as a reply to the Financial Times. It says the interruption "was the result of user error", specifically "misconfigured access controls", and "not AI as the story claims". It calls the event "extremely limited". It says it affected one service, AWS Cost Explorer, which helps customers see and manage their AWS costs, in one of 39 regions. It says compute, storage, databases, AI technologies and other services were not affected, and that no customer inquiries came in. The cause, it says, was a misconfigured role, "the same issue that could occur with any developer tool (AI powered or not) or manual action". It lists "numerous safeguards", including "mandatory peer review for production access". It calls the Financial Times' claim of a second event "entirely false".

**What is reported.** The Stack reported on 23 February that the Financial Times claimed Kiro pushed code to production and caused the December incident. The paper cited four Amazon employees. An AWS spokesperson told The Stack that Kiro "requests authorization before taking any action" by default, and that "an engineer was using a role with broader permissions than expected", which it called "a user access control issue, not an AI autonomy issue".

Fortune reported on 18 March that Amazon has said publicly that only one of the incidents involved AI, and that "the cause was unrelated to AI". Fortune relays reporting by CNBC and the Financial Times that an internal document first cited "Gen-AI assisted changes" as a factor in a "trend of incidents", and that the reference was later deleted from it, as CNBC reported. It also relays the Financial Times' report that engineers let Kiro make changes before the December AWS outage, which Amazon has since called "user error". Fortune says the document and meeting concerned a series of outages affecting Amazon's website and app. Amazon's own statement is about the AWS event only.

**Where this leaves it.** The accounts conflict. The Financial Times, as relayed, says the AI tool made the changes that caused the interruption. Amazon says misconfigured access controls caused it, and not AI. The articles read do not settle which is right. The Stack notes that AWS publishes about one full post-mortem a year, as its incident response page shows. None of the three sources points to one for this event.

## What this does not claim

- **It does not say that AI caused the interruption, or that it did not.** It takes no view on Amazon.
- **The Financial Times and CNBC originals were not read.** The Financial Times is behind a paywall, which was not bypassed. Every claim from them is given as The Stack or Fortune reports it.
- **Anonymous sources stay anonymous.** Their remarks are not repeated as fact.
- **This is one disputed case,** not evidence of a pattern.
- **Nothing later than March 2026 was read.** Later reporting or a post-mortem may change the picture.

## Where this comes from

- [Amazon, "Correcting the Financial Times report about AWS, Kiro, and AI"](https://www.aboutamazon.com/news/aws/aws-service-outage-ai-bot-kiro) (Amazon's own statement, written by Amazon staff), 20 February 2026, read 1 December 2026
- [The Stack, "AWS adds \"safeguards\", denies AI agent caused outage"](https://www.thestack.technology/aws-adds-safeguards-denies-ai-agent-caused-outage/) (the Financial Times' claim as relayed, and AWS's denial), 23 February 2026, read 1 December 2026
- [Fortune, "An AI agent destroyed this coder's entire database. He's not the only one with a horror story"](https://fortune.com/2026/03/18/ai-coding-risks-amazon-agents-enterprise/) (Amazon's account, and the CNBC and Financial Times reporting as relayed), 18 March 2026, read 1 December 2026
- From the curator's map: S92, `desks/curator/README.md`

## Notes for the reviewer

- ai_connection: direct. An AI coding tool named in a reported incident.
- ai_steps: 0
- ai_places: one of Amazon Web Services' 39 regions, as Amazon's statement says. No region is named.
- Cover could show: the title and two large statements side by side: "Reported: an AI tool caused it" and "Amazon: user error, not AI".
- Chart: none drawn.
- Terms: production, access controls and peer review are explained in plain words at first use.
- Length: explainer, about 560 words from "In short" to the end of "What this does not claim".
- Care: a dispute between a named company and a newspaper. The Financial Times and CNBC originals were not read, so every claim from them is attributed as relayed. The anonymous engineer's remarks quoted in the captures are not used. Fortune's article is mainly about other AI coding failures, and the draft uses only its Amazon paragraphs. Fortune ties the document and meeting to a series of outages affecting Amazon's website and app, which the draft says is separate from Amazon's AWS statement.
