import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import GlassworkDemo, { responsiveSrcSet } from '../components/GlassworkDemo'
import PageMeta from '../components/PageMeta'
import { useActiveSection } from '../hooks/useActiveSection'
import '../styles/technical-readability.css'
import '../styles/project-navigation.css'
import '../styles/glasswork.css'

const sections = [
  { id: 'demo', num: '01', nav: 'Compare renders' },
  { id: 'why', num: '02', nav: 'Phone vs full-frame' },
  { id: 'depth', num: '03', nav: 'Step 1: Depth' },
  { id: 'lenses', num: '04', nav: 'Step 2: Traced lenses' },
  { id: 'rendering', num: '05', nav: 'Step 3: GPU render' },
  { id: 'status', num: '06', nav: 'Status & source' },
]

const sectionIds = sections.map((section) => section.id)

const LENS_PRESCRIPTIONS = [
  {
    name: 'Zeiss Planar 50mm f/1.4',
    aperture: 'f/1.4 (also shown at f/4)',
    notes: 'Seven-element prescription traced from its published optical design.',
  },
  {
    name: 'Leica Summilux 35mm f/1.4 ASPH',
    aperture: 'f/1.4',
    notes: 'Wider 35mm focal length with gentler background separation at the same f-stop.',
  },
  {
    name: 'Nikon 85mm f/1.4D',
    aperture: 'f/1.4',
    notes: 'Longest focal length in the set, producing the deepest background blur.',
  },
  {
    name: 'Zeiss Biotar 58mm f/2',
    aperture: 'f/2',
    notes: 'Ancestor of the swirly Helios 44; ray tracer matches its 58.04 mm published focal length.',
  },
]

export default function Glasswork() {
  const activeSection = useActiveSection(sectionIds)
  const mobileNav = useRef(null)

  const sectionLinks = sections.map((section) => (
    <a
      key={section.id}
      href={`#${section.id}`}
      aria-current={activeSection === section.id ? 'location' : undefined}
      onClick={() => {
        if (mobileNav.current) mobileNav.current.open = false
      }}
    >
      <span aria-hidden="true">{section.num}</span>
      {section.nav}
    </a>
  ))

  return (
    <>
      <PageMeta route="/projects/glasswork" />

      <div className="case-study-page technical-readability-page glasswork-page tui-page-shell min-h-svh">
        <div className="tui-rail">
          <Breadcrumb
            items={[
              { label: 'home', to: '/' },
              { label: 'projects', to: '/projects' },
              { label: 'glasswork' },
            ]}
          />

          <div className="story-layout">
            <aside className="story-nav-desktop" aria-label="On this page">
              <p className="case-study-kicker">On this page</p>
              <nav className="story-section-links" aria-label="Glasswork sections">
                {sectionLinks}
              </nav>
              <Link className="story-overview" to="/projects">all projects</Link>
            </aside>

            <article className="story-article">
              <header className="case-study-header">
                <p className="case-study-eyebrow">projects / glasswork</p>
                <h1 className="tui-page-title mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Glasswork
                </h1>
                <p className="case-study-copy mt-4">
                  A private iPhone app (TestFlight on iPhone 17 Pro, iOS 26) that re-renders a photo as if it had been shot on a real full-frame lens. Inspired by{' '}
                  <a
                    href="https://x.com/1umsensor/status/2127771192794976368"
                    className="text-accent underline underline-offset-4"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby="new-tab-note"
                  >
                    a post from @1umsensor
                  </a>{' '}
                  showing the same idea.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#demo"
                    className="tui-action tui-home-primary inline-flex items-center px-4 py-2 font-mono text-sm"
                  >
                    compare the renders
                  </a>
                  <a
                    href="https://github.com/btuckerc/glasswork"
                    className="tui-link-chip"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby="new-tab-note"
                  >
                    code
                  </a>
                </div>
                <p className="case-study-status mt-4 text-xs font-mono text-muted">
                  Private TestFlight build · iPhone 17 Pro (iOS 26) · Export up to 12 MP
                </p>
              </header>

              <details className="story-nav-mobile" ref={mobileNav}>
                <summary className="tui-summary">
                  <span className="tui-disclosure" aria-hidden="true" />
                  <span>On this page</span>
                </summary>
                <nav className="story-section-links" aria-label="Glasswork sections">
                  {sectionLinks}
                </nav>
              </details>

              <div className="technical-readability-panel space-y-10">
                <section className="case-study-section scroll-mt-24" id="demo" aria-labelledby="demo-title">
                  <p className="case-study-kicker">01</p>
                  <h2 className="case-study-section-title mt-2" id="demo-title">
                    <a href="#demo">Compare the renders</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    Each image below starts from the same iPhone 16 Pro photo, focused on the lamp post at 2.2 meters. Pick a lens, stop the Planar down from f/1.4 to f/4, or switch to the Depth Pro 2 depth map, then drag the divider or slider against the original.
                  </p>
                  <GlassworkDemo />
                </section>

                <section className="case-study-section scroll-mt-24" id="why" aria-labelledby="why-title">
                  <p className="case-study-kicker">02</p>
                  <h2 className="case-study-section-title mt-2" id="why-title">
                    <a href="#why">Why phone photos look like phone photos</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    A phone camera has a tiny sensor and a short physical focal length, so almost everything from a few feet away to the background lands in focus at once. In the original Bari shot above, the cast-iron lamp post, the tree behind it, and the stone windows across the street are all sharp together.
                  </p>
                  <p className="case-study-copy mt-4">
                    A full-frame lens pulls light through a much wider physical opening and several curved pieces of glass. Focus on a subject two meters away at f/1.4 and only a thin slice stays crisp; everything in front or behind spreads into distinct shapes that change across the frame and across colors of light.
                  </p>
                </section>

                <section className="case-study-section scroll-mt-24" id="depth" aria-labelledby="depth-title">
                  <p className="case-study-kicker">03</p>
                  <h2 className="case-study-section-title mt-2" id="depth-title">
                    <a href="#depth">Step 1: Distance in meters from one photo</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    To know how out of focus each part of a flat picture should be, Glasswork first needs distances. It runs Apple&apos;s Depth Pro 2 (the B model) on the phone with Core ML to estimate the distance of every pixel in meters from the single photo.
                  </p>
                  <p className="case-study-copy mt-4">
                    The photo&apos;s EXIF focal length sets the metric scale, so the depth map is in real meters rather than arbitrary near-to-far numbers. On this photo (iPhone 16 Pro, 48 mm equivalent), that puts the lamp post at 2.2 m and separates it cleanly from the foliage, wall, and night sky behind it.
                  </p>

                  <figure className="gw-figure">
                    <div className="gw-depth-figure-grid">
                      <div className="gw-figure-media">
                        <img
                          src="/media/glasswork/depth-1200.jpg"
                          srcSet={responsiveSrcSet('/media/glasswork/depth')}
                          sizes="(max-width: 600px) 288px, 240px"
                          alt="Colorized Depth Pro 2 metric depth map of the Bari lamp post photo: bright green foreground lamp post, blue mid-ground tree and facade, dark purple sky."
                          width={1200}
                          height={1600}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <dl className="gw-depth-legend">
                        <div>
                          <dt>Bright green (foreground)</dt>
                          <dd>The street lamp at 2.2 m, where virtual focus is locked.</dd>
                        </div>
                        <div>
                          <dt>Blue (background)</dt>
                          <dd>The tree foliage and building facade behind the post, pushed further out of focus by longer focal lengths and wider apertures.</dd>
                        </div>
                        <div>
                          <dt>Dark purple (far distance)</dt>
                          <dd>The open night sky behind the roof line.</dd>
                        </div>
                      </dl>
                    </div>
                    <figcaption>
                      Depth Pro 2 (B model) metric depth output from the single Bari photo, scaled with its 48 mm equivalent EXIF focal length.
                    </figcaption>
                  </figure>
                </section>

                <section className="case-study-section scroll-mt-24" id="lenses" aria-labelledby="lenses-title">
                  <p className="case-study-kicker">04</p>
                  <h2 className="case-study-section-title mt-2" id="lenses-title">
                    <a href="#lenses">Step 2: Real lenses, traced ray by ray</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    Each lens in Glasswork comes from its patent or a published optical table, which lists the exact curvatures, spacings, and glass of every element. A ray tracer sends light through those surfaces and checks the math against each lens&apos;s published focal length (for example, tracing the Biotar to 58.04 mm against its 58.04 mm published figure).
                  </p>

                  <div className="gw-table-wrap">
                    <table className="gw-lens-table">
                      <thead>
                        <tr>
                          <th scope="col">Lens</th>
                          <th scope="col">Aperture</th>
                          <th scope="col">Notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {LENS_PRESCRIPTIONS.map((lens) => (
                          <tr key={lens.name}>
                            <td>{lens.name}</td>
                            <td>{lens.aperture}</td>
                            <td>{lens.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <figure className="gw-figure">
                    <div className="gw-figure-media">
                      <img
                        src="/media/glasswork/planar-50-layout.png"
                        alt="Optical cross-section ray trace of the Zeiss Planar 50mm f/1.4 at f/1.4: cyan on-axis rays, yellow mid-field rays, and red edge-of-field rays bend through seven curved glass elements and a central aperture stop onto the sensor plane on the right."
                        width={1000}
                        height={560}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption>
                      Ray trace of the Zeiss Planar 50mm f/1.4&apos;s seven glass elements and aperture stop, showing on-axis (cyan), mid-field (yellow), and edge-of-field (red) rays converging on the sensor.
                    </figcaption>
                  </figure>

                  <p className="case-study-copy mt-6">
                    From those ray traces, Glasswork computes each lens&apos;s point-spread function (PSF), the shape a single point of light turns into on the sensor. It does this for every aperture, amount of defocus, and position from the center of the frame to the corner, across 7 wavelengths of light. That is where lens character comes from:
                  </p>
                  <ul className="gw-character-list">
                    <li><strong>Round discs wide open</strong> near the center of the frame.</li>
                    <li><strong>Cat&apos;s-eye shapes toward the corners</strong> caused by mechanical vignetting inside the lens barrel.</li>
                    <li><strong>Hexagons when stopped down</strong>, shaped by 6 aperture blades.</li>
                    <li><strong>Soap-bubble rims</strong> on one side of focus, where brightness collects along the outer ring.</li>
                    <li><strong>Purple fringes in front of focus and green behind</strong>, from secondary spectrum across the 7 traced wavelengths.</li>
                  </ul>

                  <figure className="gw-figure">
                    <div className="gw-figure-media gw-psf-media">
                      <img
                        src="/media/glasswork/planar-50-psf-f1.4.png"
                        alt="Five-by-five point-spread function gallery for the Zeiss Planar 50mm at f/1.4. Columns move from frame center (H=0.00) to corner (H=1.00) and rows step through defocus (-2.40, -0.30, +0.00, +0.30, +2.40), showing round discs and soap-bubble rings at center, purple and green color fringes across focus, and cat's-eye clipping toward the corner."
                        width={636}
                        height={549}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption>
                      Zeiss Planar 50mm f/1.4 PSF gallery: rows step across defocus (in front of focus through +0.00 to behind focus), and columns move from frame center (H=0.00) to corner (H=1.00). Notice the soap-bubble ring and purple/green fringes around focus, and the cat&apos;s-eye clipping at H=0.85 and H=1.00.
                    </figcaption>
                  </figure>
                </section>

                <section className="case-study-section scroll-mt-24" id="rendering" aria-labelledby="rendering-title">
                  <p className="case-study-kicker">05</p>
                  <h2 className="case-study-section-title mt-2" id="rendering-title">
                    <a href="#rendering">Step 3: Layered rendering on Metal</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    With a depth map in meters and a PSF table for the chosen lens and aperture, Glasswork splits the photo into depth layers grouped by how blurred each part should be. Each layer is blurred with the lens&apos;s PSF on the GPU using Metal in linear light, so bright highlights keep their real energy instead of turning gray.
                  </p>
                  <p className="case-study-copy mt-4">
                    The blurred layers are composited back to front so closer objects blur cleanly over distant backgrounds rather than leaking the wrong way. The app supports two distance modes for placing the virtual full-frame camera:
                  </p>

                  <div className="story-visual">
                    <div className="story-pair">
                      <div>
                        <h3>Real Dist</h3>
                        <p className="case-study-copy">
                          The virtual full-frame lens stands right where the phone stood. Switching from 35mm to 85mm changes defocus at that exact shooting distance.
                        </p>
                      </div>
                      <div>
                        <h3>Equiv. Mag</h3>
                        <p className="case-study-copy">
                          The virtual camera steps back so the subject keeps its size in the frame, the way a photographer moves back when switching to a longer lens.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="case-study-copy mt-5">
                    To verify that the GPU shader matches the underlying optical math, the Metal renderer is checked against a slow, simple CPU reference renderer on a real photo, staying within a mean difference under 3/255.
                  </p>
                </section>

                <footer className="case-study-section scroll-mt-24" id="status" aria-labelledby="status-title">
                  <p className="case-study-kicker">06</p>
                  <h2 className="case-study-section-title mt-2" id="status-title">
                    <a href="#status">Status and source</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    Glasswork is currently a private TestFlight build targeting iPhone 17 Pro on iOS 26, with exports up to 12 MP. On-device rendering speed has not been measured yet. Because Apple&apos;s Depth Pro 2 weights are research-only, the app is not headed for the App Store.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href="https://github.com/btuckerc/glasswork"
                      className="tui-action tui-home-primary inline-flex items-center px-4 py-2 font-mono text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-describedby="new-tab-note"
                    >
                      code on github
                    </a>
                    <Link to="/projects" className="tui-link-chip">
                      all projects
                    </Link>
                  </div>
                </footer>
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  )
}
