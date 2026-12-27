import { useEffect, useId, useRef, useState } from 'react'
import '../styles/workflow-visuals.css'

/* Client-only orientation observer matching @media (max-width: 420px) so SSR
 * starts horizontal (no hydration mismatch) while narrow phones announce vertical. */
function useVerticalTabOrientation() {
  const [vertical, setVertical] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const mql = window.matchMedia('(max-width: 420px)')
    const onChange = (event) => setVertical(event.matches)
    setVertical(mql.matches)
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    }
    return undefined
  }, [])

  return vertical ? 'vertical' : 'horizontal'
}

function moveTabIndex(event, currentIndex, count, orientation, onSelect) {
  const nextKey = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight'
  const prevKey = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft'
  if (event.key === nextKey) {
    event.preventDefault()
    onSelect((currentIndex + 1) % count)
  } else if (event.key === prevKey) {
    event.preventDefault()
    onSelect((currentIndex - 1 + count) % count)
  } else if (event.key === 'Home') {
    event.preventDefault()
    onSelect(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    onSelect(count - 1)
  }
}

/* ==========================================================================
 * Data: Real Checks, Worktrees, Tooling Hub, Finishing Ledger
 * ========================================================================== */

const CHECK_CASES = [
  {
    id: 'winstream',
    label: 'winstream',
    platform: 'Windows · Rust',
    lookedFine: 'I wanted to see what streaming a game costs me in frames and memory.',
    caughtTitle: 'winstream used about a third of the memory OBS did.',
    caughtBody: 'I ran the same synthetic game three times for a minute each, recording at 1080p60 with NVENC and overlays on Windows 11. Average frame rates were within 1%.',
    kind: 'bars',
    bars: [
      {
        metric: 'Active private RAM (lower is better)',
        mine: '262 MB',
        mineNum: 262,
        otherLabel: 'OBS 32.0.2',
        other: '788–931 MB',
        otherLow: 788,
        otherHigh: 931,
      },
      {
        metric: 'VRAM footprint (lower is better)',
        mine: '150 MB',
        mineNum: 150,
        otherLabel: 'OBS 32.0.2',
        other: '233–259 MB',
        otherLow: 233,
        otherHigh: 259,
      },
      {
        metric: 'GPU-bound CPU overhead, 1 core',
        mine: '+13%',
        mineNum: 13,
        otherLabel: 'OBS + overlays',
        other: '+37%',
        otherLow: 37,
        otherHigh: 37,
      },
    ],
    note: 'At a 599 fps cap, OBS with overlays had a 0.1% low of 563 fps. I measured 392 fps in winstream and 465–469 fps in a later run.',
  },
  {
    id: 'angl',
    label: 'angl browser',
    platform: 'macOS · WebKit',
    lookedFine: 'Memory use jumped whenever angl rebuilt the ad blocking rules.',
    caughtTitle: 'The browser only needs to compile those rules when they change.',
    caughtBody: 'I moved that work into a separate process that quits when it’s done. Then I opened the same Wikipedia page in angl and Safari and compared memory use.',
    kind: 'process',
    bars: [
      {
        metric: 'Memory on Wikipedia (lower is better)',
        mine: '227 MB',
        mineNum: 227,
        otherLabel: 'Safari',
        other: '287 MB',
        otherLow: 287,
        otherHigh: 287,
      },
    ],
    note: 'Signed and notarized for Apple Silicon Macs on macOS 15 or newer.',
  },
  {
    id: 'dictation',
    label: 'Dictation',
    platform: 'Mac · speech',
    lookedFine: 'Parakeet transcribed a 12-second clip in under a tenth of a second.',
    caughtTitle: 'It got PostgreSQL wrong.',
    caughtBody: 'I tried the same clip with Whisper and gave it a few technical terms up front. It got them right on all five runs, at the cost of a longer wait.',
    kind: 'bars',
    bars: [
      {
        metric: 'Median transcription time after warmup',
        label: 'Parakeet',
        mine: '92 ms',
        mineNum: 92,
        otherLabel: 'Whisper + terms',
        other: '419 ms',
        otherLow: 419,
        otherHigh: 419,
      },
    ],
    note: 'One synthetic clip on an M2 Max. These timings exclude recording and pasting.',
    link: { href: 'https://github.com/btuckerc/dictation/blob/main/docs/benchmark-baseline.md', label: 'see the Dictation benchmark' },
  },
  {
    id: 'herdwick',
    label: 'Herdwick',
    platform: 'iOS · SSH',
    lookedFine: 'The demo on my phone uses a sample conversation.',
    caughtTitle: 'I still need to test a reply with a real agent.',
    caughtBody: 'I connect to a Mac or Linux machine over SSH, find an agent that’s waiting on me, answer it, and check the changes it makes.',
    kind: 'topology',
    verifiedItems: ['Chat transcripts', 'Permission prompts', 'Patch diffs', 'Optional push alerts'],
    note: 'Herdwick keeps SSH keys in the iOS Keychain. It has no accounts or analytics.',
  },
]

const WORKTREE_STATUS = {
  isolated: 'I can review and test each change on its own before merging.',
  shared: 'When agents share one checkout, I can’t try the shortcuts without also running the unfinished ad blocker.',
}

const TOOLING_STAGES = [
  { id: 'direct', num: '01', label: 'Plan' },
  { id: 'build', num: '02', label: 'Worktrees' },
  { id: 'review', num: '03', label: 'Review' },
  { id: 'test', num: '04', label: 'Test build' },
]

const TOP_TOOLS = [
  {
    id: 'dictation',
    role: 'Voice in',
    stageTag: '01 plan',
    stages: ['direct'],
    name: 'Dictation',
    desc: 'I dictate the first draft of a prompt and add project names to the vocabulary so I spend less time fixing them.',
    links: [
      { label: 'download for mac', href: 'https://github.com/btuckerc/dictation/releases/latest' },
      { label: 'code', href: 'https://github.com/btuckerc/dictation' },
    ],
  },
  {
    id: 'pace-bar',
    role: 'Usage',
    stageTag: '02 worktrees · 03 review',
    stages: ['build', 'review'],
    name: 'Pace Bar',
    desc: 'I can see how much of my usage limit I’ve got left without leaving the Mac menu bar.',
    links: [
      { label: 'download for mac', href: 'https://github.com/btuckerc/pace-bar/releases/latest' },
      { label: 'code', href: 'https://github.com/btuckerc/pace-bar' },
    ],
  },
]

const BOTTOM_TOOLS = [
  {
    id: 'herdwick',
    role: 'Away from desk',
    stageTag: '03 review · 04 test',
    stages: ['review', 'test'],
    name: 'Herdwick',
    desc: 'I get a notification on my phone when an agent needs input or finishes. I can read the changes and reply from there.',
    links: [
      { label: 'app store', href: 'https://apps.apple.com/app/id6815920496' },
      { label: 'code', href: 'https://github.com/btuckerc/herdwick' },
    ],
  },
  {
    id: 'boilerplate',
    role: 'Rules & agent-run',
    stageTag: '01–04',
    stages: ['direct', 'build', 'review', 'test'],
    name: 'Boilerplate',
    desc: 'I keep my agent instructions, the relay skill and agent-run in my dotfiles so they’re the same on Mac and Linux.',
    links: [
      { label: 'browse config', href: 'https://github.com/btuckerc/boilerplate' },
    ],
  },
]

const FINISHING_ROWS = [
  {
    demo: 'The debug build runs on my Mac.',
    shipped: 'I sign and notarize the Apple Silicon builds so you can open the download.',
    apps: ['angl browser', 'Pace Bar', 'Dictation', 'StreamApp'],
  },
  {
    demo: 'I know the setup steps by heart.',
    shipped: 'I wrote setup instructions and privacy policies and put both apps on the App Store.',
    apps: ['Herdwick', 'Inkjoin'],
  },
  {
    demo: 'A crash could cost me the whole recording.',
    shipped: 'StreamApp can recover a recording after a crash.',
    apps: ['StreamApp'],
  },
  {
    demo: "I know which parts are unfinished.",
    shipped: "I list what still doesn’t work in the README.",
    apps: [],
  },
]

function barPct(value, max) {
  return Math.max(4, Math.min(100, Math.round((value / max) * 100)))
}

const examples = [
  {
    project: 'angl browser',
    steps: [
      'I checked which files took up the most space in the Mac app. The filter lists alone accounted for 25.8 MB.',
      'Keep one compressed copy of the rules. Check that the ad blocker can still load them on a fresh install.',
      'I removed the extra copy and compressed the lists with LZFSE.',
    ],
    result: 'Mac app size',
    before: '44.7 MB',
    after: '24.1 MB',
  },
  {
    project: 'Dictation',
    steps: [
      'I used the old matcher’s answers on 240 generated examples as my reference.',
      'Most of the time my custom vocabulary stays the same between recordings. I can keep it in memory until I edit it.',
      'I cached the dictionary and ran all 240 examples again. Every answer matched.',
    ],
    result: 'Median match time for 507 words',
    before: '378 µs',
    after: '94.5 µs',
  },
  {
    project: 'Kinfolio',
    steps: [
      'I had 54 newspaper articles in my family tree. The search could only find 31 of them.',
      'An obituary might give a full name where a wedding announcement only gives initials. I wanted to find both.',
      'I added searches for initials and abbreviations, then ran the same test across 162,608 pages.',
    ],
    result: 'Known articles found',
    before: '31 of 54',
    after: '42 of 54',
  },
]

export function ReferenceExample() {
  const [selection, setSelected] = useState(null)
  const selected = selection ?? 0
  const current = examples[selected]
  return (
    <figure className="wf-visual wf-examples">
      <figcaption className="sr-only">How I work through a change</figcaption>
      <div role="group" aria-label="Choose a project" className="wf-example-options">
        {examples.map(({ project }, index) => (
          <button type="button" key={project} className="wf-tab-btn" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {project}
          </button>
        ))}
      </div>
      <span role="status" className="sr-only">
        {selection !== null && `${current.result} changed from ${current.before} to ${current.after}.`}
      </span>
      <div className="wf-panel-stack">
        {examples.map(({ project, steps, result, before, after }, index) => (
          <div key={project} className="wf-panel-slot" data-active={index === selected} hidden={index !== selected}>
            <h3>{project}</h3>
            <ol aria-label={project}>
              {steps.map((step, i) => (
                <li key={i}><strong>{['Find a reference', 'Design', 'Implement'][i]}</strong><span>{step}</span></li>
              ))}
            </ol>
            <p>{result} <strong>{before} → {after}</strong></p>
          </div>
        ))}
      </div>
    </figure>
  )
}

/* ==========================================================================
 * Real Checks, Worktrees, Tooling Hub, Finishing Ledger
 * ========================================================================== */

function MetricBars({ label, bars }) {
  return (
    <div className="wf-bars" role="group" aria-label={`${label} measured numbers`}>
      {bars.map((bar) => {
        const maxVal = Math.max(bar.mineNum, bar.otherHigh)
        const minePct = barPct(bar.mineNum, maxVal)
        const otherLowPct = barPct(bar.otherLow, maxVal)
        const otherHighPct = barPct(bar.otherHigh, maxVal)
        const isRange = bar.otherHigh > bar.otherLow
        return (
          <div key={bar.metric} className="wf-bar-group">
            <span className="wf-bar-metric">{bar.metric}</span>
            <div className="wf-bar-row">
              <span className="wf-bar-name wf-bar-name-win">{bar.label ?? label}</span>
              <div className="wf-bar-track" aria-hidden="true">
                <div className="wf-bar-fill wf-bar-fill-win" style={{ width: `${minePct}%` }} />
              </div>
              <span className="wf-bar-val wf-bar-val-win">{bar.mine}</span>
            </div>
            <div className="wf-bar-row">
              <span className="wf-bar-name">{bar.otherLabel}</span>
              <div className="wf-bar-track" aria-hidden="true">
                {isRange ? (
                  <>
                    <div className="wf-bar-fill wf-bar-fill-base" style={{ width: `${otherLowPct}%` }} />
                    <div
                      className="wf-bar-range-band"
                      style={{
                        left: `${otherLowPct}%`,
                        width: `${Math.max(4, otherHighPct - otherLowPct)}%`,
                      }}
                    />
                  </>
                ) : (
                  <div className="wf-bar-fill" style={{ width: `${otherHighPct}%` }} />
                )}
              </div>
              <span className="wf-bar-val">{bar.other}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function RealCheckCases() {
  const [activeIndex, setActiveIndex] = useState(0)
  const orientation = useVerticalTabOrientation()
  const uid = useId().replace(/:/g, '')
  const tabRefs = useRef([])

  const selectCase = (index, shouldFocus = false) => {
    setActiveIndex(index)
    if (shouldFocus) tabRefs.current[index]?.focus()
  }

  return (
    <figure className="wf-visual">
      <figcaption className="wf-visual-head">
        <span className="wf-visual-kicker">checks across my apps</span>
        <span className="wf-visual-hint">choose a project</span>
      </figcaption>

      <div
        className="wf-tab-row"
        role="tablist"
        aria-label="Verification examples by project"
        aria-orientation={orientation}
      >
        {CHECK_CASES.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => { tabRefs.current[index] = el }}
            type="button"
            role="tab"
            id={`${uid}-case-${item.id}`}
            aria-selected={activeIndex === index}
            aria-controls={`${uid}-case-panel-${item.id}`}
            tabIndex={activeIndex === index ? 0 : -1}
            className="wf-tab-btn"
            onClick={() => selectCase(index)}
            onKeyDown={(e) => moveTabIndex(e, index, CHECK_CASES.length, orientation, (next) => selectCase(next, true))}
          >
            <span className="wf-tab-num">{item.platform}</span>
            <span className="wf-tab-title">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Zero-shift CSS Grid 1/1 stack with tightly balanced natural panel heights */}
      <div className="wf-panel-stack wf-check-stack">
        {CHECK_CASES.map((item, index) => {
          const isActive = index === activeIndex
          return (
            <div
              key={item.id}
              inert={isActive ? undefined : ''}
              id={`${uid}-case-panel-${item.id}`}
              role={isActive ? 'tabpanel' : undefined}
              tabIndex={isActive ? 0 : undefined}
              aria-labelledby={isActive ? `${uid}-case-${item.id}` : undefined}
              aria-hidden={isActive ? undefined : 'true'}
              data-active={isActive ? 'true' : 'false'}
              className="wf-panel-slot wf-check-panel"
            >
              <div className="wf-check-baseline">
                <span className="wf-check-baseline-label">Starting point</span>
                <span className="wf-check-baseline-text">{item.lookedFine}</span>
              </div>

              <div className="wf-check-box">
                <div className="wf-check-box-head">
                  <p className="wf-check-label">What I found</p>
                  <p className="wf-check-headline">{item.caughtTitle}</p>
                  <p className="wf-check-body">{item.caughtBody}</p>
                </div>

                <div className="wf-evidence-plate">
                  {item.kind === 'bars' && (
                    <MetricBars label={item.label} bars={item.bars} />
                  )}

                  {item.kind === 'process' && (
                    <>
                      <div className="wf-proc-schematic" role="group" aria-label="angl browser process isolation">
                        <div className="wf-proc-node wf-proc-main">
                          <span className="wf-proc-tag">main process</span>
                          <span className="wf-proc-title">angl browser</span>
                          <span className="wf-proc-sub">Swift · AppKit · WebKit</span>
                        </div>
                        <div className="wf-proc-link" aria-hidden="true">
                          <span className="wf-proc-link-label">spawns</span>
                          <span className="wf-proc-line" />
                        </div>
                        <div className="wf-proc-node wf-proc-helper">
                          <span className="wf-proc-tag">short-lived helper</span>
                          <span className="wf-proc-title">ad-block compiler</span>
                          <span className="wf-proc-sub">compiles filters · exits &amp; frees RAM</span>
                        </div>
                      </div>
                      <MetricBars label={item.label} bars={item.bars} />
                    </>
                  )}

                  {item.kind === 'topology' && (
                    <div className="wf-topo-plate" role="group" aria-label="Herdwick live SSH session topology">
                      <div className="wf-topo-row">
                        <div className="wf-topo-node wf-topo-device">
                          <span className="wf-proc-tag">on device</span>
                          <span className="wf-proc-title">iPhone / iPad</span>
                          <span className="wf-proc-sub">SSH keys stay in iOS Keychain</span>
                        </div>
                        <div className="wf-topo-tunnel" aria-hidden="true">
                          <span className="wf-topo-tunnel-label">SSH / Tailscale</span>
                          <span className="wf-proc-line" />
                        </div>
                        <div className="wf-topo-node wf-topo-host">
                          <span className="wf-proc-tag">your machine</span>
                          <span className="wf-proc-title">Mac / Linux · herdr</span>
                          <span className="wf-proc-sub">Claude Code · Antigravity · Codex</span>
                        </div>
                      </div>
                      <div className="wf-topo-checks">
                        {item.verifiedItems.map((check) => (
                          <span key={check} className="wf-topo-check-item">
                            <span className="wf-artifact-check" aria-hidden="true">[x]</span>
                            <span>{check}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="wf-check-foot">
                  <p className="wf-check-note">{item.note}</p>
                  {item.link && (
                    <a className="tui-link-chip wf-check-link" href={item.link.href} target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note">
                      {item.link.label}
                    </a>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </figure>
  )
}

export function WorktreeDiagram() {
  const [mode, setMode] = useState('isolated')
  const uid = useId().replace(/:/g, '')
  const isolated = mode === 'isolated'

  return (
    <figure className="wf-visual">
      <figcaption className="wf-visual-head">
        <span className="wf-visual-kicker">Example / angl browser</span>
        <span className="wf-visual-hint">isolated vs. shared checkout</span>
      </figcaption>

      <div className="wf-tab-row wf-tab-row-two" role="group" aria-label="Workspace layout comparison">
        <button
          type="button"
          className="wf-tab-btn"
          aria-pressed={isolated}
          onClick={() => setMode('isolated')}
        >
          <span className="wf-tab-num">How I work</span>
          <span className="wf-tab-title">Separate Git worktrees</span>
        </button>
        <button
          type="button"
          className="wf-tab-btn"
          aria-pressed={!isolated}
          onClick={() => setMode('shared')}
        >
          <span className="wf-tab-num">What can go wrong</span>
          <span className="wf-tab-title">One shared checkout</span>
        </button>
      </div>

      {/* Zero-shift CSS Grid 1/1 stack for both diagram stages */}
      <div className="wf-wt-stage wf-panel-stack">
        <div
          inert={isolated ? undefined : ''}
          aria-hidden={isolated ? undefined : 'true'}
          data-active={isolated ? 'true' : 'false'}
          className="wf-panel-slot wf-wt-flow"
          role={isolated ? 'group' : undefined}
          aria-label={isolated ? 'Two Astra agents work on separate changes. I test each patch in the app before merging.' : undefined}
        >
          <div className="wf-wt-col-center">
            <div className="wf-wt-box wf-wt-box-accent">
              <p className="wf-wt-box-title">main</p>
              <p className="wf-wt-box-meta">clean base</p>
            </div>
          </div>

          <div className="wf-wt-wire" aria-hidden="true">
            <svg viewBox="0 0 36 160" preserveAspectRatio="none">
              <defs>
                <marker id={`${uid}-wt-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
                </marker>
              </defs>
              <path d="M 0 70 H 16 V 40 H 33" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd={`url(#${uid}-wt-a)`} />
              <path d="M 0 90 H 16 V 120 H 33" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd={`url(#${uid}-wt-a)`} />
            </svg>
          </div>
          <div className="wf-wt-wire-mobile" aria-hidden="true">↓</div>

          <div className="wf-wt-stack">
            <div className="wf-wt-box wf-wt-box-branch">
              <p className="wf-wt-box-title">
                <span className="wf-fam-dot" aria-hidden="true" /> wt/filter-helper
              </p>
              <p className="wf-wt-box-meta">Astra · ad blocker</p>
            </div>
            <div className="wf-wt-box wf-wt-box-branch">
              <p className="wf-wt-box-title">
                <span className="wf-fam-dot" aria-hidden="true" /> wt/tab-shortcuts
              </p>
              <p className="wf-wt-box-meta">Astra · keyboard shortcuts</p>
            </div>
          </div>

          <div className="wf-wt-wire" aria-hidden="true">
            <svg viewBox="0 0 36 160" preserveAspectRatio="none">
              <defs>
                <marker id={`${uid}-wt-b`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
                </marker>
              </defs>
              <path d="M 0 40 H 18 V 70 H 33" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd={`url(#${uid}-wt-b)`} />
              <path d="M 0 120 H 18 V 90 H 33" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd={`url(#${uid}-wt-b)`} />
            </svg>
          </div>
          <div className="wf-wt-wire-mobile" aria-hidden="true">↓</div>

          <div className="wf-wt-col-center">
            <div className="wf-wt-box wf-wt-box-accent">
              <p className="wf-wt-box-title">Review and test</p>
              <p className="wf-wt-box-meta">try one patch at a time in the app</p>
              <p className="wf-wt-box-accent-line">merge once it passes</p>
            </div>
          </div>
        </div>

        <div
          inert={!isolated ? undefined : ''}
          aria-hidden={!isolated ? undefined : 'true'}
          data-active={!isolated ? 'true' : 'false'}
          className="wf-panel-slot wf-wt-flow wf-wt-flow-shared"
          role={!isolated ? 'group' : undefined}
          aria-label={!isolated ? 'Both agents edit the same checkout. It’s harder to tell which change broke the build.' : undefined}
        >
          <div className="wf-wt-stack">
            <div className="wf-wt-box">
              <p className="wf-wt-box-title">Astra · ad blocker</p>
              <p className="wf-wt-box-meta">shared checkout</p>
            </div>
            <div className="wf-wt-box">
              <p className="wf-wt-box-title">Astra · keyboard shortcuts</p>
              <p className="wf-wt-box-meta">shared checkout</p>
            </div>
          </div>

          <div className="wf-wt-wire" aria-hidden="true">
            <svg viewBox="0 0 36 160" preserveAspectRatio="none">
              <defs>
                <marker id={`${uid}-sh-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--muted)" />
                </marker>
              </defs>
              <path d="M 0 40 H 16 V 74 H 33" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd={`url(#${uid}-sh-a)`} />
              <path d="M 0 120 H 16 V 86 H 33" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd={`url(#${uid}-sh-a)`} />
            </svg>
          </div>
          <div className="wf-wt-wire-mobile wf-wt-wire-mobile-muted" aria-hidden="true">↓</div>

          <div className="wf-wt-col-center">
            <div className="wf-wt-box wf-wt-box-warn">
              <p className="wf-wt-box-title">One shared checkout</p>
              <ul className="wf-wt-warn-list">
                <li><span className="wf-warn-mark" aria-hidden="true">!</span><span>edits can overlap</span></li>
                <li><span className="wf-warn-mark" aria-hidden="true">!</span><span>git diff shows both changes</span></li>
                <li><span className="wf-warn-mark" aria-hidden="true">!</span><span>tests run with both edits</span></li>
              </ul>
            </div>
          </div>

          <div className="wf-wt-wire" aria-hidden="true">
            <svg viewBox="0 0 32 160" preserveAspectRatio="none">
              <defs>
                <marker id={`${uid}-sh-b`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--muted)" />
                </marker>
              </defs>
              <line x1="0" y1="80" x2="29" y2="80" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd={`url(#${uid}-sh-b)`} />
            </svg>
          </div>
          <div className="wf-wt-wire-mobile wf-wt-wire-mobile-muted" aria-hidden="true">↓</div>

          <div className="wf-wt-col-center">
            <div className="wf-wt-box wf-wt-box-warn">
              <p className="wf-wt-box-title">The build fails</p>
              <p className="wf-wt-box-meta">which task broke the build?</p>
            </div>
          </div>
        </div>
      </div>

      {/* Zero-shift stacked status caption + single live status announcer */}
      <div className="wf-panel-stack wf-wt-status-stack">
        {(['isolated', 'shared']).map((key) => {
          const isCurrent = mode === key
          return (
            <p
              key={key}
              aria-hidden="true"
              data-active={isCurrent ? 'true' : 'false'}
              className={`wf-panel-slot wf-wt-status ${key === 'shared' ? 'wf-wt-status-warn' : ''}`}
            >
              {WORKTREE_STATUS[key]}
            </p>
          )
        })}
      </div>
      <p role="status" className="sr-only">{WORKTREE_STATUS[mode]}</p>

    </figure>
  )
}

function ToolCard({ tool, onHover }) {
  return (
    <div
      className="wf-tool-card"
      onMouseEnter={() => onHover(tool.stages)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(tool.stages)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onHover(null)
      }}
    >
      <div>
        <div className="wf-tool-top">
          <span className="wf-tool-role">{tool.role}</span>
          <span className="wf-tool-stage-tag">{tool.stageTag}</span>
        </div>
        <span className="wf-tool-name">{tool.name}</span>
        <p className="wf-tool-desc">{tool.desc}</p>
      </div>
      <div className="wf-tool-links">
        {tool.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="tui-link-chip"
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="new-tab-note"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}

export function ToolingSystemMap() {
  const [activeStages, setActiveStages] = useState(null)

  return (
    <figure className="wf-visual">
      <figcaption className="wf-visual-head">
        <span className="wf-visual-kicker">Tools I use</span>
        <span className="wf-visual-hint">Mac and Linux</span>
      </figcaption>

      <div className="wf-hub-row">
        {TOP_TOOLS.map((tool) => (
          <ToolCard key={tool.id} tool={tool} onHover={setActiveStages} />
        ))}
      </div>

      <div className="wf-hub-connectors" aria-hidden="true">
        <span className="wf-hub-stem" />
        <span className="wf-hub-stem" />
      </div>

      <div className="wf-hub-spine">
        <div className="wf-hub-spine-head">
          <span className="wf-hub-spine-title">agent-run</span>
        </div>
        <ol className="wf-hub-bus" aria-label="Loop stages served by tools">
          {TOOLING_STAGES.map((stage) => {
            const lit = activeStages?.includes(stage.id)
            return (
              <li key={stage.id} className={`wf-hub-bus-node ${lit ? 'is-lit' : ''}`}>
                <span className="wf-hub-bus-num">{stage.num}</span>
                <span>{stage.label}</span>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="wf-hub-connectors" aria-hidden="true">
        <span className="wf-hub-stem" />
        <span className="wf-hub-stem" />
      </div>

      <div className="wf-hub-row">
        {BOTTOM_TOOLS.map((tool) => (
          <ToolCard key={tool.id} tool={tool} onHover={setActiveStages} />
        ))}
      </div>
    </figure>
  )
}

export function FinishingGap() {
  return (
    <figure className="wf-visual">
      <figcaption className="wf-visual-head">
        <span className="wf-visual-kicker">after the first working build</span>
      </figcaption>

      <div className="wf-finish-ledger">
        <div className="wf-finish-ledger-head" aria-hidden="true">
          <span>What I ran into</span>
          <span>What I changed</span>
        </div>

        <ul className="wf-finish-rows">
          {FINISHING_ROWS.map((row) => (
            <li key={row.demo} className="wf-finish-row">
              <div className="wf-finish-cell-demo">
                <span className="wf-finish-cell-kicker">What I ran into</span>
                <p>
                  <span className="wf-finish-mark wf-finish-mark-dim" aria-hidden="true">-</span>
                  <span>{row.demo}</span>
                </p>
              </div>
              <div className="wf-finish-cell-ship">
                <span className="wf-finish-cell-kicker wf-finish-cell-kicker-accent">What I changed</span>
                <p>
                  <span className="wf-finish-mark" aria-hidden="true">+</span>
                  <span>{row.shipped}</span>
                </p>
                {row.apps.length > 0 && (
                  <div className="wf-finish-apps">
                    {row.apps.map((app) => (
                      <span key={app} className="wf-finish-app-tag">{app}</span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
