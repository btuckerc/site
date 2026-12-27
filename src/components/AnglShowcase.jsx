import '../styles/angl-showcase.css'

const FOOTPRINT_ROWS = [
  { name: 'angl browser', mb: 227, note: '−21% vs Safari', win: true },
  { name: 'Safari', mb: 287, note: null, win: false },
  { name: 'Search.app', mb: 427, note: null, win: false },
]

const MAX_MB = 427
const APP_SIZE_MB = [['Before', 44.7], ['Now', 24.1]]

const ARCH_STATS = [
  { value: 'WebKit', label: 'engine' },
  { value: '120 Hz', label: 'ProMotion on AC' },
  { value: 'macOS 15+', label: 'signed & notarized' },
]

const CONFIG_FILES = ['theme.json', 'settings.json', 'keys.json', '<host>.css']

const BUILT_IN_ROWS = [
  { label: 'Passwords', detail: 'Bitwarden logins and passkeys, plus the Apple Passwords picker' },
  { label: 'Blocker', detail: 'AdGuard WebKit content rules + scriptlets' },
  { label: 'Per-site', detail: 'JavaScript, dark mode, volume and Lockdown Mode' },
  { label: 'Media', detail: 'Night audio, YouTube stills and custom Twitch emotes' },
]

function pct(value, max) {
  return Math.max(8, Math.min(100, Math.round((value / max) * 100)))
}

export default function AnglShowcase() {
  return (
    <figure className="angl-showcase">
      <figcaption className="sr-only">
        How much memory angl uses on Wikipedia, how it updates the ad blocker, and what comes built in.
      </figcaption>

      <div className="angl-grid">
        {/* 1. Measured memory graph + evergreen lightweight facts */}
        <div className="angl-panel">
          <div className="angl-panel-head">
            <span className="angl-kicker">one Wikipedia page</span>
            <span className="angl-meta">app + WebKit processes</span>
          </div>

          <div className="angl-bars" role="group" aria-label="Memory footprint on en.wikipedia.org/wiki/WebKit">
            {FOOTPRINT_ROWS.map((row) => (
              <div key={row.name} className="angl-bar-row">
                <div className="angl-bar-label-line">
                  <span className={row.win ? 'angl-bar-name angl-bar-name-win' : 'angl-bar-name'}>
                    {row.name}
                  </span>
                  <span className={row.win ? 'angl-bar-val angl-bar-val-win' : 'angl-bar-val'}>
                    {row.mb} MB
                    {row.note && <span className="angl-bar-delta"> ({row.note})</span>}
                  </span>
                </div>
                <div className="angl-bar-track" aria-hidden="true">
                  <div
                    className={row.win ? 'angl-bar-fill angl-bar-fill-win' : 'angl-bar-fill'}
                    style={{ width: `${pct(row.mb, MAX_MB)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="angl-arch-desc">
            In an earlier Mac test, I opened Wikipedia’s WebKit article in each browser.
            On that page angl used 60 MB less memory than Safari.
          </p>
          <dl className="angl-stats">
            {ARCH_STATS.map((stat) => (
              <div key={stat.label} className="angl-stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 2. Why RAM stays low: shared OS WebKit + ephemeral angl --lists helper */}
        <div className="angl-panel">
          <div className="angl-panel-head">
            <span className="angl-kicker">updating the ad blocker</span>
            <span className="angl-meta">WebKit on macOS</span>
          </div>

          <div className="angl-arch" role="group" aria-label="angl browser process architecture">
            <div className="angl-arch-box angl-arch-main">
              <div className="angl-arch-box-top">
                <span className="angl-arch-tag">main process</span>
                <span className="angl-arch-size">angl browser</span>
              </div>
              <p className="angl-arch-title">Swift 6 and AppKit</p>
              <div className="angl-arch-parts">
                <span>WKWebView for web pages</span>
                <span>Bitwarden SDK for passwords</span>
              </div>
            </div>

            <div className="angl-arch-stem" aria-hidden="true">
              <span className="angl-arch-arrow" />
              <span className="angl-arch-stem-label">runs angl --lists when filters change</span>
            </div>

            <div className="angl-arch-box angl-arch-helper">
              <div className="angl-arch-box-top">
                <span className="angl-arch-tag">helper process</span>
                <span className="angl-arch-size">quits when done</span>
              </div>
              <p className="angl-arch-title">AdGuard rule compiler</p>
              <p className="angl-arch-desc">
                The helper converts the filter lists into rules WebKit can use. When it quits, macOS gets that memory back.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Distinctive UI wireframe: no URL bar, Spaces + tree tabs, floating palette */}
        <div className="angl-panel">
          <div className="angl-panel-head">
            <span className="angl-kicker">tabs and shortcuts</span>
            <span className="angl-meta">no URL bar by default</span>
          </div>

          <div className="angl-wireframe" role="group" aria-label="Schematic of angl window: sidebar with Spaces and tree tabs, borderless viewport with floating command palette">
            <div className="angl-wf-sidebar">
              <div className="angl-wf-spaces">
                <span className="angl-wf-space angl-wf-space-active">1</span>
                <span className="angl-wf-space">2</span>
                <span className="angl-wf-space-note">separate Containers</span>
              </div>
              <ul className="angl-wf-tree">
                <li className="angl-wf-tab angl-wf-tab-active">WebKit</li>
                <li className="angl-wf-tab angl-wf-tab-child">Content Rules</li>
                <li className="angl-wf-tab angl-wf-tab-child">WKWebView</li>
                <li className="angl-wf-tab">Release notes</li>
              </ul>
            </div>

            <div className="angl-wf-viewport">
              <span className="angl-wf-nourl">full-height page · no URL bar</span>
              <div className="angl-wf-palette">
                <div className="angl-wf-palette-input">
                  <span className="angl-wf-prompt" aria-hidden="true">&gt;</span>
                  <span>⌘K commands / ⌘T search</span>
                </div>
                <ul className="angl-wf-cmds">
                  <li><span>&gt; dark force</span><span>site</span></li>
                  <li><span>&gt; js off</span><span>site</span></li>
                  <li><span>&gt; container work</span><span>space</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Zero extensions + plain-file settings reload on save */}
        <div className="angl-panel">
          <div className="angl-panel-head">
            <span className="angl-kicker">built in</span>
            <span className="angl-meta">settings reload on save</span>
          </div>

          <div className="angl-config-strip">
            <span className="angl-config-path">~/.config/angl/</span>
            <div className="angl-config-files">
              {CONFIG_FILES.map((file) => (
                <span key={file} className="angl-config-chip">{file}</span>
              ))}
            </div>
          </div>

          <dl className="angl-builtins">
            {BUILT_IN_ROWS.map((row) => (
              <div key={row.label} className="angl-builtin-row">
                <dt>{row.label}</dt>
                <dd>{row.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="angl-panel mt-3">
        <div className="angl-panel-head">
          <span className="angl-kicker">Mac app size</span>
          <span className="angl-meta">46% smaller</span>
        </div>
        <div className="angl-bars" role="group" aria-label="Mac app bundle size">
          {APP_SIZE_MB.map(([name, mb], i) => (
            <div key={name} className="angl-bar-row">
              <div className="angl-bar-label-line">
                <span className={i ? 'angl-bar-name angl-bar-name-win' : 'angl-bar-name'}>{name}</span>
                <span className={i ? 'angl-bar-val angl-bar-val-win' : 'angl-bar-val'}>{mb} MB</span>
              </div>
              <div className="angl-bar-track" aria-hidden="true">
                <div className={i ? 'angl-bar-fill angl-bar-fill-win' : 'angl-bar-fill'} style={{ width: `${pct(mb, APP_SIZE_MB[0][1])}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="angl-arch-desc">
          I compressed the ad blocker’s filter lists with LZFSE and removed an extra text copy.
          That accounts for nearly all of the 20.6 MB I saved.
        </p>
        <p className="angl-arch-desc">
          Both builds already use Blood to pack the AdGuard and Dark Reader scripts.
          Those two files are 83% smaller than the originals.
        </p>
      </div>
    </figure>
  )
}
