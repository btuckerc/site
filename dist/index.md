# Tucker Craig — Projects, Apps & AI Workflow (btuckerc.dev)

> Tucker Craig’s software projects, including Kinfolio, angl browser and Dictation, with benchmarks from moving parts of his apps to Rust and Blood.

Canonical: https://btuckerc.dev/

Software Engineer

## TUCKER CRAIG

I keep making my own versions of things I use every day.

That includes my browser, the app I use to dictate prompts, and the software I use to stream on Windows. I like Omarchy’s idea that [we can fix everything](https://wecanfixeverything.com).

I also sang a cappella in [The Nuances](https://open.spotify.com/track/5CV2w2PIbKouRr2jNKjJIR) at Davidson.

- [more about me](https://btuckerc.dev/about)

Kinfolio

## A question in the family tree

One faint word in a will could move a whole branch of Ada’s family tree. Compare the records in this fictional example.

- [follow the records](https://btuckerc.dev/projects/kinfolio)

Rust and Blood

## One file, three languages

- **Python**: 1,525 ms

- **Rust**: 316 ms

- **Blood**: 212 ms

I gave each reader the same 200,001 lines of synthetic transcripts. Rust used the least memory.

- [compare the runs](https://btuckerc.dev/projects/blood)

current model stack

## How I use coding agents

I build with Astra 6.3. Once it works, I ask Neon where I’m wasting time or memory.

Example requests for angl browser

### GPT-6.3 Astra

Codex

I want to see what’s in a tab just by hovering over it. How would that look in the sidebar?

### Gemini 4 Neon

Antigravity

If I move my mouse down the sidebar, are we taking a screenshot of every tab I pass?

- [read the full workflow](https://btuckerc.dev/workflow)

- [how my council works](https://btuckerc.dev/workflow#council)

angl browser

## A lightweight browser for Mac

Mac ZIP · 10.6 MB · v0.7.0

I wanted a browser where I could hide every toolbar, find a tab by typing a few letters and open two pages side by side.

angl browser walkthrough

⌘S hides the sidebar. Move the mouse to the left edge to bring it back. ⇧⌘U squares off the page corners. [download GIF](https://btuckerc.dev/media/angl-browser/walkthrough.gif)

- [download for mac](https://github.com/btuckerc/angl-browser/releases/latest)

- [how I shrank the scripts](https://btuckerc.dev/projects/blood#packing)

- [code](https://github.com/btuckerc/angl-browser)

Memory, file sizes and built-in features

How much memory angl uses on Wikipedia, how it updates the ad blocker, and what comes built in.

one Wikipedia page app + WebKit processes

angl browser 227 MB (−21% vs Safari)

Safari 287 MB

Search.app 427 MB

In an earlier Mac test, I opened Wikipedia’s WebKit article in each browser. On that page angl used 60 MB less memory than Safari.

- **engine**: WebKit

- **ProMotion on AC**: 120 Hz

- **signed & notarized**: macOS 15+

updating the ad blocker WebKit on macOS

main process angl browser

Swift 6 and AppKit

WKWebView for web pages Bitwarden SDK for passwords

runs angl --lists when filters change

helper process quits when done

AdGuard rule compiler

The helper converts the filter lists into rules WebKit can use. When it quits, macOS gets that memory back.

tabs and shortcuts no URL bar by default

1 2 separate Containers

- WebKit
- Content Rules
- WKWebView
- Release notes

full-height page · no URL bar ⌘K commands / ⌘T search

- > dark force site
- > js off site
- > container work space

built in settings reload on save

~/.config/angl/ theme.json settings.json keys.json \<host\>.css

- **Passwords**: Bitwarden logins and passkeys, plus the Apple Passwords picker

- **Blocker**: AdGuard WebKit content rules + scriptlets

- **Per-site**: JavaScript, dark mode, volume and Lockdown Mode

- **Media**: Night audio, YouTube stills and custom Twitch emotes

In development for Mac after 0.7.0

I’m using Blood to pull an article out of a page so I can read it on its own or copy it as Markdown. I also used Blood to compress the AdGuard and Dark Reader scripts. Together they went from 946,227 to 163,402 bytes, an 83% saving on those two files.

winstream · rust · windows

## Streaming on Windows

Local build

I built a Windows app for recording games and streaming to Twitch. In my 1080p60 recording test, the engine used about a third as much private memory as OBS. I recorded a synthetic game with desktop audio, a camera stand-in and a chat overlay.

| Metric (1080p60 NVENC + overlays) | winstream | OBS 32.0.2 |
| --- | --- | --- |
| Private RAM while recording | 262 MB | 788–931 MB |
| VRAM footprint | 150 MB | 233–259 MB |
| GPU-bound CPU overhead (1 core) | +13% | +37% |
| GPU-bound 1% / 0.1% low FPS | 205 / 201 fps | 201 / 185 fps |
| Uncapped 1% / 0.1% low FPS | 802 / 748 fps | 680 / 621 fps |

Average frame rates were within 1%. At a 599 fps cap, the slowest frames told a different story. The 0.1% low was 392 fps in winstream and 563 in OBS with overlays. I got winstream up to 465–469 fps in a later test.

Three 60-second synthetic runs on Windows 11 · Ryzen 9 9950X3D · RTX 4090 · H.264 at 6,000 kb/s

herdwick

## Coding agents on my phone

If an agent’s waiting on me, I can see what it needs and answer it from my iPhone or iPad.

![Seven Herdwick iPhone screenshots: the agent inbox, answering an agent, reading what it did, reviewing diffs, what's new since last time, connecting machines over SSH or Tailscale, and the live terminal.](https://btuckerc.dev/media/herdwick/screenshots-iphone.webp)

- [![Download Herdwick on the App Store](https://btuckerc.dev/media/app-store-badge.svg)](https://apps.apple.com/app/id6815920496)

- [code](https://github.com/btuckerc/herdwick)

dictation

## Voice typing for Mac

I hold a shortcut, say what I want my coding agents to do, then let go. Dictation types the prompt where I left the cursor.

Recording overlay

The light moves as I talk. I can grab the end and drag it around.

- [download for mac](https://github.com/btuckerc/dictation/releases/latest)

- [code](https://github.com/btuckerc/dictation)

pace-bar

## How much Codex do I have left?

My Mac menu bar shows how much of my Codex and Claude limits I’ve used, how fast my local model is running, and what’s left on OpenRouter.

![Pace Bar menu bar popover showing sample Codex and Claude quota rings, local llama-server token throughput and GPU usage, and OpenRouter credit balance.](https://btuckerc.dev/media/pace-bar/pace-bar.png)

- [download for mac](https://github.com/btuckerc/pace-bar/releases/latest)

- [code](https://github.com/btuckerc/pace-bar)

omalo · prototype

## Pokémon Emerald on Arduino

I’m writing the firmware for this little handheld. I can play Pokémon Emerald, ask the AI to win a battle for me, then take over again.

![A hand holds a small rounded device running Pokémon Emerald. The screen shows a queued 'Beat the game' goal and asks the player to continue, then say go.](https://btuckerc.dev/media/s3-amoled/device-in-hand-public.jpg)

- [explore omalo](https://btuckerc.dev/projects/omalo)

- [technical notes](https://btuckerc.dev/projects/s3-amoled)

inkjoin

## A drawing in every puzzle

Use the numbers to figure out which squares to fill in. All the ink has to connect, and you can’t fill in an entire 2×2 square. When you’re done, you get a drawing.

Solving a puzzle

Solving with a hint

Dark mode

![Seven Inkjoin iPhone screenshots: a partly filled puzzle, the home screen with today's puzzle, the chapter list, drawings from one chapter, the Drawings collection, practice difficulty levels, and a puzzle in dark mode.](https://btuckerc.dev/media/inkjoin/screenshots-iphone.webp)

- [![Download Inkjoin on the App Store](https://btuckerc.dev/media/app-store-badge.svg)](https://apps.apple.com/us/app/inkjoin-daily-logic-puzzles/id6819753465)

- [how to play](https://btuckerc.dev/inkjoin/support)

center-seat

## Where should we sit?

I wanted to know which showing still had two seats together near the middle without opening every seating chart.

- [demo](https://movies.angl.gg)

- [code and setup](https://github.com/btuckerc/center-seat)

boilerplate

## My dotfiles

I go back and forth between Mac and Linux. This is where I keep my shortcuts, tools, and instructions for my coding agents.

- [browse config](https://github.com/btuckerc/boilerplate)

- [more projects](https://btuckerc.dev/projects)
