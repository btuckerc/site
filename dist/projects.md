# Projects — Tucker Craig

> Complete reviewed catalog of 34 software, systems, iOS, macOS, Windows, and hardware projects by Tucker Craig.

Canonical: https://btuckerc.dev/projects

## Kinfolio (2026)

A private family tree with QR invitations, photo albums and recorded interviews.

[Catalog entry](https://btuckerc.dev/projects#kinfolio) · Status: active

I choose what each relative can see and keep unsorted originals in a private drop box. My agents can search 162,608 newspaper pages locally in about two seconds.

- **Stack**: Rust, SQLite, Tesseract, HTML
- **Links**: [how it works](https://btuckerc.dev/projects/kinfolio)

## Rust and Blood (2026)

I timed the same jobs in several languages and measured what they cost in memory and disk space.

[Catalog entry](https://btuckerc.dev/projects#blood) · Status: active

One transcript reader went from 1.53 seconds in Python to 316 milliseconds in Rust and 212 in Blood. The fastest version used more memory.
- **Links**: [compare results](https://btuckerc.dev/projects/blood)

## Spawn Park (2026)

A multiplayer playground in your browser. Race down a mountain, play a board game or start a snowball fight.

[Catalog entry](https://btuckerc.dev/projects#spawn-park) · Status: active

I started with a question about how responsive a multiplayer game could feel in a browser. I tracked the first 56 hours of development, from the first playable link to the details that took dozens of follow-ups.

- **Stack**: Rust, WebAssembly, WebGL, WebTransport
- **Links**: [build report](https://btuckerc.dev/projects/spawn-park) · [play](https://spawnpark.com/)

## Glasswork (2026)

I’m using ray tracing to simulate four different full-frame lenses on photos I’ve taken with my iPhone.

[Catalog entry](https://btuckerc.dev/projects#glasswork) · Status: active

I use Depth Pro 2 to estimate how far away everything is, then trace light through published lens designs to figure out what should be out of focus. It’s a private TestFlight build for iPhone 17 Pro on iOS 26. The model weights are for research only, so I’m keeping it off the App Store.

- **Stack**: iOS, Core ML, Depth Pro 2, Metal
- **Highlights**:
  - On-device metric depth from a single photo using Depth Pro 2 (B model) scaled by EXIF focal length
  - Ray-traced point-spread functions for Zeiss Planar 50mm f/1.4, Leica Summilux 35mm f/1.4 ASPH, Nikon 85mm f/1.4D, and Zeiss Biotar 58mm f/2
  - Layered Metal GPU renderer in linear light checked against a CPU reference renderer (mean difference under 3/255)
  - Real Dist and Equiv. Mag distance modes, with exports up to 12 MP
- **Links**: [page](https://btuckerc.dev/projects/glasswork) · [github](https://github.com/btuckerc/glasswork)

## angl browser (2026)

I wanted a browser where I could hide every toolbar, find a tab by typing a few letters and open two pages side by side.

[Catalog entry](https://btuckerc.dev/projects#angl-browser) · Status: active

I keep related tabs in a tree and use separate Containers to sign into the same site twice. I cut the Mac app from 44.7 MB to 24.1 MB, a 46% reduction. Most of the savings came from the ad blocker’s filter lists. The unsigned Windows 11 x64 beta comes as a 260 kB portable ZIP and uses Microsoft’s WebView2 runtime.

- **Stack**: Swift, AppKit, WebKit, Rust, Blood, WebView2
- **Highlights**:
  - ⌘T searches tabs, bookmarks, history and the archive. ⌘K opens commands.
  - Site controls for JavaScript, ad blocking, dark mode and volume
  - Bitwarden autofill and passkeys, plus the Apple Passwords picker
  - Reader and Copy Page as Markdown use sandboxed Blood tools. Packing the AdGuard and Dark Reader scripts with Blood cut their combined size by 83%, from 946,227 to 163,402 bytes.
- **Links**: [github](https://github.com/btuckerc/angl-browser) · [download](https://github.com/btuckerc/angl-browser/releases/latest)

## winstream (2026)

I built a Windows app for recording games and streaming to Twitch. In my 1080p60 recording test, the engine used about a third as much private memory as OBS.

[Catalog entry](https://btuckerc.dev/projects#winstream) · Status: active

After building StreamApp for Mac, I wrote a Windows 11 version in Rust. I compared it with OBS 32.0.2 on a 9950X3D and RTX 4090 using a simulated game, a camera placeholder, chat and desktop audio. Average frame rates were within 1%, though OBS handled the slowest frames better at the 599 fps cap. I haven’t released winstream publicly.

- **Stack**: Rust, Direct3D 11, WGC, NVENC, WASAPI
- **Highlights**:
  - In November’s recording test, winstream used 262 MB of private memory against 788–931 MB for OBS, a saving of 526–669 MB. Video memory was 150 MB against 233–259 MB.
  - Per-app audio, RNNoise microphone cleanup, loudness leveling and a separate VOD track
  - Camera denoising, scene transitions and Twitch chat and alert overlays
  - In a December test, decoding 480 frames of generated stereo audio took 0.23 µs per buffer, down from 2.30 µs.

## Inkjoin (2026)

Use the numbers to figure out which squares to fill in. All the ink has to connect, and you can’t fill in an entire 2×2 square. When you’re done, you get a drawing.

[Catalog entry](https://btuckerc.dev/projects#inkjoin) · Status: active

Each daily puzzle earns a postmark. Today and yesterday are free. In Studio you can draw a puzzle and send it to a friend. Ribbon turns linked 6×6 boards into one long puzzle. Requires iOS 26.

- **Stack**: Swift, SwiftUI, Cloudflare Workers
- **Highlights**:
  - Nine chapters and seven special modes
  - Daily puzzles that get harder through the week
  - Hints that show where to look, explain a step, and can fill it in
  - Solved puzzles saved as drawings
- **Links**: [app store](https://apps.apple.com/us/app/inkjoin-daily-logic-puzzles/id6819753465) · [support](https://btuckerc.dev/inkjoin/support)

## Herdwick (2026)

If an agent’s waiting on me, I can see what it needs and answer it from my iPhone or iPad.

[Catalog entry](https://btuckerc.dev/projects#herdwick) · Status: active

Herdwick connects over SSH and shows the agents herdr is tracking as conversations. You can also open the terminal. You’ll need iOS 26 and a Mac or Linux machine running herdr. I’m independent of herdr and Tailscale.

- **Stack**: Swift, SwiftTerm, SSH, TailscaleKit
- **Highlights**:
  - Inbox of agents across hosts, with the ones waiting on you at the top
  - omp, Claude Code, and Codex transcripts shown as chat
  - Native controls for questions and permission prompts
  - Works over plain SSH or Tailscale, with no account or analytics
- **Links**: [app store](https://apps.apple.com/app/id6815920496) · [github](https://github.com/btuckerc/herdwick) · [support](https://btuckerc.dev/herdwick/support) · [privacy](https://btuckerc.dev/privacy/herdwick)

## Dictation (2026)

My take on Handy for Mac. I can dictate a whole prompt and teach it the names of the tools I use.

[Catalog entry](https://btuckerc.dev/projects#dictation) · Status: active

⌥Space starts offline dictation once I’ve downloaded a model. Only the cleanup shortcut sends text to the OpenAI-compatible server I choose. If it times out after three seconds, I still get the original transcript. The signed, notarized Apple Silicon ZIP for 0.1.4 is 18.3 MB. You can download either model separately or get both for about 1.6 GB.

- **Stack**: Rust, Tauri, Parakeet, Whisper
- **Highlights**:
  - Fast uses Parakeet. Accurate gives Whisper my project names and technical terms during recognition.
  - Whole-word replacements after transcription, plus separate controls for the overlay and live transcript
  - In my development build, caching a 507-word dictionary cut median matching time from 378 to 94.5 µs on a Mac. All 240 generated examples matched the old results.
- **Links**: [github](https://github.com/btuckerc/dictation) · [download](https://github.com/btuckerc/dictation/releases/latest)

## CenterSeat (2026)

CenterSeat compares movie showtimes to find seats together. You book with the ticket provider.

[Catalog entry](https://btuckerc.dev/projects#center-seat) · Status: active

I got tired of opening every seating chart to figure that out. Center Seat compares movie seats across showtimes and ranks the groups that fit where you like to sit. Live searches need a data provider.

- **Stack**: Go, Node.js, Docker, OpenCinema, Atom
- **Highlights**:
  - Compares seat maps across nearby showtimes
  - Ranks contiguous seats based on where you like to sit
  - Pluggable data provider for live showtime searches
- **Links**: [site](https://movies.angl.gg) · [github](https://github.com/btuckerc/center-seat)

## Flipping Seven Calculator (2025)

An offline card game scorekeeper for iPhone and iPad.

[Catalog entry](https://btuckerc.dev/projects#flipping-seven-calculator) · Status: active

Tap the cards you drew to total up the round, including bonuses. You can undo a mistake or pick up a game where you left off.

- **Stack**: Swift, SwiftUI, XCTest, iOS
- **Highlights**:
  - Round history and undo
  - Saves games locally on your device
  - Post-game stats
  - iPhone and iPad layouts
- **Links**: [app store](https://apps.apple.com/us/app/flipping-seven-calculator/id6756905042) · [github](https://github.com/btuckerc/flip7calculator) · [privacy](https://btuckerc.dev/privacy/flipping-seven-calculator)

## Jeopardy Study App (2024)

trivrdy lets me practice original Jeopardy-style clues by category or play a full board.

[Catalog entry](https://btuckerc.dev/projects#trivrdy) · Status: active

Check your answers and see which categories need more practice.

- **Stack**: Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma
- **Highlights**:
  - Clue search and category practice
  - Full-board game mode
  - Answer checking
  - Progress tracking
- **Links**: [site](https://trivrdy.com) · [github](https://github.com/btuckerc/jeopardy)

## Pace Bar (2026)

My Mac menu bar shows how much of my Codex and Claude limits I’ve used, how fast my local model is running, and what’s left on OpenRouter.

[Catalog entry](https://btuckerc.dev/projects#pace-bar) · Status: active

I forked CodexBar by Peter Steinberger and contributors because I kept leaving quota unused at reset. Pace Bar estimates how much I’ll leave on the table across accounts, including the 30-day Free allowance. I switch accounts myself. The signed, notarized 0.6.1 ZIP is 2.05 MB for Apple Silicon on macOS 14 or later.

- **Stack**: Swift, SwiftUI, AppKit
- **Highlights**:
  - One quota ring per Codex and Claude subscription
  - Pooled Codex forecast that flags quota about to reset unused
  - Local inference token counts and speed, with optional GPU readings
  - OpenRouter balance kept separate from estimated API cost
- **Links**: [github](https://github.com/btuckerc/pace-bar) · [download](https://github.com/btuckerc/pace-bar/releases/latest)

## StreamApp (2026)

I can record a window, draw on my screen, or go live on Twitch from the Mac menu bar.

[Catalog entry](https://btuckerc.dev/projects#streamapp) · Status: active

I switch between my desktop, a split view and the camera with keyboard shortcuts. If I step away, a fourth scene puts up a message and mutes my mic. StreamApp 1.4.0 includes FFmpeg in a 5.2 MB signed, notarized ZIP for Apple Silicon on macOS 26 or later.

- **Stack**: Swift, FFmpeg, WebRTC
- **Highlights**:
  - Recoverable screen and window recordings, with a confirmation before going live on Twitch
  - Webcam positioning, a teleprompter by the notch and drawing tools
  - Optional privacy shield that delays output by half a second to cover detected credentials. It can miss things.
  - Adjustable audio sync and automatic recovery when the mic reconnects
  - In my development build, I used Swift SIMD to speed up the privacy shield. Checking a 512 × 48 pixel match took 11.84 µs, down from 21.91 µs.
- **Links**: [github](https://github.com/btuckerc/streamapp) · [download](https://github.com/btuckerc/streamapp/releases/latest)

## Tablet Companion (2026)

I use the buttons on my Wacom tablet to switch drawing tools in StreamApp.

[Catalog entry](https://btuckerc.dev/projects#tablet-companion) · Status: active

This walks you through installing the driver and setting up the drawing shortcuts. It leaves the other buttons alone. I’ve only tested the Intuos BT S with driver 6.4.14-1. The signed 1.0.1 ZIP is 1.25 MB for Apple Silicon on macOS 26 or later.

- **Stack**: Swift, Wacom Driver
- **Highlights**:
  - Guided Wacom driver download and installer handoff
  - Suggested button layout for StreamApp drawing
  - Restore previous button mappings anytime
  - Local backups of your tablet settings
- **Links**: [github](https://github.com/btuckerc/tablet-companion) · [download](https://github.com/btuckerc/tablet-companion/releases/latest)

## Boilerplate (2019)

The dotfiles I use on my Mac and Linux machines.

[Catalog entry](https://btuckerc.dev/projects#boilerplate) · Status: active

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

[Catalog entry](https://btuckerc.dev/projects#opencode-menu) · Status: active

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

[Catalog entry](https://btuckerc.dev/projects#site) · Status: active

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

[Catalog entry](https://btuckerc.dev/projects#audioreader) · Status: maintained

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

[Catalog entry](https://btuckerc.dev/projects#farkle) · Status: recent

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

[Catalog entry](https://btuckerc.dev/projects#spotify-dj) · Status: earlier experiment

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

[Catalog entry](https://btuckerc.dev/projects#phys-comp-final) · Status: historical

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

[Catalog entry](https://btuckerc.dev/projects#comic-scanner-legacy) · Status: legacy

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

[Catalog entry](https://btuckerc.dev/projects#rss-summarizer) · Status: legacy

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

[Catalog entry](https://btuckerc.dev/projects#spotify-analyst) · Status: legacy

I compared tracks using the distance between their Spotify audio features, charted the genres, and tried recommending similar songs.

- **Stack**: Python, Spotipy, NumPy, Spotify Web API
- **Highlights**:
  - Listening history analysis
  - Preference mapping with Euclidean distance
  - Genre charts
  - Recommendation experiments
- **Links**: [github](https://github.com/btuckerc/spotify-analyst)

## Paper Brutal (2026)

An Obsidian theme with thick ink lines, pink accents and a warm paper background.

[Catalog entry](https://btuckerc.dev/projects#obsidian-paper-brutal) · Status: active

I gave pane dividers the heaviest lines and saved the thinnest ones for tables. The light and dark palettes share a layout.
- **Links**: [github](https://github.com/btuckerc/obsidian-paper-brutal)

## earcandy (2026)

I’ll hear a sound in a song and wonder how to make it in Serum. earcandy isolates it and looks for a similar preset.

[Catalog entry](https://btuckerc.dev/projects#earcandy) · Status: active

It separates sounds like basses, plucks, and drum hits locally on an Apple Silicon Mac. I can listen to the stem next to a Serum 2 factory preset and see where else the sound comes up in the song.

- **Stack**: Python, Audio source separation, Serum 2 (VST3)
- **Highlights**:
  - One stem and one .SerumPreset per sound
  - A/B playback of the mix, the isolated sound, and the Serum patch
  - Timeline showing every spot each sound appears
  - Refine, hide, and merge sound families

## Music (2026)

I make music too.

[Catalog entry](https://btuckerc.dev/projects#music) · Status: active

I post tracks and experiments on SoundCloud as tux.
- **Links**: [soundcloud](https://soundcloud.com/tuxix)

## OMP Serve (2026)

A browser client for the OMP sessions on my server.

[Catalog entry](https://btuckerc.dev/projects#omp-serve) · Status: active

I can start a conversation, pick one back up, or look at a diff. The agent, files, and shell all stay on the server. I connect over a private network.

- **Stack**: TypeScript, Bun
- **Highlights**:
  - Pick a project and model, then start or resume a conversation
  - Scratch conversations outside any project
  - Git changes view for workspaces

## Tempo (2026)

I wanted to track meals, workouts, and sleep on my iPhone without getting a grade every day.

[Catalog entry](https://btuckerc.dev/projects#tempo) · Status: recent

The log works offline. I can scan a menu or a nutrition label and bring in sleep data from Apple Health. Optional AI planning goes through a server that keeps the API keys off the phone.

- **Stack**: Swift, SwiftUI, WidgetKit, HealthKit
- **Highlights**:
  - Barcode, nutrition label, and menu scanning for fast meal logging
  - Bodyweight, walking, and gym workouts with plain-English form cues
  - Workout Live Activity and Home Screen widgets
  - Apple Health import for sleep and body measurements

## angl-dj (2026)

I’m working on a way to organize my music and plan DJ sets.

[Catalog entry](https://btuckerc.dev/projects#angl-dj) · Status: prototype

So far I have sign-in, the library view, and checks for the background services. I’d like to sync it with Rekordbox.

- **Stack**: Python, FastAPI, React, PostgreSQL, Qdrant
- **Highlights**:
  - Library dashboard for audio files, recordings, analyzed tracks, and crates
  - Health checks for the database, queue, and vector search

## py-trading (2025)

A paper-trading experiment in Python. I wanted to see how well a model’s forecasts held up over different lengths of time.

[Catalog entry](https://btuckerc.dev/projects#py-trading) · Status: earlier experiment

I store market data in DuckDB and Parquet and limit each backtest to information available on that date. This is a research project, not investment advice.

- **Stack**: Python, DuckDB, XGBoost, LightGBM
- **Highlights**:
  - Point-in-time, as-of data queries
  - Risk limits with sector tilts and a drawdown throttle
  - Daily paper-trading loop with a dry-run mode
- **Links**: [github](https://github.com/btuckerc/py-trading)

## ANGL Comic Scanner (2025)

I can point my iPhone at a comic cover and look up the issue without an internet connection.

[Catalog entry](https://btuckerc.dev/projects#angl-comic-scanner) · Status: earlier experiment

For my second attempt, I used a CLZ Comics export to build a library of cover thumbnails. Apple Vision finds likely matches and OpenCV double-checks them on the phone.

- **Stack**: Swift, SwiftUI, OpenCV, Python
- **Highlights**:
  - Runs completely on the phone with no network needed
  - Apple Vision search plus A-KAZE and RANSAC verification
  - Collection bundles built from a CLZ Comics export

## JustBobThoughts (2019)

A Twitter bot that posted the quiet parts of Bob Ross episodes.

[Catalog entry](https://btuckerc.dev/projects#justbobthoughts) · Status: historical

I spent a weekend writing a Python script to pick out clips and post them with Tweepy.

- **Stack**: Python, Tweepy
- **Links**: [github](https://github.com/btuckerc/JustBobThoughts)
