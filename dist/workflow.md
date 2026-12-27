# How I build with AI — Tucker Craig

> How Tucker Craig builds apps with GPT-6.3 Astra, optimizes them with Gemini 4 Neon, and uses a council for independent reviews.

Canonical: https://btuckerc.dev/workflow

## How I build with AI

I usually start by talking through what’s bothering me while I’m using the app. A lot of the time it’s something as specific as the recording light being a little behind my voice.

## Why I made my own tools

I didn’t want to keep paying for voice-to-text, so I made [Dictation](https://github.com/btuckerc/dictation). I use it to talk to my agents in T3 Code and Codex. If I’m away from my desk and one of them needs something, I can answer from my phone with [Herdwick](https://github.com/btuckerc/herdwick).

## Current model stack

I’m pretty much all in on Astra 6.3. I’ll have one agent research something, another try it out, and sometimes a third look at it with fresh eyes. I use Neon for optimization and fine-tuning.

Here’s roughly what I’ve asked them to look at on a few of my projects.

Example requests for angl browser

### GPT-6.3 Astra

Codex

I want to see what’s in a tab just by hovering over it. How would that look in the sidebar?

### Gemini 4 Neon

Antigravity

If I move my mouse down the sidebar, are we taking a screenshot of every tab I pass?

With previews on, angl waits 420 ms before it asks for a screenshot. If the tab’s asleep, I just get the title and icon. There’s no reason to load the whole page for that.

## How I get a second opinion

I’ll give a few agents the same code and ask each one to look at something different. That’s what I mean by a council. I borrowed the idea from Theo Browne.

They can read the code but can’t edit it or see each other’s answers. I usually start with Astra and Neon. I’ll add another Astra for riskier changes. A full council is two of each.

angl browser **What I’d ask about tab previews**

- **Astra** If I move across three tabs quickly, which preview shows up?
- **Neon** Does hovering over a sleeping tab load the page?

If an agent says something’s broken, I want to be able to reproduce it. Before a release I also have Astra check the exact commit I’m about to ship.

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

Usage 02 worktrees · 03 council

Pace Bar

I can see how much of my usage limit I’ve got left without leaving the Mac menu bar.

- [download for mac](https://github.com/btuckerc/pace-bar/releases/latest)

- [code](https://github.com/btuckerc/pace-bar)

agent-run

- 01 Plan
- 02 Worktrees
- 03 Council
- 04 Test build

Away from desk 03 council · 04 test

Herdwick

I get a notification on my phone when an agent needs input or finishes. I can read the changes and reply from there.

- [app store](https://apps.apple.com/app/id6815920496)

- [code](https://github.com/btuckerc/herdwick)

Rules & agent-run 01–04

Boilerplate

I keep my agent instructions, the council skill, and agent-run in my dotfiles so they’re the same on Mac and Linux.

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
