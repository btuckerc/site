import { Link } from 'react-router-dom'

const timings = [['Python', 1525.1], ['Rust', 316.1], ['Blood', 212.1]]

export default function RecentWork() {
  return (
    <section aria-label="Recent work" className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
      <article className="home-report tui-panel p-5 sm:p-7">
        <p className="home-kicker">Kinfolio</p>
        <h2>Applying AI to the family tree</h2>
        <div className="home-kinfolio">
          <img src="/media/kinfolio/invite.webp" alt="Sample Kinfolio invitation" width="750" height="1050" />
          <p>Searching 162,608 newspaper pages <strong>4.4 min → 2 sec</strong></p>
        </div>
        <p className="text-sm leading-6 text-muted">I send relatives a QR code to join our private family tree. They can add photos and recordings. I use AI to look up our family in old newspapers.</p>
        <Link className="tui-link-chip" to="/projects/kinfolio">how Kinfolio works</Link>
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
