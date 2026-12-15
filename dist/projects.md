# Projects — Tucker Craig

> Complete reviewed catalog of 31 software, systems, iOS, macOS, Windows, and hardware projects by Tucker Craig.

Canonical: https://btuckerc.dev/projects

## Spawn Park (2026)

A multiplayer playground in your browser. Race down a mountain, play a board game or start a snowball fight.

I started with a question about how responsive a multiplayer game could feel in a browser. I tracked the first 56 hours of development, from the first playable link to the details that took dozens of follow-ups.

- **Stack**: Rust, WebAssembly, WebGL, WebTransport
- **Links**: [build report](https://btuckerc.dev/projects/spawn-park) · [play](https://spawnpark.com/)

## Glasswork (2026)

I’m using ray tracing to simulate four different full-frame lenses on photos I’ve taken with my iPhone.

I use Depth Pro 2 to estimate how far away everything is, then trace light through published lens designs to figure out what should be out of focus. It’s a private TestFlight build for iPhone 17 Pro on iOS 26. The model weights are for research only, so I’m keeping it off the App Store.

- **Stack**: iOS, Core ML, Depth Pro 2, Metal
- **Highlights**:
  - On-device metric depth from a single photo using Depth Pro 2 (B model) scaled by EXIF focal length
  - Ray-traced point-spread functions for Zeiss Planar 50mm f/1.4, Leica Summilux 35mm f/1.4 ASPH, Nikon 85mm f/1.4D, and Zeiss Biotar 58mm f/2
  - Layered Metal GPU renderer in linear light checked against a CPU reference renderer (mean difference under 3/255)
  - Real Dist and Equiv. Mag distance modes, with exports up to 12 MP
- **Links**: [page](https://btuckerc.dev/projects/glasswork) · [github](https://github.com/btuckerc/glasswork)

## angl browser (2026)

I wanted the lightest possible browser that still had all the features I like.

Each Space has its own tree of tabs. I can give two Spaces separate Containers if I want to be signed into the same site with different accounts. The download is signed and notarized for Apple Silicon Macs running macOS 15 or later.

- **Stack**: Swift, AppKit, WebKit, Rust
- **Highlights**:
  - No URL bar by default, with floating tab switching and commands on Cmd+T and Cmd+K
  - Tree tabs, Spaces with separate Containers, and live-reloaded JSON/CSS config
  - Per-site JavaScript, content blocker, dark mode, and volume controls
  - Bitwarden passkeys and login autofill via a Rust bridge, plus Apple Passwords
- **Links**: [github](https://github.com/btuckerc/angl-browser) · [download](https://github.com/btuckerc/angl-browser/releases/latest)

## winstream (2026)

I wanted to see how much memory I could save streaming to Twitch on Windows. In my tests winstream used about a third as much as OBS.

I wrote this in Rust after building StreamApp for Mac. It records and streams on Windows 11 using Windows Graphics Capture, Direct3D 11 and NVIDIA NVENC. I compared it with OBS 32.0.2 at 1080p60 on a 9950X3D and RTX 4090. OBS still had better 0.1% lows with a 599 Hz cap. I haven’t put the code on GitHub yet.

- **Stack**: Rust, Direct3D 11, WGC, NVENC, WASAPI
- **Highlights**:
  - ~262 MB active RAM (67 MB idle) and 150 MB VRAM vs. OBS's 788-931 MB RAM and 233-259 MB VRAM
  - GPU-bound load: +13% single-core CPU and 205/201 fps (1%/0.1% low) vs. OBS + overlays at +37% CPU and 201/185 fps
  - Uncapped load: 802/748 fps (1%/0.1% low) vs. OBS + overlays at 680/621 fps
  - Per-app audio capture, RNNoise mic cleanup, -14 LUFS loudness leveling, and a separate VOD track
  - TOML scenes with cut/morph/wipe transitions, camera low-light shadow lift and denoise, and Twitch chat/alert overlays

## Inkjoin (2026)

Use the numbers to figure out which squares to fill in. All the ink has to connect, and you can’t fill in an entire 2×2 square. When you’re done, you get a drawing.

Each puzzle has one solution. If you get stuck, you can ask for a hint as many times as you want. I kept the daily drawings covered so you can look through the collection without spoiling a puzzle. Requires iOS 26.

- **Stack**: Swift, SwiftUI, Cloudflare Workers
- **Highlights**:
  - 74 puzzles across nine chapters
  - Daily puzzles that get harder through the week
  - Hints that show where to look, explain a step, and can fill it in
  - Solved puzzles saved as drawings
- **Links**: [app store](https://apps.apple.com/app/id6819489546) · [github](https://github.com/btuckerc/inkjoin)

## Herdwick (2026)

If an agent’s waiting on me, I can see what it needs and answer it from my iPhone or iPad.

Herdwick connects over SSH and shows the agents herdr is tracking as conversations. You can also open the terminal. You’ll need iOS 26 and a Mac or Linux machine running herdr. I’m independent of herdr and Tailscale.

- **Stack**: Swift, SwiftTerm, SSH, TailscaleKit
- **Highlights**:
  - Inbox of agents across hosts, with the ones waiting on you at the top
  - omp, Claude Code, and Codex transcripts shown as chat
  - Native controls for questions and permission prompts
  - Works over plain SSH or Tailscale, with no account or analytics
- **Links**: [app store](https://apps.apple.com/app/id6815920496) · [github](https://github.com/btuckerc/herdwick) · [privacy](https://btuckerc.dev/privacy/herdwick)

## Dictation (2026)

My take on Handy for Mac. I can dictate a whole prompt and teach it the names of the tools I use.

Speech recognition runs offline once you’ve downloaded a model. I use the Accurate preset for custom vocabulary. If you enable cleanup, your transcript goes to the OpenAI-compatible endpoint you choose. The Apple Silicon build is signed and notarized.

- **Stack**: Rust, Tauri, Parakeet, Whisper
- **Highlights**:
  - Local speech recognition with Fast and Accurate presets
  - Custom vocabulary for the Accurate preset
  - Configurable dictation shortcuts
  - Optional transcript cleanup with a plain-text fallback
- **Links**: [github](https://github.com/btuckerc/dictation) · [download](https://github.com/btuckerc/dictation/releases/latest)

## CenterSeat (2026)

Which showing still has two seats together near the middle?

I got tired of opening every seating chart to figure that out. Center Seat compares movie seats across showtimes and ranks the groups that fit where you like to sit. Live searches need a data provider.

- **Stack**: Go, Node.js, Docker, OpenCinema, Atom
- **Highlights**:
  - Compares seat maps across nearby showtimes
  - Ranks contiguous seats based on where you like to sit
  - Pluggable data provider for live showtime searches
- **Links**: [site](https://movies.angl.gg) · [github](https://github.com/btuckerc/center-seat)

## Flipping Seven Calculator (2025)

A scorekeeper for Flip 7 on iPhone and iPad.

Tap the cards you drew to total up the round, including bonuses. You can undo a mistake or pick up a game where you left off.

- **Stack**: Swift, SwiftUI, XCTest, iOS
- **Highlights**:
  - Round history and undo
  - Saves games locally on your device
  - Post-game stats
  - iPhone and iPad layouts
- **Links**: [app store](https://apps.apple.com/us/app/flipping-seven-calculator/id6756905042) · [github](https://github.com/btuckerc/flip7calculator) · [privacy](https://btuckerc.dev/privacy/flipping-seven-calculator)

## Jeopardy Study App (2024)

I can practice a single Jeopardy category or play through a whole board.

Search past clues, check your answers, and see how you’re doing by category.

- **Stack**: Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma
- **Highlights**:
  - Clue search and category practice
  - Full-board game mode
  - Answer checking
  - Progress tracking
- **Links**: [github](https://github.com/btuckerc/jeopardy)

## Pace Bar (2026)

My Mac menu bar shows how much of my Codex and Claude limits I’ve used, how fast my local model is running, and what’s left on OpenRouter.

I forked CodexBar by Peter Steinberger and contributors. I wanted to see when I was about to leave usage on the table before a reset. The forecast is an estimate. Pace Bar doesn’t switch accounts. The signed download runs on Apple Silicon with macOS 14 or later. Intel users can build from source.

- **Stack**: Swift, SwiftUI, AppKit
- **Highlights**:
  - One quota ring per Codex and Claude subscription
  - Pooled Codex forecast that flags quota about to reset unused
  - Local inference token counts and speed, with optional GPU readings
  - OpenRouter balance kept separate from estimated API cost
- **Links**: [github](https://github.com/btuckerc/pace-bar) · [download](https://github.com/btuckerc/pace-bar/releases/latest)

## StreamApp (2026)

I can record a window, draw on my screen, or go live on Twitch from the Mac menu bar.

I can adjust the mic and camera, keep a script up by the notch, and draw over what I’m recording. The signed and notarized build runs on Apple Silicon with macOS 26 or later. You can also build from source without a signing certificate. GPL-3.0.

- **Stack**: Swift, FFmpeg, WebRTC
- **Highlights**:
  - Crash-recoverable screen and window recording
  - Desktop and Full Camera layouts with webcam punch-in
  - Twitch streaming with a confirmation step before going live
  - Desktop drawing and live loudness meters
- **Links**: [github](https://github.com/btuckerc/streamapp) · [download](https://github.com/btuckerc/streamapp/releases/latest)

## Tablet Companion (2026)

I use the buttons on my Wacom tablet to switch drawing tools in StreamApp.

This walks you through installing the driver and setting up the drawing shortcuts. It leaves the other buttons alone. I’ve only tested the Intuos BT S with driver 6.4.14-1. The signed Mac build requires Apple Silicon and macOS 26 or later.

- **Stack**: Swift, Wacom Driver
- **Highlights**:
  - Guided Wacom driver download and installer handoff
  - Suggested button layout for StreamApp drawing
  - Restore previous button mappings anytime
  - Local backups of your tablet settings
- **Links**: [github](https://github.com/btuckerc/tablet-companion) · [download](https://github.com/btuckerc/tablet-companion/releases/latest)

## Boilerplate (2019)

The dotfiles I use on my Mac and Linux machines.

I keep my shell setup, dev tools, and coding agent instructions here. I use chezmoi for the files and mise for tool versions. There are notes for setting up a new machine or getting an old one working again.

- **Stack**: Bash/Zsh, Chezmoi, Mise, Lua, Tmux
- **Highlights**:
  - Shared macOS and Linux configuration
  - Tool version management with mise
  - Machine-aware templates
  - Bootstrap and recovery notes
- **Links**: [github](https://github.com/btuckerc/boilerplate)

## OpenCode Monitor (2026)

Start and stop my OpenCode server from the Mac menu bar.

I can check whether the server’s running, look at the logs, and set it to shut down when I’m not using it.

- **Stack**: Swift, macOS, LaunchAgent, Shell
- **Highlights**:
  - Menu bar status and quick controls
  - Start, stop, and restart actions
  - Optional idle auto-stop
  - Build and uninstall scripts
- **Links**: [github](https://github.com/btuckerc/opencode-menu)

## btuckerc.dev (2025)

You’re on it. Press : to see the commands or / to search my projects.

I built this site with React and Vite. I keep the project list in one JSON file and generate the HTML for each page at build time.

- **Stack**: React, Vite, Tailwind CSS, Framer Motion, Fuse.js
- **Highlights**:
  - Command palette on the colon key
  - Fuzzy project search that forgives typos
  - Keyboard navigation across lists
  - Theme and font switching
- **Links**: [site](https://btuckerc.dev) · [github](https://github.com/btuckerc/site)

## AudioReader (2025)

An audiobook player that lets me read along as I listen.

Whisper generates the captions locally. The browser keeps them in sync with the audio using a VTT file.

- **Stack**: Python, Flask, Whisper, FFmpeg, HTML5 Audio
- **Highlights**:
  - Synced VTT captions
  - HTML5 audio playback
  - Playlist support
  - Local Whisper transcription
- **Links**: [github](https://github.com/btuckerc/audioreader)

## Farkle Scorer (2025)

Tap the dice you rolled and let your iPhone keep score for Farkle.

I added house rules and manual scoring for when we’re playing with real dice. It works offline. I also experimented with nearby multiplayer.

- **Stack**: Swift, SwiftUI, XCTest, Multipeer Connectivity
- **Highlights**:
  - Tap-to-score dice
  - Manual score entry for physical dice
  - Configurable house rules
  - Works completely offline
- **Links**: [app store](https://apps.apple.com/us/app/farkle-scorer/id6756927115) · [github](https://github.com/btuckerc/farkle)

## Spotify DJ (2019)

An experiment in sorting a Spotify playlist by tempo, key, and how danceable the songs are.

I tried weighting Spotify’s audio features to see which songs would sound good next to each other. This one’s older, so check the setup notes first.

- **Stack**: Python, Spotipy, Spotify Web API, OAuth2
- **Highlights**:
  - Audio feature analysis
  - Song-ordering algorithm
  - Playlist and track-library support
  - Configurable weighting
- **Links**: [github](https://github.com/btuckerc/spotify-dj)

## Physical Computing Final (2018)

For a class at Davidson, I put a Raspberry Pi, a camera, a mic, and a light sensor in a plastic garden owl.

The owl counted people on a walkway, measured how loud it was, and tweeted about how busy it was. It also kept track of the average shirt color. This was my final project for DIG333.

- **Stack**: Python, OpenCV, NumPy, Sensors
- **Highlights**:
  - Pi camera with OpenCV people counting
  - Microphone for walkway noise levels
  - Light sensor to put the owl to sleep at night
  - Automated status tweets from the owl
- **Links**: [github](https://github.com/btuckerc/phys-comp-final)

## ComicScanner (2024)

My first attempt at cataloging comics by scanning a barcode or matching a cover.

I used Flask for the web app. It looks up issue details and lets you import or export a collection.

- **Stack**: Python, Flask, JavaScript, Computer Vision APIs
- **Highlights**:
  - Barcode scanning
  - Cover image matching
  - Metadata lookup
  - Collection import and export
- **Links**: [github](https://github.com/btuckerc/ComicScanner)

## RSS News Summarizer (2024)

A way to skim several RSS feeds at once.

It pulls in the latest posts and writes a short Markdown summary of each one.

- **Stack**: Python, RSS Parser, HTML/CSS
- **Highlights**:
  - RSS feed parsing
  - Multi-source aggregation
  - Automatic summaries
  - Markdown output
- **Links**: [github](https://github.com/btuckerc/rss-summarizer)

## Spotify Preference Analyst (2019)

I used my Spotify history to see how similar the songs I listen to are.

I compared tracks using the distance between their Spotify audio features, charted the genres, and tried recommending similar songs.

- **Stack**: Python, Spotipy, NumPy, Spotify Web API
- **Highlights**:
  - Listening history analysis
  - Preference mapping with Euclidean distance
  - Genre charts
  - Recommendation experiments
- **Links**: [github](https://github.com/btuckerc/spotify-analyst)

## earcandy (2026)

I’ll hear a sound in a song and wonder how to make it in Serum. earcandy isolates it and looks for a similar preset.

It separates sounds like basses, plucks, and drum hits locally on an Apple Silicon Mac. I can listen to the stem next to a Serum 2 factory preset and see where else the sound comes up in the song.

- **Stack**: Python, Audio source separation, Serum 2 (VST3)
- **Highlights**:
  - One stem and one .SerumPreset per sound
  - A/B playback of the mix, the isolated sound, and the Serum patch
  - Timeline showing every spot each sound appears
  - Refine, hide, and merge sound families

## Music (2026)

I make music too.

I post tracks and experiments on SoundCloud as tux.
- **Links**: [soundcloud](https://soundcloud.com/tuxix)

## OMP Serve (2026)

A browser client for the OMP sessions on my server.

I can start a conversation, pick one back up, or look at a diff. The agent, files, and shell all stay on the server. I connect over a private network.

- **Stack**: TypeScript, Bun
- **Highlights**:
  - Pick a project and model, then start or resume a conversation
  - Scratch conversations outside any project
  - Git changes view for workspaces

## Tempo (2026)

I wanted to track meals, workouts, and sleep on my iPhone without getting a grade every day.

The log works offline. I can scan a menu or a nutrition label and bring in sleep data from Apple Health. Optional AI planning goes through a server that keeps the API keys off the phone.

- **Stack**: Swift, SwiftUI, WidgetKit, HealthKit
- **Highlights**:
  - Barcode, nutrition label, and menu scanning for fast meal logging
  - Bodyweight, walking, and gym workouts with plain-English form cues
  - Workout Live Activity and Home Screen widgets
  - Apple Health import for sleep and body measurements

## angl-dj (2026)

I’m working on a way to organize my music and plan DJ sets.

So far I have sign-in, the library view, and checks for the background services. I’d like to sync it with Rekordbox.

- **Stack**: Python, FastAPI, React, PostgreSQL, Qdrant
- **Highlights**:
  - Library dashboard for audio files, recordings, analyzed tracks, and crates
  - Health checks for the database, queue, and vector search

## py-trading (2025)

A paper-trading experiment in Python. I wanted to see how well a model’s forecasts held up over different lengths of time.

I store market data in DuckDB and Parquet and limit each backtest to information available on that date. This is a research project, not investment advice.

- **Stack**: Python, DuckDB, XGBoost, LightGBM
- **Highlights**:
  - Point-in-time, as-of data queries
  - Risk limits with sector tilts and a drawdown throttle
  - Daily paper-trading loop with a dry-run mode
- **Links**: [github](https://github.com/btuckerc/py-trading)

## ANGL Comic Scanner (2025)

I can point my iPhone at a comic cover and look up the issue without an internet connection.

For my second attempt, I used a CLZ Comics export to build a library of cover thumbnails. Apple Vision finds likely matches and OpenCV double-checks them on the phone.

- **Stack**: Swift, SwiftUI, OpenCV, Python
- **Highlights**:
  - Runs completely on the phone with no network needed
  - Apple Vision search plus A-KAZE and RANSAC verification
  - Collection bundles built from a CLZ Comics export

## JustBobThoughts (2019)

A Twitter bot that posted the quiet parts of Bob Ross episodes.

I spent a weekend writing a Python script to pick out clips and post them with Tweepy.

- **Stack**: Python, Tweepy
- **Links**: [github](https://github.com/btuckerc/JustBobThoughts)
