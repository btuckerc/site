import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import Byline from '../components/Byline'
import PageMeta from '../components/PageMeta'
import { useActiveSection } from '../hooks/useActiveSection'
import '../styles/technical-readability.css'
import '../styles/project-navigation.css'
import '../styles/kinfolio.css'

const sections = [
  ['invite', 'QR invitations', 'Inviting the family'],
  ['access', 'Permissions', 'What each person can see'],
  ['drop-box', 'Drop box', 'Photos, recordings and documents'],
  ['research', 'AI research', 'Searching 162,608 newspaper pages'],
  ['studio', 'Photo Studio', 'Working with old photographs'],
]
const ids = sections.map(([id]) => id)
const levels = [
  ['Tree only', 'The server sends names and relationships. Dates, photos, documents and research notes stay off the device.'],
  ['View only', 'They can explore the whole family, read biographies, flip through albums, see places on the map and download original records.'],
  ['View and add', 'They can also add photos, recordings, dates and memories to a person’s profile. They can edit or take back their own contributions.'],
]

const permissions = ['Family tree', 'Albums and records', 'Add to a profile']

function Access() {
  const [selection, setLevel] = useState(null)
  const level = selection ?? 0
  return (
    <figure className="kf-access">
      <figcaption className="sr-only">Compare family permissions</figcaption>
      <div role="group" aria-label="Access level" className="kf-levels">
        {levels.map(([label], i) => (
          <button key={label} type="button" aria-pressed={level === i} onClick={() => setLevel(i)}>{label}</button>
        ))}
      </div>
      <span role="status" className="sr-only">
        {selection !== null && `Allowed features include ${permissions.slice(0, level + 1).join(', ')}.`}
      </span>
      <div>
        {levels.map(([label, text], i) => (
          <div className="kf-permission" key={label} hidden={level !== i}>
            <ul aria-label={label}>
              {permissions.map((feature, j) => (
                <li key={feature}><span aria-hidden="true">{i >= j ? '✓' : '−'}</span>{feature}
                  <span className="sr-only">{i >= j ? ' allowed' : ' unavailable'}</span>
                </li>
              ))}
            </ul>
            <p><strong>{label}.</strong> {text}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

function Comparison({ label, rows }) {
  const max = Math.max(...rows.map(([, value]) => value))
  return (
    <figure className="kf-comparison">
      <figcaption>{label}</figcaption>
      <dl>
        {rows.map(([name, value, display]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              <span className="kf-track" aria-hidden="true"><span style={{ width: (100 * value / max) + '%' }} /></span>
              {display}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

const content = {
  invite: (
    <div className="kf-split">
      <figure className="kf-card">
        <img src="/media/kinfolio/invite.webp" width="750" height="1050" alt="Sample 5 by 7 inch Kinfolio invitation with a dogwood illustration and a QR code" />
        <figcaption>This sample code opens this page.</figcaption>
      </figure>
      <div>
        <p>One card works for a whole household. For my cousins, I can set it to open the tree on our grandparents. The QR code holds a random link with no family names or email addresses.</p>
        <ol className="kf-steps">
          <li>Scan the card</li>
          <li>Sign in with Google</li>
          <li>I approve the request and choose what to share</li>
        </ol>
        <p>By default, nobody sees the tree until I approve them. For a reunion I can let up to 20 new guests in automatically, then the card goes back to asking for approval.</p>
      </div>
    </div>
  ),
  access: (
    <>
      <Access />
      <p>Cloudflare Access handles sign-in. The Rust server checks permissions for each family on every request. Choosing where the tree opens doesn’t restrict someone to that branch.</p>
      <p>Pausing a printed invitation stops new requests. I can revoke an existing member’s access separately. Only I can manage accounts, see the private research files or edit the original interview.</p>
    </>
  ),
  'drop-box': (
    <div className="kf-split kf-files">
      <figure>
        <img src="/media/kinfolio/box.webp" width="815" height="1056" loading="lazy" decoding="async" alt="Kinfolio’s owner-only drop box showing a reunion video and a scanned photo album in the inbox" />
        <figcaption>My drop box with sample files.</figcaption>
      </figure>
      <div>
        <h3>My private inbox</h3>
        <p>If someone hands me a stack of photos, I can scan the whole thing, drop the files into Kinfolio and add a note about where they came from. The originals stay private while I sort them out. Each file can be up to 2 GiB.</p>
        <h3>What relatives can add</h3>
        <p>Someone with permission can put a recording or a photo right on a relative’s page. Kinfolio strips location and device details from shared recordings. If the person on the page isn’t known to be an adult, I review the addition first.</p>
        <p>I can also send a question to one relative. They get a link to just that question and can answer it from their phone.</p>
      </div>
    </div>
  ),
  research: (
    <>
      <p>I download public newspapers in bulk. My agents search the text on my machine, so the newspaper site never sees the names I look up.</p>
      <div className="kf-results">
        <Comparison label="Time to search the collection" rows={[['Before', 264, '4.4 min'], ['Now', 2, '2 sec']]} />
        <Comparison label="Known articles found" rows={[['Before', 31, '31 of 54'], ['Now', 42, '42 of 54']]} />
      </div>
      <p>That saves a little over four minutes per search. I tested it on 54 articles I’d already found. Searching for initials and abbreviated names picked up 11 more of them.</p>
      <h3>How I check a match</h3>
      <p>One agent finds the record. I give another agent just the scan and the entry number so it can read the handwriting without seeing the first agent’s guess. I compare both readings with the original before I add the relationship.</p>
      <p>Kinfolio keeps the citation with the relationship. If I take it out, I can see which other conclusions depended on it.</p>
    </>
  ),
  studio: (
    <>
      <p>I can bring out faint writing, enlarge a print with Swin2SR or colorize it with DDColor. I can flip back to the original at the same zoom to check what the model filled in. I keep the original as the source.</p>
      <Comparison label="Preparing 100 image tiles for enlargement" rows={[['Before', 12.53, '12.53 ms'], ['Now', 7.94, '7.94 ms']]} />
      <p>Using Blood cut the time to prepare those tiles by 37% in a development test. The model still takes most of the time. For small tiles I kept NumPy.</p>
      <Link className="tui-link-chip mt-5" to="/projects/blood#kinfolio">Kinfolio’s Rust and Blood benchmarks</Link>
    </>
  ),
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
                <p className="case-study-eyebrow">Applying AI to the family tree</p>
                <h1 className="tui-page-title mt-3 text-3xl font-bold leading-tight sm:text-4xl">Kinfolio</h1>
                <Byline />
                <p className="case-study-copy mt-4">
                  I built Kinfolio so my family could go through old photos together, put names to faces and record what they remember. I use AI to help me find the newspaper articles, census pages and other records that go with those stories.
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
                  <section key={id} className="case-study-section kf-section scroll-mt-24" id={id} aria-labelledby={id + '-title'}>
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
