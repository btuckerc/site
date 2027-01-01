import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import Byline from '../components/Byline'
import PageMeta from '../components/PageMeta'
import { useActiveSection } from '../hooks/useActiveSection'
import '../styles/project-navigation.css'
import '../styles/technical-readability.css'
import '../styles/blood.css'

const sections = [
  ['reader', 'Transcripts'],
  ['games', 'Game simulations'],
  ['puzzles', 'Inkjoin'],
  ['mac', 'Mac tools'],
  ['packing', 'App bundles'],
  ['kinfolio', 'Kinfolio'],
]
const ids = sections.map(([id]) => id)
const numbers = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 })

function Bars({ label, rows, unit = 'ms' }) {
  const max = Math.max(...rows.map(([, value]) => value))
  return (
    <dl className="blood-bars" aria-label={label}>
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>
            <span className="blood-track" aria-hidden="true">
              <span style={{ width: `${100 * value / max}%` }} />
            </span>
            {numbers.format(value)} {unit}
          </dd>
        </div>
      ))}
    </dl>
  )
}

// Same generated input, pinned CPU and nine measured rounds for all three readers.
const reader = {
  'Elapsed time': {
    rows: [['Python', 1525.1], ['Rust', 316.1], ['Blood', 212.1]],
    unit: 'ms',
    result: '104 ms',
    delta: 'saved',
  },
  'Peak memory': {
    rows: [['Python', 76.9], ['Rust', 54.6], ['Blood', 66.1]],
    unit: 'MiB',
    result: '11.5 MiB',
    delta: 'extra',
  },
}

function Reader() {
  const [metric, setMetric] = useState('Elapsed time')
  return (
    <figure className="blood-reader">
      <div className="blood-switch" role="group" aria-label="Transcript benchmark">
        {Object.keys(reader).map((name) => (
          <button type="button" key={name} aria-pressed={name === metric} onClick={() => setMetric(name)}>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {Object.entries(reader).map(([name, { rows, unit, result, delta }]) => (
          <div hidden={metric !== name} key={name} className="blood-metric">
            <p className="blood-result"><strong>{result}</strong> {delta} moving from Rust to Blood</p>
            <Bars label={name} rows={rows} unit={unit} />
          </div>
        ))}
      </div>
      <figcaption>61.49 MiB of generated data · median of nine runs · one AMD EPYC core</figcaption>
    </figure>
  )
}

export default function Blood() {
  const active = useActiveSection(ids)
  const mobile = useRef(null)
  const links = sections.map(([id, name], i) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
      onClick={() => { if (mobile.current) mobile.current.open = false }}>
      <span aria-hidden="true">0{i + 1}</span>{name}
    </a>
  ))
  return (
    <>
      <PageMeta route="/projects/blood" />
      <div className="case-study-page technical-readability-page blood-page tui-page-shell min-h-svh">
        <div className="tui-rail">
          <Breadcrumb items={[
            { label: 'home', to: '/' },
            { label: 'projects', to: '/projects' },
            { label: 'blood' },
          ]} />
          <div className="story-layout">
            <aside className="story-nav-desktop" aria-label="On this page">
              <p className="case-study-kicker">On this page</p>
              <nav className="story-section-links" aria-label="Benchmark sections">
                {links}
              </nav>
              <Link className="story-overview" to="/projects">all projects</Link>
            </aside>
            <article className="story-article">
              <header className="case-study-header">
                <p className="case-study-eyebrow">Benchmarks / December 2026</p>
                <h1 className="tui-page-title mt-3 text-3xl font-bold sm:text-4xl">Rust and Blood</h1>
                <Byline />
                <p className="case-study-copy mt-3">
                  I rewrote parts of my Python and Swift projects in Rust, then tried the same jobs
                  in <a href="https://blood-lang.org/" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note">Blood</a>. I kept the inputs fixed and checked the answers.
                </p>
              </header>

              <details className="story-nav-mobile" ref={mobile}>
                <summary className="tui-summary">
                  <span className="tui-disclosure" aria-hidden="true" />On this page
                </summary>
                <nav className="story-section-links" aria-label="Benchmark sections">{links}</nav>
              </details>
              <div className="technical-readability-panel">
                <section id="reader" aria-labelledby="reader-title">
                  <h2 className="case-study-section-title" id="reader-title"><a href="#reader">Reading 200,001 lines of transcripts</a></h2>
                  <Reader />
                  <p className="case-study-copy">
                    Rust cut 1.21 seconds off a single pass. Blood saved another 104 ms and used
                    11.5 MiB more memory than Rust. All three produced identical usage records.
                    I use a Blood reader for large files in Year in Code. For small files, Python
                    often finishes before the helper can start.
                  </p>
                </section>

                <section id="games" className="case-study-section" aria-labelledby="games-title">
                  <h2 className="case-study-section-title" id="games-title"><a href="#games">2,000 games in five seconds</a></h2>
                  <figure>
                    <Bars label="2,000 simulated games" unit="s" rows={[['Python', 134.4], ['Rust', 5.07]]} />
                    <figcaption>Catan bot evaluation · 20 workers · median of three runs</figcaption>
                  </figure>
                  <p className="case-study-copy">
                    The Rust port saved just over two minutes per batch. Winners, scores
                    and turn counts matched in all 2,000 games.
                  </p>
                  <details>
                    <summary className="tui-summary">
                      <span className="tui-disclosure" aria-hidden="true" />Why I kept the longest road search in Rust
                    </summary>
                    <p className="case-study-copy">
                      I tried a smaller road graph in both languages. In a separate test with four
                      identical bots, the median CPU time per game was 5.40 ms with Blood and
                      5.72 ms with compact Rust. After a rebuild, Rust came in at 4.32 ms and
                      Blood at 4.99 ms. I kept the smaller graph and the single-language engine.
                    </p>
                  </details>
                </section>

                <section id="puzzles" className="case-study-section" aria-labelledby="puzzles-title">
                  <h2 className="case-study-section-title" id="puzzles-title"><a href="#puzzles">Does this puzzle have just one solution?</a></h2>
                  <figure>
                    <Bars label="Puzzle checks" rows={[['Swift', 31.84], ['Rust', 5.62], ['Blood', 6.11]]} />
                    <figcaption>Inkjoin · 2,851 recorded checks · median of nine runs</figcaption>
                  </figure>
                  <p className="case-study-copy">
                    Rust saved 26 ms over Swift in a batch. Blood took about half a millisecond
                    longer than Rust. But Inkjoin needs each answer before it can decide which clue
                    to remove next. Even feeding it all the answers in advance only cut generation
                    from 46 to 24 ms. I kept the generator in Swift.
                  </p>
                </section>

                <section id="mac" className="case-study-section" aria-labelledby="mac-title">
                  <h2 className="case-study-section-title" id="mac-title"><a href="#mac">Checking audio and transcripts on my Mac</a></h2>
                  <div className="blood-pair">
                    <figure>
                      <h3>StreamApp</h3>
                      <Bars label="Audio verification" rows={[['Python', 6.8111], ['Blood', 0.185]]} />
                      <figcaption>Verify one second of generated audio</figcaption>
                    </figure>
                    <figure>
                      <h3>Dictation</h3>
                      <Bars label="Word error scoring" rows={[['Python', 56.2761], ['Blood', 4.5716]]} />
                      <figcaption>Score a 1,000-word test transcript</figcaption>
                    </figure>
                  </div>
                  <p className="case-study-copy">
                    Both test tools now call Blood. I alternated the Python and Blood versions for
                    nine timed runs and got identical results every time. These medians measure
                    verification after recording and transcription.
                  </p>
                  <p className="case-study-copy">
                    Inside Dictation, I kept RustFFT for the live visualizer. It processed a
                    1,024-sample frame in 3.89 µs. The Blood version took 9.87 µs.
                  </p>
                </section>

                <section id="packing" className="case-study-section" aria-labelledby="packing-title">
                  <h2 className="case-study-section-title" id="packing-title"><a href="#packing">Smaller files in the app bundle</a></h2>
                  <div className="blood-pair">
                    <figure>
                      <h3>angl scripts · 83% smaller</h3>
                      <Bars label="Browser scripts" unit="B" rows={[['Scripts', 946227], ['Packed', 163402]]} />
                      <figcaption>AdGuard and Dark Reader scripts</figcaption>
                    </figure>
                    <figure>
                      <h3>Inkjoin data · 91% smaller</h3>
                      <Bars label="Puzzle data" unit="B" rows={[['JSON', 537757], ['Packed', 50431]]} />
                      <figcaption>Full puzzle collection</figcaption>
                    </figure>
                  </div>
                  <p className="case-study-copy">
                    I run Blood’s compressor when I update these files. In Inkjoin I also
                    changed how I store clues, so the savings include both changes.
                  </p>
                  <p className="case-study-copy">
                    The angl Mac app went from 44.7 MB to 24.1 MB, a 46% reduction. Both builds already had
                    the packed scripts. Nearly all of the 20.6 MB came from compressing the filter lists
                    with LZFSE and removing an extra text copy.
                  </p>
                </section>

                <section id="kinfolio" className="case-study-section" aria-labelledby="kinfolio-title">
                  <h2 className="case-study-section-title" id="kinfolio-title"><a href="#kinfolio">Sharing code across Kinfolio’s 15 pages</a></h2>
                  <figure>
                    <Bars label="Kinfolio executable size" unit="MB" rows={[['Before', 14.474], ['Shared', 14.156]]} />
                    <figcaption>Linux release build · Rust 1.98.1 · Blood 0.0.23 · decimal MB</figcaption>
                  </figure>
                  <p className="case-study-copy">
                    In the compact build of <Link to="/projects/kinfolio">Kinfolio</Link>, I pack common HTML, styles and scripts once.
                    That shaved 318 kB off the executable. Median time to assemble the tree page on first use rose to 3.12 ms from 2.64 ms. Rust caches the result. With all 15 pages
                    and both maps loaded, the cache held 133 kB more text.
                  </p>
                </section>
                <Link to="/projects" className="tui-link-chip mt-8">all projects</Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  )
}
