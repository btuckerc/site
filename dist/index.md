# Tucker Craig — Projects, Apps & AI Workflow (btuckerc.dev)

> Software engineering portfolio of Tucker Craig: angl browser, winstream, Herdwick, Pace Bar, Dictation, Inkjoin, omalo, and how he builds with coding agents.

Canonical: https://btuckerc.dev/

Software Engineer

## TUCKER CRAIG

I keep making my own versions of things I use every day.

I wanted to pick and choose the parts I liked from a few different browsers, so I made my own. I’ve done the same thing with voice-to-text and streaming. I like Omarchy’s idea that [we can fix everything](https://wecanfixeverything.com).

I also sang a cappella in [The Nuances](https://open.spotify.com/track/5CV2w2PIbKouRr2jNKjJIR) at Davidson.

- [more about me](https://btuckerc.dev/about)

current model stack

## How I use coding agents

I use Astra 6.3 for pretty much everything. Once I have something working, I’ll have Neon take a pass and see if we can make it faster or use less memory.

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

## My take on a Mac browser

macOS · WebKit

I like having all my tabs on the left. I also like being able to hide the whole sidebar with ⌘S and bring it back just by moving my mouse over there.

angl browser walkthrough

⌘S hides the sidebar. Move the mouse to the left edge to bring it back. ⇧⌘U squares off the page corners. [download GIF](https://btuckerc.dev/media/angl-browser/walkthrough.gif)

- [download for mac](https://github.com/btuckerc/angl-browser/releases/latest)

- [code](https://github.com/btuckerc/angl-browser)

Memory use and built-in features

How much memory angl uses on Wikipedia, how it updates the ad blocker, and what comes built in.

memory on wikipedia app + WebKit processes

angl browser 227 MB ( −21% vs Safari )

Safari 287 MB

Search.app 427 MB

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

1 2 isolated cookies & proxy

- WebKit
- Content Rules
- WKWebView
- Release notes

full-height page · no URL bar ⌘K palette / ⌘T tabs

- > dark force site
- > js off site
- > container work space

built in settings reload on save

~/.config/angl/ theme.json settings.json keys.json \<host\>.css

- **Passwords**: Bitwarden Rust SDK + Touch ID passkeys & Apple Passwords

- **Blocker**: AdGuard WebKit content rules + scriptlets

- **Per-site**: JS, dark mode, volume, noJIT & Lockdown (⇧⌘I)

- **Media**: Night audio compressor, instant fullscreen & YouTube stills

winstream · rust · windows

## Streaming on Windows

Local build

I wanted to see how much memory I could save streaming to Twitch on Windows. In my tests winstream used about a third as much as OBS. I ran the same test in both apps with my camera, audio, and chat overlay on.

| Metric (1080p60 NVENC + overlays) | winstream | OBS 32.0.2 |
| --- | --- | --- |
| Private RAM (active / idle) | 262 MB / 67 MB | 788-931 MB |
| VRAM footprint | 150 MB | 233-259 MB |
| GPU-bound CPU overhead (1 core) | +13% | +37% (+25% no overlays) |
| GPU-bound 1% / 0.1% low FPS | 205 / 201 fps | 201 / 185 fps |
| Uncapped 1% / 0.1% low FPS | 802 / 748 fps | 680 / 621 fps |

Average frame rates were within 1% of each other. The part I still want to improve is the occasional slow frame. With a 599 Hz cap, winstream’s 0.1% lows were 465–469 fps and OBS’s were 563–570 fps.

Three 60-second synthetic runs on Windows 11 · Ryzen 9 9950X3D · RTX 4090 · H.264 at 6,000 kb/s · median audio offset −7.9 ms

herdwick

## Coding agents on my phone

If an agent’s waiting on me, I can see what it needs and answer it from my iPhone or iPad.

![Seven Herdwick iPhone screenshots: the agent inbox, answering an agent, reading what it did, reviewing diffs, what's new since last time, connecting machines over SSH or Tailscale, and the live terminal.](https://btuckerc.dev/media/herdwick/screenshots-iphone.webp)

- [![Download Herdwick on the App Store](https://btuckerc.dev/media/app-store-badge.svg)](https://apps.apple.com/app/id6815920496)

- [code](https://github.com/btuckerc/herdwick)

dictation

## Voice typing for Mac

I dictate a lot of what I send to my coding agents. I hold down a shortcut, talk, and let go. Dictation pastes what I said wherever I was typing.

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

- [![Download Inkjoin on the App Store](https://btuckerc.dev/media/app-store-badge.svg)](https://apps.apple.com/app/id6819489546)

- [code](https://github.com/btuckerc/inkjoin)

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
