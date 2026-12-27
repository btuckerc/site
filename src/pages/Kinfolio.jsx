import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import PageMeta from '../components/PageMeta'
import { useActiveSection } from '../hooks/useActiveSection'
import '../styles/technical-readability.css'
import '../styles/project-navigation.css'
import '../styles/kinfolio.css'

const sections = [
  ['branch', 'The tree', 'Was Ruth Ada’s mother?'],
  ['records', 'AI research', 'One will, three readings'],
  ['estimates', 'Estimates', 'How uncertainty adds up'],
  ['review', 'Second opinions', 'When did a second reader change my mind?'],
]
const ids = sections.map(([id]) => id)

function Branch() {
  const [cut, setCut] = useState(false)
  return (
    <figure className="kf-figure">
      <figcaption>Fictional family · Ada’s ancestors</figcaption>
      <div className="kf-tree" data-cut={cut} aria-hidden="true">
        <div className="kf-row">
          {['Nell', 'Silas', 'June', 'Amos'].map(name => <span key={name}>{name}</span>)}
        </div>
        <svg viewBox="0 0 400 40" preserveAspectRatio="none">
          <path d="M50 0 V10 Q50 20 60 20 H140 Q150 20 150 10 V0 M100 20 V40" />
          <path d="M250 0 V10 Q250 20 260 20 H340 Q350 20 350 10 V0 M300 20 V40" />
        </svg>
        <div className="kf-row">
          <span>Ruth</span><span>John</span>
        </div>
        <svg viewBox="0 0 400 56" preserveAspectRatio="none">
          <path className="kf-lead" d="M100 0 V16 Q100 28 112 28 H184 Q196 28 196 40 V56" />
          <path d="M300 0 V16 Q300 28 288 28 H216 Q204 28 204 40 V56" />
        </svg>
        <div className="kf-row"><span>Ada</span></div>
      </div>
      <div className="kf-controls">
        <button type="button" onClick={() => setCut(!cut)}>
          {cut ? 'Restore Ruth’s link' : 'Remove Ruth’s link'}
        </button>
        <p role="status">{cut
          ? '3 ancestors left. Ada still connects to John and his parents, June and Amos.'
          : '6 ancestors. Ada’s father is John, son of June and Amos. The dashed link to Ruth adds her parents, Nell and Silas.'}</p>
      </div>
    </figure>
  )
}

const readings = [
  ['Index', 'Probate index · entry 82', 'Ada, ', 'daughter', ' of Ruth', 'The index points to a page in Ruth’s will. I keep the page number so I can check what the clerk actually wrote.'],
  ['Family notes', 'Notebook · leaf 7', 'Ruth left her ', 'daughter', ' Ada the clock.', 'The footnote cites entry 82. Both mentions of “daughter” trace back to the same index.'],
  ['Will', 'Will book B · p. 41 · line 8', 'To my ', '[grand?]daughter', ' Ada I give my clock.', 'Those faint letters could make Ruth Ada’s grandmother. I’d compare the clerk’s handwriting on nearby pages and look for Ada’s baptism record.'],
]

function Record() {
  const [selected, setSelected] = useState(2)
  return (
    <figure className="kf-figure">
      <figcaption>Fictional excerpts · compare the wording</figcaption>
      <div className="kf-buttons" role="group" aria-label="Choose a record">
        {readings.map(([label], i) => (
          <button key={label} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>{label}</button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {readings.map(([label, locator, start, word, end, note], i) => (
          <div key={label} hidden={i !== selected} className="kf-reading">
            <blockquote className="kf-paper">
              <p>{locator}</p>
              {start}<mark>{word}</mark>{end}
            </blockquote>
            <p className="kf-note">{note}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

function Estimates() {
  const [first, setFirst] = useState(70)
  return (
    <figure className="kf-figure">
      <figcaption>Illustrative estimates · one possible line</figcaption>
      <label className="kf-slider">
        <span>Chance Ruth is Ada’s mother <strong>{first}%</strong></span>
        <input type="range" min="20" max="90" step="10" value={first}
          aria-label="Chance Ruth is Ada’s mother" aria-valuetext={first + '%'}
          onChange={event => setFirst(Number(event.target.value))} />
      </label>
      <div className="kf-bars">
        {[['Ada → Ruth?', first], ['Ada → Ruth? → Nell?', first * 0.8]].map(([line, odds]) => (
          <div key={line}>
            <p>{line} <strong>{odds}%</strong></p>
            <div className="kf-track"><div style={{ width: odds + '%' }} /></div>
          </div>
        ))}
      </div>
      <p className="kf-note" aria-live="polite">Given that Ruth is the right person, put the chance of Nell being her mother at 80%. For both links to hold, that gives {first}% × 80% = {first * 0.8}%.</p>
    </figure>
  )
}

export default function Kinfolio() {
  const active = useActiveSection(ids)
  const mobile = useRef(null)
  const links = sections.map(([id, label], i) => (
    <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
      onClick={() => { if (mobile.current) mobile.current.open = false }}>
      <span aria-hidden="true">0{i + 1}</span>{label}
    </a>
  ))

  return (
    <>
      <PageMeta route="/projects/kinfolio" />
      <div className="case-study-page technical-readability-page tui-page-shell min-h-svh kinfolio-page">
        <div className="tui-rail">
          <Breadcrumb items={[{ label: 'home', to: '/' }, { label: 'projects', to: '/projects' }, { label: 'kinfolio' }]} />
          <div className="story-layout">
            <aside className="story-nav-desktop" aria-label="On this page">
              <p className="case-study-kicker">On this page</p>
              <nav className="story-section-links" aria-label="Kinfolio sections">{links}</nav>
              <Link className="story-overview" to="/projects">all projects</Link>
            </aside>
            <article className="story-article">
              <header className="case-study-header">
                <p className="case-study-eyebrow">projects / kinfolio</p>
                <h1 className="tui-page-title mt-3 text-3xl font-bold leading-tight sm:text-4xl">Kinfolio</h1>
                <p className="case-study-copy mt-4">
                  I built Kinfolio to research my family history. Relatives can add what they remember. I can trace a relationship to a particular page and see what changes if I misread one word.
                </p>
              </header>
              <details className="story-nav-mobile" ref={mobile}>
                <summary className="tui-summary">
                  <span className="tui-disclosure" aria-hidden="true" />On this page
                </summary>
                <nav className="story-section-links" aria-label="Kinfolio sections">{links}</nav>
              </details>
              <div className="technical-readability-panel space-y-10">
                {sections.map(([id, , title], i) => (
                  <section key={id} className="case-study-section scroll-mt-24" id={id} aria-labelledby={id + '-title'}>
                    <p className="case-study-kicker">0{i + 1}</p>
                    <h2 className="case-study-section-title mt-2" id={id + '-title'}><a href={'#' + id}>{title}</a></h2>
                    {content[id]}
                  </section>
                ))}
                <Link to="/projects" className="tui-link-chip">all projects</Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  )
}

const content = {
  branch: (
    <>
      <Branch />
      <p className="case-study-copy mt-4">
        Kinfolio builds a standalone HTML book from a research file. In the book I can remove a link to preview the tree. The source pages and profiles stay intact.
      </p>
      <p className="case-study-copy mt-4">
        Each relationship is a claim with a citation and my reasoning. If I withdraw a claim, the Rust validator flags any reviewed conclusion I marked as depending on it.
      </p>
    </>
  ),
  records: (
    <>
      <p className="case-study-copy mt-4">
        I tell the search agent who I’m looking for. I give a second AI agent just the scan and an entry number. That way my guess about Ruth can’t influence how it reads the handwriting.
      </p>
      <ol className="kf-run">
        <li>
          <strong>Search agent</strong>
          <p>Look for evidence that Ruth was Ada’s mother or her grandmother. Follow index entry 82 to the will, then log the volume, page and image number.</p>
        </li>
        <li>
          <strong>Independent reader</strong>
          <p>Read line 8 in the original scan. Keep the spelling and mark doubtful letters in brackets before seeing anyone else’s transcript.</p>
        </li>
        <li>
          <strong>My review</strong>
          <p>Compare the readings against the scan. When a disagreement changes the generation, keep both claims open and name the next record to check.</p>
        </li>
      </ol>
      <Record />
      <p className="case-study-copy mt-4">
        To find other mentions, Kinfolio runs Tesseract on images and indexes pages locally with SQLite FTS5. A search for names and aliases ranks pages by how many distinct phrases match. If two people share a name, both stay on the list.
      </p>
    </>
  ),
  estimates: (
    <>
      <p className="case-study-copy mt-4">
        Where the evidence runs out, I can sketch a possible line. I assign odds to each candidate and leave room for someone I haven’t found.
      </p>
      <Estimates />
      <p className="case-study-copy mt-4">
        The tree shows the odds for the whole line beside a rival explanation. Opening a name reveals the evidence for and against it and the record that could settle it. Estimates stay out of family counts and exported books.
      </p>
    </>
  ),
  review: (
    <>
      <figure className="kf-figure">
        <figcaption>36 real relationships under review · one dot per estimate</figcaption>
        {[['40–84%', 15, 7], ['85–99%', 21, 0]].map(([range, count, changed]) => (
          <div className="kf-review" key={range}>
            <p>Started at {range}</p>
            <div className="kf-dots" aria-hidden="true">
              {Array.from({ length: count }, (_, i) => <span key={i} data-changed={i < changed} />)}
            </div>
            <p><strong>{changed} of {count}</strong> moved to another range</p>
          </div>
        ))}
      </figure>
      <p className="case-study-copy mt-4">
        I asked independent readers to assess the evidence before seeing the first estimate.
        All seven changes came from the less certain group. That’s where I start now.
        An unchanged estimate can still be wrong.
      </p>
      <Link className="tui-link-chip mt-4" to="/projects/blood#kinfolio">how I packed Kinfolio’s pages</Link>
    </>
  ),
}
