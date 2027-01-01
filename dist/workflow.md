# How I use coding agents — Tucker Craig

> How Tucker Craig finds references, designs changes and implements them with GPT-6.3 Astra, Claude Opus and Gemini 4 Neon.

Canonical: https://btuckerc.dev/workflow

## How I use coding agents

By [Tucker Craig](https://btuckerc.dev/about)

I do most of my work with GPT-6.3 Astra. I usually have the app open and dictate what I want to change while I’m using it.

## Find a reference, design, implement

I ask the agent to try the app first. If I like the way another app does something, I’ll point it there. Sometimes the best reference is a test we already have.

Before we write code, I want an example of what should change and one thing we could accidentally break. I try both again in the finished app.

How I work through a change

### angl browser

- **Find a reference** I checked which files took up the most space in the Mac app. The filter lists alone accounted for 25.8 MB.
- **Design** Keep one compressed copy of the rules. Check that the ad blocker can still load them on a fresh install.
- **Implement** I removed the extra copy and compressed the lists with LZFSE.

Mac app size **44.7 MB → 24.1 MB**

### Dictation

- **Find a reference** I used the old matcher’s answers on 240 generated examples as my reference.
- **Design** Most of the time my custom vocabulary stays the same between recordings. I can keep it in memory until I edit it.
- **Implement** I cached the dictionary and ran all 240 examples again. Every answer matched.

Median match time for 507 words **378 µs → 94.5 µs**

### Kinfolio

- **Find a reference** I had 54 newspaper articles in my family tree. The search could only find 31 of them.
- **Design** An obituary might give a full name where a wedding announcement only gives initials. I wanted to find both.
- **Implement** I added searches for initials and abbreviations, then ran the same test across 162,608 pages.

Known articles found **31 of 54 → 42 of 54**

## Current model stack

- **GPT-6.3 Astra**: My default for research, design and code

- **Claude Opus**: A second opinion on technical decisions

- **Gemini 4 Neon**: Optimization and performance review

I’ll bring in Opus if I’m unsure about a technical decision, like where to draw the line between Swift and Rust. When I’m working on performance, I give Neon the code and the measurements.

## When I keep the old code

In Dictation I tried moving the audio visualizer’s frequency analysis from Rust to Blood. I timed both on the same 1,024 samples. RustFFT took 3.89 µs and Blood took 9.87 µs. I kept RustFFT.

- [compare the benchmarks](https://btuckerc.dev/projects/blood)

## Working on two things at once

If one agent’s changing keyboard shortcuts and another’s halfway through rewriting the ad blocker, I still want to try the shortcuts. I give each one its own copy of the code using Git worktrees.

Example / angl browser isolated vs. shared checkout

main

clean base

wt/filter-helper

Astra · ad blocker

wt/tab-shortcuts

Astra · keyboard shortcuts

Review and test

try one patch at a time in the app

merge once it passes

Astra · ad blocker

shared checkout

Astra · keyboard shortcuts

shared checkout

One shared checkout

- edits can overlap
- git diff shows both changes
- tests run with both edits

The build fails

which task broke the build?

I can review and test each change on its own before merging.

## What I check myself

I've learned a lot from watching engineers like [Lauren Tan (@poteto)](https://x.com/poteto) show how they test their work.

If we’re working on a recording app, I want to watch the recording that comes out of it. Is the audio in sync? How big is the file? If we’re calling it an improvement, I want to see the before and after.

checks across my apps choose a project

Starting point I wanted to see what streaming a game costs me in frames and memory.

What I found

winstream used about a third of the memory OBS did.

I ran the same synthetic game three times for a minute each, recording at 1080p60 with NVENC and overlays on Windows 11. Average frame rates were within 1%.

Active private RAM (lower is better) winstream

262 MB

OBS 32.0.2

788–931 MB

VRAM footprint (lower is better) winstream

150 MB

OBS 32.0.2

233–259 MB

GPU-bound CPU overhead, 1 core winstream

+13%

OBS + overlays

+37%

At a 599 fps cap, OBS with overlays had a 0.1% low of 563 fps. I measured 392 fps in winstream and 465–469 fps in a later run.

Starting point Memory use jumped whenever angl rebuilt the ad blocking rules.

What I found

The browser only needs to compile those rules when they change.

I moved that work into a separate process that quits when it’s done. Then I opened the same Wikipedia page in angl and Safari and compared memory use.

main process angl browser Swift · AppKit · WebKit

spawns

short-lived helper ad-block compiler compiles filters · exits & frees RAM

Memory on Wikipedia (lower is better) angl browser

227 MB

Safari

287 MB

Signed and notarized for Apple Silicon Macs on macOS 15 or newer.

Starting point Parakeet transcribed a 12-second clip in under a tenth of a second.

What I found

It got PostgreSQL wrong.

I tried the same clip with Whisper and gave it a few technical terms up front. It got them right on all five runs, at the cost of a longer wait.

Median transcription time after warmup Parakeet

92 ms

Whisper + terms

419 ms

One synthetic clip on an M2 Max. These timings exclude recording and pasting.

- [see the Dictation benchmark](https://github.com/btuckerc/dictation/blob/main/docs/benchmark-baseline.md)

Starting point The demo on my phone uses a sample conversation.

What I found

I still need to test a reply with a real agent.

I connect to a Mac or Linux machine over SSH, find an agent that’s waiting on me, answer it, and check the changes it makes.

on device iPhone / iPad SSH keys stay in iOS Keychain

SSH / Tailscale

your machine Mac / Linux · herdr Claude Code · Antigravity · Codex

Chat transcripts Permission prompts Patch diffs Optional push alerts

Herdwick keeps SSH keys in the iOS Keychain. It has no accounts or analytics.

## What I use

I keep the instructions my agents share in my [dotfiles](https://github.com/btuckerc/boilerplate). My `agent-run` script checks that I got the model and reasoning effort I asked for.

Tools I use Mac and Linux

Voice in 01 plan

Dictation

I dictate the first draft of a prompt and add project names to the vocabulary so I spend less time fixing them.

- [download for mac](https://github.com/btuckerc/dictation/releases/latest)

- [code](https://github.com/btuckerc/dictation)

Usage 02 worktrees · 03 review

Pace Bar

I can see how much of my usage limit I’ve got left without leaving the Mac menu bar.

- [download for mac](https://github.com/btuckerc/pace-bar/releases/latest)

- [code](https://github.com/btuckerc/pace-bar)

agent-run

- 01 Plan
- 02 Worktrees
- 03 Review
- 04 Test build

Away from desk 03 review · 04 test

Herdwick

I get a notification on my phone when an agent needs input or finishes. I can read the changes and reply from there.

- [app store](https://apps.apple.com/app/id6815920496)

- [code](https://github.com/btuckerc/herdwick)

Rules & agent-run 01–04

Boilerplate

I keep my agent instructions, the relay skill and agent-run in my dotfiles so they’re the same on Mac and Linux.

- [browse config](https://github.com/btuckerc/boilerplate)

## Getting it onto someone else’s machine

I already have all the dependencies installed and I know which settings to change. What happens if you just download the app and open it?

after the first working build

What I ran into What I changed

- What I ran into The debug build runs on my Mac. What I changed I sign and notarize the Apple Silicon builds so you can open the download. angl browser Pace Bar Dictation StreamApp
- What I ran into I know the setup steps by heart. What I changed I wrote setup instructions and privacy policies and put both apps on the App Store. Herdwick Inkjoin
- What I ran into A crash could cost me the whole recording. What I changed StreamApp can recover a recording after a crash. StreamApp
- What I ran into I know which parts are unfinished. What I changed I list what still doesn’t work in the README.

If you’re doing something similar, I’d love to hear how you’re going about it.

- [browse all projects](https://btuckerc.dev/projects)

- [say hello](https://btuckerc.dev/contact)
