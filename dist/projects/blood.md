# Rust and Blood — Migration Benchmarks — Tucker Craig

> Compare runtime, memory and file sizes from Tucker Craig’s experiments moving individual tasks to Rust and Blood, including cases where the original code won.

Canonical: https://btuckerc.dev/projects/blood

## Rust and Blood

By [Tucker Craig](https://btuckerc.dev/about)

I rewrote parts of my Python and Swift projects in Rust, then tried the same jobs in [Blood](https://blood-lang.org/). I kept the inputs fixed and checked the answers.

## Reading 200,001 lines of transcripts

**104 ms** saved moving from Rust to Blood

- **Python**: 1,525.1 ms

- **Rust**: 316.1 ms

- **Blood**: 212.1 ms

**11.5 MiB** extra moving from Rust to Blood

- **Python**: 76.9 MiB

- **Rust**: 54.6 MiB

- **Blood**: 66.1 MiB

61.49 MiB of generated data · median of nine runs · one AMD EPYC core

Rust cut 1.21 seconds off a single pass. Blood saved another 104 ms and used 11.5 MiB more memory than Rust. All three produced identical usage records. I use a Blood reader for large files in Year in Code. For small files, Python often finishes before the helper can start.

## 2,000 games in five seconds

- **Python**: 134.4 s

- **Rust**: 5.07 s

Catan bot evaluation · 20 workers · median of three runs

The Rust port saved just over two minutes per batch. Winners, scores and turn counts matched in all 2,000 games.

Why I kept the longest road search in Rust

I tried a smaller road graph in both languages. In a separate test with four identical bots, the median CPU time per game was 5.40 ms with Blood and 5.72 ms with compact Rust. After a rebuild, Rust came in at 4.32 ms and Blood at 4.99 ms. I kept the smaller graph and the single-language engine.

## Does this puzzle have just one solution?

- **Swift**: 31.84 ms

- **Rust**: 5.62 ms

- **Blood**: 6.11 ms

Inkjoin · 2,851 recorded checks · median of nine runs

Rust saved 26 ms over Swift in a batch. Blood took about half a millisecond longer than Rust. But Inkjoin needs each answer before it can decide which clue to remove next. Even feeding it all the answers in advance only cut generation from 46 to 24 ms. I kept the generator in Swift.

## Checking audio and transcripts on my Mac

### StreamApp

- **Python**: 6.8111 ms

- **Blood**: 0.185 ms

Verify one second of generated audio

### Dictation

- **Python**: 56.2761 ms

- **Blood**: 4.5716 ms

Score a 1,000-word test transcript

Both test tools now call Blood. I alternated the Python and Blood versions for nine timed runs and got identical results every time. These medians measure verification after recording and transcription.

Inside Dictation, I kept RustFFT for the live visualizer. It processed a 1,024-sample frame in 3.89 µs. The Blood version took 9.87 µs.

## Smaller files in the app bundle

### angl scripts · 83% smaller

- **Scripts**: 946,227 B

- **Packed**: 163,402 B

AdGuard and Dark Reader scripts

### Inkjoin data · 91% smaller

- **JSON**: 537,757 B

- **Packed**: 50,431 B

Full puzzle collection

I run Blood’s compressor when I update these files. In Inkjoin I also changed how I store clues, so the savings include both changes.

The angl Mac app went from 44.7 MB to 24.1 MB, a 46% reduction. Both builds already had the packed scripts. Nearly all of the 20.6 MB came from compressing the filter lists with LZFSE and removing an extra text copy.

## Sharing code across Kinfolio’s 15 pages

- **Before**: 14.474 MB

- **Shared**: 14.156 MB

Linux release build · Rust 1.98.1 · Blood 0.0.23 · decimal MB

In the compact build of [Kinfolio](https://btuckerc.dev/projects/kinfolio), I pack common HTML, styles and scripts once. That shaved 318 kB off the executable. Median time to assemble the tree page on first use rose to 3.12 ms from 2.64 ms. Rust caches the result. With all 15 pages and both maps loaded, the cache held 133 kB more text.

- [all projects](https://btuckerc.dev/projects)
