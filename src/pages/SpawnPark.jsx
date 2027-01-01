import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Byline from '../components/Byline'
import PageMeta from '../components/PageMeta'
import report from '../../data/spawn-park.json'
import '../styles/spawn-park.css'

const { areas, hours, milestones } = report
const end = 56 * 60 + 18.96
const labels = [
  'Prototype',
  'Quarry',
  'Computah',
  'Snowball',
  'Foundry',
  'Alpenpark',
  'Shared gameplay',
  'Platform & delivery',
]
const columns = {
  inputs: 'Inputs',
  mine: 'My time ≈',
  clock: 'Agent clock',
  agents: 'Agent sum',
  tasks: 'Tasks',
}
const prompts = areas.flatMap((a) => a.features.flatMap((f) => f.minutes)).sort((a, b) => a - b)
const pad = (n) => String(n).padStart(2, '0')
const clock = (t) => {
  const m = Math.floor(t + 284 + 56.406 / 60)
  return (
    ['Sun', 'Mon', 'Tue'][Math.floor(m / 1440)] + ' ' + pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60)
  )
}
const duration = (v) => {
  const m = Math.round(v)
  return m >= 60 ? Math.floor(m / 60) + 'h ' + pad(m % 60) + 'm' : v && !m ? '<1m' : m + 'm'
}
const sum = (values) => values.reduce((s, n) => s + n, 0)
const width = (ratio) => ({ width: ratio * 100 + '%' })
const Bar = ({ ratio }) => (
  <span className="sp-bar" aria-hidden="true">
    <i style={width(ratio)} />
  </span>
)

function Timeline({ gap, setGap, activity }) {
  const [hour, setHour] = useState(
    hours.findIndex((h) => h.agents === Math.max(...hours.map((x) => x.agents))),
  )
  const series = hours.map((h, i) => ({
    ...h,
    mine: sum(
      prompts.map((t) => Math.max(0, Math.min(t + activity.get(t), 60 * (i + 1)) - Math.max(t, 60 * i))),
    ),
  }))
  const summary = (i) =>
    clock(i * 60) +
    ' – ' +
    clock(Math.min(end, (i + 1) * 60)) +
    ' · ' +
    series[i].inputs +
    ' inputs · ' +
    duration(series[i].mine) +
    ' estimated activity · ' +
    duration(series[i].agents * 60) +
    ' agent time'
  return (
    <>
      <div className="sp-stats">
        {[
          ['263', 'Human inputs'],
          [duration(sum([...activity.values()])), 'Est. prompt activity'],
          ['36h 23m', 'Any agent running'],
          ['177h 50m', 'All agents summed'],
        ].map(([value, title]) => (
          <div key={title}>
            <b>{value}</b>
            {title}
          </div>
        ))}
      </div>
      <div className="sp-flex">
        <div className="sp-key">
          <span>Me · 60 min scale</span>
          <span>Agents · 11h scale</span>
        </div>
        <label>
          Activity window{' '}
          <select value={gap} onChange={(e) => setGap(Number(e.target.value))}>
            {[2, 5, 10].map((n) => (
              <option key={n} value={n}>
                {n} min
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="sp-hours"
        role="group"
        aria-label="Hourly activity"
        onKeyDown={(e) => {
          if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
          e.preventDefault()
          const next = Math.max(0, Math.min(hours.length - 1, hour + (e.key === 'ArrowLeft' ? -1 : 1)))
          e.currentTarget.children[next].focus()
        }}
      >
        {series.map((h, i) => (
          <button
            key={i}
            aria-label={summary(i)}
            aria-pressed={hour === i}
            tabIndex={i === hour ? 0 : -1}
            onClick={() => setHour(i)}
            onFocus={() => setHour(i)}
            onMouseEnter={() => setHour(i)}
          >
            <span>
              <i style={{ height: (h.mine / 60) * 100 + '%' }} />
            </span>
            <span>
              <i style={{ height: (h.agents / 11) * 100 + '%' }} />
            </span>
          </button>
        ))}
      </div>
      <Axis />
      <div className="sp-note">{summary(hour)}</div>
      <p>
        I counted up to {gap} minutes after each input, stopping at the next one. The logs can’t tell me
        how long I spent typing or playtesting.
      </p>
    </>
  )
}
const Axis = () => (
  <div className="sp-axis">
    <span>Sun 04:44</span>
    <span>Mon 00:00</span>
    <span>Tue 00:00</span>
  </div>
)

function Milestones() {
  return (
    <section>
      <div className="sp-label">01 / Brief to milestone</div>
      <h2>Quarry reached preview in 30 minutes.</h2>
      <p>Each clock starts with the brief for that feature and ends with a reported test or preview.</p>
      <div className="sp-stage">
        <span>Area / milestone</span>
        <span>0–125 min</span>
        <span>Elapsed</span>
        <span>Inputs</span>
      </div>
      {milestones
        .filter((m) => m.highlight)
        .map((m) => (
          <div key={m.label} className="sp-stage">
            <div>
              <b>{labels[m.area]}</b>
              <small>{m.label}</small>
            </div>
            <Bar ratio={(m.finish - m.start) / 125} />
            <b>{duration(m.finish - m.start)}</b>
            <b>{m.inputs}</b>
          </div>
        ))}
      <details>
        <summary>All 18 milestones</summary>
        <div className="sp-scroll">
          <table>
            <thead>
              <tr>
                {['Milestone', 'Start ET', 'Finish ET', 'Elapsed', 'Inputs', 'Agent sum', 'Source'].map(
                  (v) => (
                    <th key={v}>{v}</th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[...milestones]
                .sort((a, b) => a.finish - b.finish)
                .map((m) => (
                  <tr key={m.label}>
                    <th>
                      {labels[m.area]} · {m.label}
                    </th>
                    <td>{clock(m.start)}</td>
                    <td>{clock(m.finish)}</td>
                    <td>{duration(m.finish - m.start)}</td>
                    <td>{m.inputs}</td>
                    <td>{duration(m.agents)}</td>
                    <td>{m.source}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </details>
      <div className="sp-note">
        <b>4 inputs</b> before the first Quarry preview. <b>68 more</b> afterward. Hand poses and the
        card fan alone drew 16 inputs over the course of the build.
      </div>
    </section>
  )
}

function Matrix({ rows, sort, selected, onSelect }) {
  const keys = Object.keys(columns)
  const sorted = sort ? [...rows].sort((a, b) => b[sort] - a[sort]) : rows
  const maxima = Object.fromEntries(keys.map((k) => [k, Math.max(1, ...rows.map((r) => r[k]))]))
  return (
    <div className="sp-scroll">
      <table className="sp-matrix">
        <thead>
          <tr>
            <th>{onSelect ? 'Area' : 'Feature'}</th>
            {keys.map((k) => (
              <th key={k}>{columns[k]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.name} className={onSelect && selected === row.id ? 'sp-current' : ''}>
              <th scope="row">
                {onSelect ? (
                  <button
                    aria-pressed={row.id === selected}
                    aria-controls="sp-features"
                    onClick={() => onSelect(row.id)}
                  >
                    {row.name}
                  </button>
                ) : (
                  row.name
                )}
              </th>
              {keys.map((k) => (
                <td key={k}>
                  <div className={'sp-value sp-' + k}>
                    <Bar ratio={row[k] / maxima[k]} />
                    <span>{['inputs', 'tasks'].includes(k) ? row[k] : duration(row[k])}</span>
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
function Allocation({ activity }) {
  const [selected, select] = useState(1)
  const [sort, setSort] = useState('')
  const rows = areas.map((a, id) => {
    const features = a.features.map((f) => ({ ...f, mine: sum(f.minutes.map((t) => activity.get(t))) }))
    return { ...a, id, features, mine: sum(features.map((f) => f.mine)) }
  })
  const area = rows[selected]
  return (
    <section>
      <div className="sp-label">02 / Maps and features</div>
      <h2>
        Quarry took the most attention.
        <br />
        Infrastructure took the most agent time.
      </h2>
      <p>Agent clock counts overlapping runs once. Agent sum adds them together.</p>
      <div className="sp-flex">
        <label>
          Order by{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Area</option>
            {Object.entries(columns).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <span>Choose an area to see its features</span>
      </div>
      <Matrix rows={rows} selected={selected} sort={sort} onSelect={select} />
      <div id="sp-features">
        <div className="sp-flex">
          <h3>
            {area.name} · {area.features.length} features
          </h3>
          <select
            aria-label="Feature area"
            value={selected}
            onChange={(e) => select(Number(e.target.value))}
          >
            {labels.map((v, i) => (
              <option key={v} value={i}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <Matrix rows={area.features} sort={sort || 'inputs'} />
      </div>
      <h3>Which projects ran together?</h3>
      <div className="sp-lane">
        <span />
        <Axis />
      </div>
      {areas.map((a, i) => (
        <div className="sp-lane" key={a.name}>
          <span>{labels[i]}</span>
          <div aria-hidden="true">
            {a.runs.map(([x, y], j) => (
              <i key={j} style={{ left: (x / end) * 100 + '%', ...width((y - x) / end) }} />
            ))}
            {a.features
              .flatMap((f) => f.minutes)
              .map((t) => (
                <b key={t} style={{ left: (t / end) * 100 + '%' }} />
              ))}
          </div>
        </div>
      ))}
      <p>Bars show agent runs. Each vertical tick marks one of my inputs.</p>
      <h3>New features and refinements</h3>
      {[
        [25, 54, 45],
        [12, 69, 43],
        [3, 8, 4],
      ].map((r, i) => (
        <div className="sp-day" key={i}>
          <span>{['Sun', 'Mon', 'Tue'][i]}</span>
          <div>
            {r.map((n, j) => (
              <i key={j} style={width(n / 124)} />
            ))}
          </div>
          <span>
            {r[0]} / {r[1]}
          </span>
        </div>
      ))}
      <div className="sp-key">
        <span>40 new features</span>
        <span>131 refinements</span>
        <span>92 operations & direction</span>
      </div>
      <details>
        <summary>How I assigned the time</summary>
        <p>
          I assigned each input one primary topic. The 263 include nine answers to questions, three
          possible retries, three commands and one empty event. The prototype includes the original
          engine. Snowball covers three arenas. Shared work counts once.
        </p>
        <p>
          I used Codex turn durations, T3 runs and native Claude task spans, including tool use and
          waiting. Child tasks follow their briefs or the parent topic. For mixed conversations I
          assigned time to the latest prompt until the topic changed. Feature splits are estimates. Bars
          scale within each column.
        </p>
      </details>
    </section>
  )
}

function Comparison({ label, value, reference, limit, caption }) {
  return (
    <div className="sp-compare">
      <div className="sp-flex">
        <b>{label}</b>
        <span>{caption}</span>
      </div>
      <div>
        <Bar ratio={value / limit} />
        <i style={{ left: (reference / limit) * 100 + '%' }} />
      </div>
    </div>
  )
}
function Economics() {
  return (
    <>
      <section>
        <div className="sp-label">03 / Subscription allocation</div>
        <h2>$87.56 of December’s plans so far</h2>
        <p>
          For each $200 plan I multiplied 14.54 days of fees by the share of recorded tokens used for
          Spawn Park. The Codex reset cost $0.
        </p>
        <table>
          <thead>
            <tr>
              <th>Plan</th>
              <th>Usage share</th>
              <th>Allocated</th>
              <th>API ≈</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['ChatGPT', 64.5, '60.57', '3,753.73'],
              ['Claude', 10, '9.39', '293.22'],
              ['Google AI', 18.7, '17.59', '267.45'],
            ].map(([n, s, v, c]) => (
              <tr key={n}>
                <th>{n}</th>
                <td>
                  <div className="sp-value">
                    <Bar ratio={s / 100} />
                    <span>{s.toFixed(1)}%</span>
                  </div>
                </td>
                <td>${v}</td>
                <td>${c}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th>All three</th>
              <td />
              <td>$87.56</td>
              <td>$4,314.40</td>
            </tr>
          </tfoot>
        </table>
        <p>7.28 billion tokens, 97.7% cache reads. Excluding reads from the allocation gives $94.26.</p>
        <details>
          <summary>Usage and API assumptions</summary>
          <p>
            Local histories from Dec 1 through Dec 15 at 1:03 p.m. Eastern may miss devices or mix
            accounts. This is an allocation of fees already paid. Totals use unrounded shares. The weekly
            Codex meter reset Sunday at 6:48 p.m.
          </p>
          <p>
            I priced the recorded mix of inputs, cache reads, writes and outputs at standard{' '}
            <a href="https://developers.openai.com/api/docs/models/gpt-6.3-astra">Astra</a>,{' '}
            <a href="https://platform.claude.com/docs/en/about-claude/pricing">Opus and Fable</a> and{' '}
            <a href="https://aistudio.google.com/docs/pricing#gemini-4-neon">Neon</a> API rates.
            Different caching behavior or separate tool charges would change that estimate.
          </p>
        </details>
      </section>
      <section>
        <div className="sp-label">04 / Agent coordination</div>
        <div className="sp-pair">
          <div>
            <h2>
              895 child tasks
              <br />0 grandchildren
            </h2>
            <p>20 child tasks overlapped at peak. I counted 244 follow-up calls separately.</p>
          </div>
          <div>
            {['Child to parent', 'Parent to child', 'Peer to peer'].map((name, i) => (
              <div className="sp-day" key={name}>
                <span>{name}</span>
                <Bar ratio={[2901, 906, 766][i] / 2901} />
                <b>{['2,901', '906', '766'][i]}</b>
              </div>
            ))}
          </div>
        </div>
        <p>
          4,573 Codex message attempts. I excluded 1,041 agent-created records labeled “user” from my
          input count.
        </p>
      </section>
      <section>
        <div className="sp-label">05 / Developer workloads</div>
        <h2>More parallel work, shorter outputs</h2>
        <div className="sp-pair">
          <div>
            <h3>Codex hours in one day</h3>
            {[89.4, 50, 2.7].map((v, i) => (
              <Comparison
                key={i}
                label={['Sunday', 'Monday', 'Tuesday · partial'][i]}
                value={v}
                limit={100}
                reference={60}
                caption={v + 'h'}
              />
            ))}
            <p>
              <a href="https://openai.com/index/how-agents-are-transforming-work/">OpenAI, June 2026</a>{' '}
              · Internal users at the 99th percentile regularly exceeded 60 hours a day. The marker shows
              60 hours. These data can’t establish my percentile.
            </p>
          </div>
          <div>
            <h3>Median tokens per model call</h3>
            {[
              [113920, 119000],
              [763, 875],
              [166, 214],
            ].map(([v, r], i) => (
              <Comparison
                key={i}
                label={['Cache reads', 'New input', 'Output'][i]}
                value={v}
                limit={r * 1.12}
                reference={r}
                caption={v.toLocaleString('en-US') + ' / ' + r.toLocaleString('en-US')}
              />
            ))}
            <p>
              <a href="https://arxiv.org/html/2606.30560v1">TraceLab, 43 developers</a> · About 350,000
              Claude Code and Codex calls compared with my 54,779. Markers show study medians.
            </p>
          </div>
        </div>
        <div className="sp-note">
          Sunday averaged <b>3.7 concurrent Codex turns</b> over 24 hours. My median output per call was{' '}
          <b>22% shorter</b> than TraceLab’s.
        </div>
        <p>
          Dec 13 at 4:44 a.m. to Dec 15 at 1:03 p.m. Eastern · 41 root conversations · 2 forks · 937
          metered threads · 94 commits. One deleted fork had no recorded usage.
        </p>
      </section>
    </>
  )
}

export default function SpawnPark() {
  const [gap, setGap] = useState(5)
  const activity = new Map(prompts.map((t, i) => [t, Math.min(gap, (prompts[i + 1] ?? end) - t)]))
  return (
    <>
      <PageMeta route="/projects/spawn-park" />
      <div className="tui-page-shell min-h-svh">
        <div className="tui-rail">
          <Breadcrumb
            items={[
              { label: 'home', to: '/' },
              { label: 'projects', to: '/projects' },
              { label: 'Spawn Park' },
            ]}
          />
          <article className="spawn-park">
            <h1 className="tui-page-title">Spawn Park</h1>
            <Byline />
            <p className="sp-lead">
              I wanted to see how responsive a multiplayer game could feel in a browser. In Spawn Park,
              you can walk around a giant board game, race down a mountain or start a snowball fight.
            </p>
            <div className="sp-actions">
              <a className="tui-action tui-home-primary" href="#report">
                build report
              </a>
              <a
                className="tui-link-chip"
                href="https://spawnpark.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="new-tab-note"
              >
                play Spawn Park
              </a>
            </div>
            <section id="report">
              <div className="sp-label">Build report / Dec 13–15, 2026 · Eastern</div>
              <h2>
                56 hours on the clock.
                <br />
                <span>178 hours of agent work.</span>
              </h2>
              <Timeline gap={gap} setGap={setGap} activity={activity} />
            </section>
            <Milestones />
            <Allocation activity={activity} />
            <Economics />
          </article>
        </div>
      </div>
    </>
  )
}
