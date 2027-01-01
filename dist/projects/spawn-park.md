# Spawn Park — Multiplayer Browser Game and Build Report — Tucker Craig

> Play Spawn Park and explore the first 56 hours of development through interactive charts of maps, features, prompts, parallel coding agents and cost.

Canonical: https://btuckerc.dev/projects/spawn-park

## Spawn Park

By [Tucker Craig](https://btuckerc.dev/about)

I wanted to see how responsive a multiplayer game could feel in a browser. In Spawn Park, you can walk around a giant board game, race down a mountain or start a snowball fight.

- [play Spawn Park](https://spawnpark.com/)

Build report / Dec 13–15, 2026 · Eastern

## 56 hours on the clock. 178 hours of agent work.

263 Human inputs

13h 27m Est. prompt activity

36h 23m Any agent running

177h 50m All agents summed

Me · 60 min scale Agents · 11h scale

Activity window 2 min 5 min 10 min

Sun 04:44 Mon 00:00 Tue 00:00

Sun 11:44 – Sun 12:44 · 11 inputs · 35m estimated activity · 10h 23m agent time

I counted up to 5 minutes after each input, stopping at the next one. The logs can’t tell me how long I spent typing or playtesting.

01 / Brief to milestone

## Quarry reached preview in 30 minutes.

Each clock starts with the brief for that feature and ends with a reported test or preview.

Area / milestone 0–125 min Elapsed Inputs

Prototype Private preview link

24m 4

Quarry Playable preview

30m 4

Computah Desktop & mobile

24m 1

Snowball Solo on three maps

25m 1

Foundry Four clients joined

10m 1

Alpenpark Private server

2h 02m 6

All 18 milestones

| Milestone | Start ET | Finish ET | Elapsed | Inputs | Agent sum | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Prototype · Private preview link | Sun 04:44 | Sun 05:08 | 24m | 4 | 1h 00m | Agent update |
| Prototype · First commit | Sun 04:44 | Sun 06:39 | 1h 54m | 21 | 5h 00m | Commit |
| Quarry · Four-seat test | Sun 12:21 | Sun 12:33 | 13m | 2 | 1h 22m | Agent update |
| Quarry · Playable preview | Sun 12:21 | Sun 12:51 | 30m | 4 | 2h 55m | Agent update |
| Computah · Multiplayer checks | Sun 12:37 | Sun 12:54 | 17m | 1 | 1h 33m | Agent update |
| Computah · Desktop & mobile | Sun 12:37 | Sun 13:01 | 24m | 1 | 1h 56m | Agent update |
| Platform & delivery · Pilot commit | Sun 16:37 | Sun 17:20 | 43m | 1 | 2h 17m | Commit |
| Snowball · Route checks | Sun 18:51 | Sun 19:02 | 11m | 1 | 57m | Agent update |
| Snowball · Solo on three maps | Sun 18:51 | Sun 19:16 | 25m | 1 | 1h 56m | Agent update |
| Shared gameplay · Arrival branding | Sun 20:54 | Sun 21:30 | 36m | 2 | 13m | Commit |
| Platform & delivery · Moderation commit | Mon 03:33 | Mon 04:08 | 35m | 4 | 1h 14m | Commit |
| Quarry · Card art proofs | Mon 04:17 | Mon 04:27 | 10m | 2 | 14m | Commit |
| Foundry · Foundry route test | Mon 07:08 | Mon 07:16 | 8m | 1 | 35m | Agent update |
| Foundry · Four clients joined | Mon 07:08 | Mon 07:17 | 10m | 1 | 39m | Agent update |
| Alpenpark · Local build | Mon 14:05 | Mon 15:08 | 1h 02m | 4 | 1h 51m | Agent update |
| Alpenpark · Private server | Mon 14:05 | Mon 16:07 | 2h 02m | 6 | 3h 24m | Agent update |
| Alpenpark · Terrain park commit | Tue 09:59 | Tue 10:47 | 49m | 4 | 1h 21m | Commit |
| Shared gameplay · Party voice update | Mon 06:35 | Tue 12:09 | 29h 33m | 4 | 1h 15m | Commit |

4 inputs before the first Quarry preview. 68 more afterward. Hand poses and the card fan alone drew 16 inputs over the course of the build.

02 / Maps and features

## Quarry took the most attention. Infrastructure took the most agent time.

Agent clock counts overlapping runs once. Agent sum adds them together.

Order by Area Inputs My time ≈ Agent clock Agent sum Tasks Choose an area to see its features

| Area | Inputs | My time ≈ | Agent clock | Agent sum | Tasks |
| --- | --- | --- | --- | --- | --- |
| | 40 | 1h 44m | 6h 55m | 13h 50m | 71 |
| | 72 | 3h 52m | 10h 03m | 28h 07m | 154 |
| | 10 | 30m | 4h 32m | 11h 42m | 77 |
| | 8 | 18m | 3h 25m | 9h 20m | 63 |
| | 6 | 14m | 1h 23m | 3h 02m | 15 |
| | 25 | 1h 34m | 5h 55m | 17h 18m | 74 |
| | 52 | 2h 39m | 5h 43m | 24h 28m | 138 |
| | 50 | 2h 37m | 23h 01m | 70h 02m | 303 |

### Quarry Exchange · 13 features

Prototype Quarry Computah Snowball Foundry Alpenpark Shared gameplay Platform & delivery

| Feature | Inputs | My time ≈ | Agent clock | Agent sum | Tasks |
| --- | --- | --- | --- | --- | --- |
| Hand poses & card fan | 16 | 48m | 2h 23m | 3h 49m | 27 |
| Card illustrations | 9 | 26m | 22m | 28m | 4 |
| Table & rules | 8 | 19m | 2h 56m | 8h 03m | 45 |
| Cove & statues | 7 | 35m | 1h 05m | 2h 42m | 19 |
| AFK & bots | 6 | 16m | 36m | 1h 09m | 8 |
| Dice & rolls | 5 | 11m | 1h 34m | 2h 00m | 8 |
| Board views & stairs | 5 | 24m | 1h 52m | 3h 13m | 10 |
| Quarry ports | 4 | 14m | 25m | 40m | 6 |
| Trading & project cards | 3 | 6m | 2h 24m | 3h 23m | 12 |
| Pieces & hexes | 3 | 10m | 46m | 1h 21m | 8 |
| Turn history | 3 | 11m | 16m | 16m | 0 |
| End of match | 2 | 8m | 21m | 26m | 2 |
| Scoreboard & rules | 1 | 4m | 15m | 35m | 5 |

### Which projects ran together?

Sun 04:44 Mon 00:00 Tue 00:00

Prototype

Quarry

Computah

Snowball

Foundry

Alpenpark

Shared gameplay

Platform & delivery

Bars show agent runs. Each vertical tick marks one of my inputs.

### New features and refinements

Sun

25 / 54

Mon

12 / 69

Tue

3 / 8

40 new features 131 refinements 92 operations & direction

How I assigned the time

I assigned each input one primary topic. The 263 include nine answers to questions, three possible retries, three commands and one empty event. The prototype includes the original engine. Snowball covers three arenas. Shared work counts once.

I used Codex turn durations, T3 runs and native Claude task spans, including tool use and waiting. Child tasks follow their briefs or the parent topic. For mixed conversations I assigned time to the latest prompt until the topic changed. Feature splits are estimates. Bars scale within each column.

03 / Subscription allocation

## $87.56 of December’s plans so far

For each $200 plan I multiplied 14.54 days of fees by the share of recorded tokens used for Spawn Park. The Codex reset cost $0.

| Plan | Usage share | Allocated | API ≈ |
| --- | --- | --- | --- |
| ChatGPT | 64.5% | $60.57 | $3,753.73 |
| Claude | 10.0% | $9.39 | $293.22 |
| Google AI | 18.7% | $17.59 | $267.45 |
| All three | | $87.56 | $4,314.40 |

7.28 billion tokens, 97.7% cache reads. Excluding reads from the allocation gives $94.26.

Usage and API assumptions

Local histories from Dec 1 through Dec 15 at 1:03 p.m. Eastern may miss devices or mix accounts. This is an allocation of fees already paid. Totals use unrounded shares. The weekly Codex meter reset Sunday at 6:48 p.m.

I priced the recorded mix of inputs, cache reads, writes and outputs at standard [Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra), [Opus and Fable](https://platform.claude.com/docs/en/about-claude/pricing) and [Neon](https://aistudio.google.com/docs/pricing#gemini-4-neon) API rates. Different caching behavior or separate tool charges would change that estimate.

04 / Agent coordination

## 895 child tasks 0 grandchildren

20 child tasks overlapped at peak. I counted 244 follow-up calls separately.

Child to parent 2,901

Parent to child 906

Peer to peer 766

4,573 Codex message attempts. I excluded 1,041 agent-created records labeled “user” from my input count.

05 / Developer workloads

## More parallel work, shorter outputs

### Codex hours in one day

Sunday 89.4h

Monday 50h

Tuesday · partial 2.7h

[OpenAI, June 2026](https://openai.com/index/how-agents-are-transforming-work/) · Internal users at the 99th percentile regularly exceeded 60 hours a day. The marker shows 60 hours. These data can’t establish my percentile.

### Median tokens per model call

Cache reads 113,920 / 119,000

New input 763 / 875

Output 166 / 214

[TraceLab, 43 developers](https://arxiv.org/html/2606.30560v1) · About 350,000 Claude Code and Codex calls compared with my 54,779. Markers show study medians.

Sunday averaged 3.7 concurrent Codex turns over 24 hours. My median output per call was 22% shorter than TraceLab’s.

Dec 13 at 4:44 a.m. to Dec 15 at 1:03 p.m. Eastern · 41 root conversations · 2 forks · 937 metered threads · 94 commits. One deleted fork had no recorded usage.
