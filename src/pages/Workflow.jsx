import { Link } from 'react-router-dom'
import { useRef } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import ModelStack from '../components/ModelStack'
import Byline from '../components/Byline'
import PageMeta from '../components/PageMeta'
import {
  ReferenceExample,
  FinishingGap,
  RealCheckCases,
  ToolingSystemMap,
  WorktreeDiagram,
} from '../components/WorkflowVisuals'
import { useActiveSection } from '../hooks/useActiveSection'
import '../styles/technical-readability.css'
import '../styles/project-navigation.css'

const sections = [
  { id: 'process', num: '01', nav: 'My process', title: 'Find a reference, design, implement' },
  { id: 'models', num: '02', nav: 'Model stack', title: 'Current model stack' },
  { id: 'review', num: '03', nav: 'Review', title: 'When I keep the old code' },
  { id: 'scope', num: '04', nav: 'Worktrees', title: 'Working on two things at once' },
  { id: 'verification', num: '05', nav: 'Testing', title: 'What I check myself' },
  { id: 'tooling', num: '06', nav: 'Tooling', title: 'What I use' },
  { id: 'finishing', num: '07', nav: 'Finishing', title: 'Getting it onto someone else’s machine' },
]

const sectionIds = sections.map((section) => section.id)

export default function Workflow() {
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
      <PageMeta route="/workflow" />

      <div className="case-study-page technical-readability-page tui-page-shell min-h-svh">
        <div className="tui-rail">
          <Breadcrumb items={[{ label: 'home', to: '/' }, { label: 'workflow' }]} />

          <div className="story-layout">
            <aside className="story-nav-desktop" aria-label="On this page">
              <p className="case-study-kicker">On this page</p>
              <nav className="story-section-links" aria-label="Workflow sections">
                {sectionLinks}
              </nav>
              <Link className="story-overview" to="/projects">all projects</Link>
            </aside>

            <article className="story-article">
              <header className="case-study-header">
                <p className="case-study-eyebrow">how i build</p>
                <h1 className="tui-page-title mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  How I use coding agents
                </h1>
                <Byline />
                <p className="case-study-copy mt-4">
                  I do most of my work with GPT-6.3 Astra. I usually have the app open and dictate what I want to change while I’m using it.
                </p>
              </header>

              <details className="story-nav-mobile" ref={mobileNav}>
                <summary className="tui-summary">
                  <span className="tui-disclosure" aria-hidden="true" />
                  <span>On this page</span>
                </summary>
                <nav className="story-section-links" aria-label="Workflow sections">
                  {sectionLinks}
                </nav>
              </details>

              <div className="technical-readability-panel space-y-10">
                <section className="case-study-section scroll-mt-24" id="process" aria-labelledby="process-title">
                  <p className="case-study-kicker scroll-mt-24" id="annoyances">01</p>
                  <h2 className="case-study-section-title mt-2" id="process-title">
                    <a href="#process">Find a reference, design, implement</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    I ask the agent to try the app first. If I like the way another app does something, I’ll point it there. Sometimes the best reference is a test we already have.
                  </p>
                  <p className="case-study-copy mt-4">
                    Before we write code, I want an example of what should change and one thing we could accidentally break. I try both again in the finished app.
                  </p>
                  <ReferenceExample />
                </section>

                <section className="case-study-section scroll-mt-24" id="models" aria-labelledby="models-title">
                  <p className="case-study-kicker">02</p>
                  <h2 className="case-study-section-title mt-2" id="models-title">
                    <a href="#models">Current model stack</a>
                  </h2>
                  <ModelStack />
                  <p className="case-study-copy mt-4">
                    I’ll bring in Opus if I’m unsure about a technical decision, like where to draw the line between Swift and Rust. When I’m working on performance, I give Neon the code and the measurements.
                  </p>
                </section>

                <section className="case-study-section scroll-mt-24" id="review" aria-labelledby="review-title">
                  <p className="case-study-kicker scroll-mt-24" id="council">03</p>
                  <h2 className="case-study-section-title mt-2" id="review-title">
                    <a href="#review">When I keep the old code</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    In Dictation I tried moving the audio visualizer’s frequency analysis from Rust to Blood. I timed both on the same 1,024 samples. RustFFT took 3.89 µs and Blood took 9.87 µs. I kept RustFFT.
                  </p>
                  <Link className="tui-link-chip mt-4" to="/projects/blood">compare the benchmarks</Link>
                </section>

                <section className="case-study-section scroll-mt-24" id="scope" aria-labelledby="scope-title">
                  <p className="case-study-kicker">04</p>
                  <h2 className="case-study-section-title mt-2" id="scope-title">
                    <a href="#scope">Working on two things at once</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    If one agent’s changing keyboard shortcuts and another’s halfway through rewriting the ad blocker, I still want to try the shortcuts. I give each one its own copy of the code using Git worktrees.
                  </p>
                  <WorktreeDiagram />
                </section>

                <section className="case-study-section scroll-mt-24" id="verification" aria-labelledby="verification-title">
                  <p className="case-study-kicker">05</p>
                  <h2 className="case-study-section-title mt-2" id="verification-title">
                    <a href="#verification">What I check myself</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    I&apos;ve learned a lot from watching engineers like{' '}
                    <a
                      href="https://x.com/poteto"
                      className="text-accent underline underline-offset-4"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-describedby="new-tab-note"
                    >
                      Lauren Tan (@poteto)
                    </a>{' '}
                    show how they test their work.
                  </p>
                  <p className="case-study-copy mt-4">
                    If we’re working on a recording app, I want to watch the recording that comes out of it. Is the audio in sync? How big is the file? If we’re calling it an improvement, I want to see the before and after.
                  </p>
                  <RealCheckCases />
                </section>

                <section className="case-study-section scroll-mt-24" id="tooling" aria-labelledby="tooling-title">
                  <p className="case-study-kicker">06</p>
                  <h2 className="case-study-section-title mt-2" id="tooling-title">
                    <a href="#tooling">What I use</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    I keep the instructions my agents share in my <a href="https://github.com/btuckerc/boilerplate" className="text-accent underline underline-offset-4" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note">dotfiles</a>. My <code>agent-run</code> script checks that I got the model and reasoning effort I asked for.
                  </p>
                  <ToolingSystemMap />
                </section>

                <section className="case-study-section scroll-mt-24" id="finishing" aria-labelledby="finishing-title">
                  <p className="case-study-kicker">07</p>
                  <h2 className="case-study-section-title mt-2" id="finishing-title">
                    <a href="#finishing">Getting it onto someone else’s machine</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    I already have all the dependencies installed and I know which settings to change. What happens if you just download the app and open it?
                  </p>
                  <FinishingGap />
                </section>

                <footer className="case-study-section">
                  <p className="case-study-copy">
                    If you’re doing something similar, I’d love to hear how you’re going about it.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link className="tui-link-chip" to="/projects">browse all projects</Link>
                    <Link className="tui-link-chip" to="/contact">say hello</Link>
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
