import { Link } from 'react-router-dom'

const timings = [['Python', 1525.1], ['Rust', 316.1], ['Blood', 212.1]]

export default function RecentWork() {
  return (
    <section aria-label="Recent work" className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
      <article className="home-report tui-panel p-5 sm:p-7">
        <p className="home-kicker">Kinfolio</p>
        <h2>A question in the family tree</h2>
        <svg viewBox="0 0 356 108" aria-hidden="true" className="home-lineage">
          <g stroke="currentColor" strokeWidth="1.5" fill="none">
            <path d="M64 72v-18h114V36M292 72v-18H178" strokeDasharray="4 4" />
            <rect x="121" y="2" width="114" height="34" />
            <rect x="4" y="72" width="120" height="34" />
            <rect x="213" y="72" width="139" height="34" />
          </g>
          <g fill="currentColor" textAnchor="middle" fontSize="15">
            <text x="178" y="24">Ruth</text>
            <text x="64" y="94">Mother?</text>
            <text x="282" y="94">Grandmother?</text>
          </g>
        </svg>
        <p className="text-sm leading-6 text-muted">One faint word in a will could move a whole branch of Ada’s family tree. Compare the records in this fictional example.</p>
        <Link className="tui-link-chip" to="/projects/kinfolio" aria-label="Follow the records in Kinfolio">follow the records</Link>
      </article>
      <article className="home-report tui-panel p-5 sm:p-7">
        <p className="home-kicker">Rust and Blood</p>
        <h2>One file, three languages</h2>
        <dl className="home-timings">
          {timings.map(([name, ms]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <span aria-hidden="true" style={{ width: (ms / timings[0][1] * 100) + '%' }} />
                {Math.round(ms).toLocaleString('en-US')} ms
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-6 text-muted">I gave each reader the same 200,001 lines of synthetic transcripts. Rust used the least memory.</p>
        <Link className="tui-link-chip" to="/projects/blood" aria-label="Compare the runs in Rust and Blood">compare the runs</Link>
      </article>
    </section>
  )
}
