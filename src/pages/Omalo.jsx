import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import GrainCapture from '../components/GrainCapture'
import AppScreens from '../components/AppScreens'
import Byline from '../components/Byline'
import PageMeta from '../components/PageMeta'
import StarterSelectionCapture from '../components/StarterSelectionCapture'
import { useActiveSection } from '../hooks/useActiveSection'
import '../styles/project-navigation.css'

const sectionLinks = [
  { id: 'device', label: 'The device' },
  { id: 'pokemon', label: 'Pokémon' },
  { id: 'grain', label: 'Grain' },
  { id: 'extensibility', label: 'Extend it' },
  { id: 'the-name', label: 'The name' },
]

const sectionIds = sectionLinks.map(({ id }) => id)

const OmaloTableOfContents = ({ activeSection }) => {
  const mobileNav = useRef(null)
  const links = sectionLinks.map(({ id, label }, index) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={activeSection === id ? 'location' : undefined}
      onClick={() => { if (mobileNav.current) mobileNav.current.open = false }}
    >
      <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      {label}
    </a>
  ))

  return (
    <>
      <aside className="story-nav-desktop" aria-label="On this page">
        <p className="case-study-kicker">On this page</p>
        <nav className="story-section-links" aria-label="Omalo sections">
          {links}
        </nav>
        <Link to="/projects/s3-amoled" className="story-overview">technical notes</Link>
      </aside>

      <details className="story-nav-mobile" ref={mobileNav}>
        <summary className="tui-summary">
          <span className="tui-disclosure" aria-hidden="true" />
          <span>On this page</span>
        </summary>
        <nav className="story-section-links" aria-label="Omalo sections">
          {links}
        </nav>
        <Link to="/projects/s3-amoled" className="story-overview">technical notes</Link>
      </details>
    </>
  )
}

const OmaloDeviceCard = () => (
  <div className="omalo-device-card">
    <figure className="omalo-device-figure">
      <div className="omalo-device-photo-frame">
        <img
          src="/media/s3-amoled/device-in-hand-public.jpg"
          alt="A hand holds a small rounded device running Pokémon Emerald. The screen shows a queued 'Beat the game' goal and asks the player to continue, then say go."
          width="756"
          height="1008"
          loading="eager"
          decoding="async"
        />
      </div>
      <figcaption>Early prototype with a goal queued up.</figcaption>
    </figure>
    <div
      className="omalo-identity-card"
      role="img"
      aria-label="omalo is the handheld. ichr is the software."
    >
      <div className="omalo-identity-line omalo-identity-device">
        <span className="omalo-identity-name">omalo</span>
        <span className="omalo-identity-role">the handheld</span>
      </div>
      <div className="omalo-identity-rule" aria-hidden="true" />
      <div className="omalo-identity-line omalo-identity-software">
        <span className="omalo-identity-name">ichr</span>
        <span className="omalo-identity-role">the software</span>
      </div>
      <div className="omalo-identity-footer">
        <span className="omalo-patina-dot" aria-hidden="true" />
        <span>omalo / ichr</span>
      </div>
    </div>
  </div>
)

const Omalo = () => {
  const activeSection = useActiveSection(sectionIds)

  return (
    <>
      <PageMeta route="/projects/omalo" />

      <div className="omalo-page tui-page-shell min-h-svh">
        <div className="tui-rail">
          <Breadcrumb items={[{ label: 'home', to: '/' }, { label: 'omalo' }]} />

          <div className="story-layout">
            <OmaloTableOfContents activeSection={activeSection} />
            <div className="omalo-content tui-enter">
              <section
                id="device"
                className="omalo-hero omalo-device-hero"
                aria-labelledby="omalo-title"
              >
                <div className="omalo-hero-copy">
                  <p className="omalo-kicker">omalo</p>
                  <h1 id="omalo-title" className="omalo-title">omalo</h1>
                  <p className="omalo-subtitle">a handheld running ichr</p>
                  <Byline />
                  <p className="omalo-copy">
                    I wanted to play Pokémon Emerald on this little screen and be able to ask an AI to take over for a bit. I’m writing the firmware for it.
                  </p>
                  <p className="omalo-status">
                    <span aria-hidden="true">●</span> Prototype
                  </p>
                  <div className="omalo-actions">
                    <a href="#pokemon" className="omalo-action omalo-action-primary">see Pokémon</a>
                    <Link to="/projects/s3-amoled" className="omalo-action">technical notes</Link>
                  </div>
                </div>
                <OmaloDeviceCard />
              </section>

              <section
                id="pokemon"
                className="omalo-hero omalo-game-hero"
                aria-labelledby="pokemon-title"
              >
                <div className="omalo-hero-copy">
                  <p className="omalo-kicker">Pokémon Emerald</p>
                  <h2 id="pokemon-title" className="omalo-section-title">Pokémon Emerald on omalo</h2>
                  <p className="omalo-copy">
                    I picked Mudkip and asked Luna to beat the Zigzagoon. The handheld takes care of the button presses. I can take over again whenever I want.
                  </p>
                  <p className="omalo-copy omalo-copy-muted">
                    Voice transcription and model calls go out over Wi-Fi.
                  </p>
                  <div className="omalo-actions">
                    <Link to="/projects/s3-amoled#handoff" className="omalo-action omalo-action-light">how the handoff works</Link>
                  </div>
                </div>
                <StarterSelectionCapture className="omalo-game-capture-status" />
              </section>

              <section id="grain" className="omalo-support-section" aria-labelledby="grain-title">
                <div className="omalo-support-copy">
                  <p className="omalo-kicker">motion controls</p>
                  <h2 id="grain-title" className="omalo-section-title">Grain</h2>
                  <p className="omalo-copy">
                    You tilt the handheld to move a seven-pixel dot around. Watch what happens when it hits the wall, first with bounce off and then with it on.
                  </p>
                  <div className="omalo-actions">
                    <Link to="/projects/s3-amoled#grain" className="omalo-action">read the Grain notes</Link>
                  </div>
                </div>
                <GrainCapture className="omalo-support-note" />
              </section>

              <section id="extensibility" className="omalo-extend-section" aria-labelledby="omalo-extend-title">
                <p className="omalo-kicker">ichr</p>
                <h2 id="omalo-extend-title" className="omalo-section-title">What else runs on it?</h2>
                <p className="omalo-copy">
                  I’ve also been working on chat, lists, and reminders. I’d like to open source ichr so other people can get it running on their own hardware.
                </p>
                <AppScreens />
              </section>

              <section id="the-name" className="omalo-support-section" aria-labelledby="omalo-name-title">
                <div className="omalo-support-copy">
                  <p className="omalo-kicker">the name</p>
                  <h2 id="omalo-name-title" className="omalo-section-title">How omalo got its name</h2>
                  <p className="omalo-copy">
                    I first wanted to call it talos, but that name was taken. Then came talo. I love oma projects like{' '}
                    <a href="https://omarchy.org/" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note">Omarchy</a>,
                    {' '}so oma + talo became omalo.
                  </p>
                  <h3 className="mt-7 font-mono text-lg font-semibold">ichor → ichr</h3>
                  <p className="omalo-copy">
                    <code>ichr</code> is short for <em>ichor</em>. In the myth, that’s what ran through Talos’s bronze body. I liked the idea of keeping a little bit of the original name in the software.{' '}
                    <a href="https://www.greekmythology.com/Myths/Elements/Ichor/ichor.html" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note">More on ichor</a>.
                  </p>
                </div>
                <figure className="omalo-name-diagram" aria-label="The name blends oma with talo">
                  <div className="omalo-name-origins">
                    <div>
                      <span className="omalo-name-step">first idea</span>
                      <span className="omalo-name-source">talo<s>s</s></span>
                      <span className="omalo-name-change">→ talo</span>
                    </div>
                    <div>
                      <span className="omalo-name-step">the influence</span>
                      <a href="https://omarchy.org/" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note" className="omalo-name-source">Omarchy</a>
                      <span className="omalo-name-change">→ oma</span>
                    </div>
                  </div>
                  <div className="omalo-name-blend"><span>oma</span><span aria-hidden="true">+</span><span>talo</span></div>
                  <span className="omalo-name-arrow" aria-hidden="true">↓</span>
                  <strong className="omalo-name-result"><span>oma</span>lo</strong>
                </figure>
              </section>

              <section className="omalo-technical-link" aria-labelledby="omalo-technical-title">
                <div>
                  <p className="omalo-kicker">s3-amoled</p>
                  <h2 id="omalo-technical-title" className="omalo-section-title">How it works</h2>
                  <p className="omalo-copy">
                    I wrote up how the handheld plays a battle, how I check that it caught a Pokémon, and why the dot in Grain can disappear in a corner.
                  </p>
                </div>
                <Link to="/projects/s3-amoled" className="omalo-action omalo-action-light">read the technical notes</Link>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Omalo
