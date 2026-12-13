import { Link } from 'react-router-dom'
import { useRef } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import ModelStack from '../components/ModelStack'
import PageMeta from '../components/PageMeta'
import {
  CouncilExample,
  FinishingGap,
  RealCheckCases,
  ToolingSystemMap,
  WorktreeDiagram,
} from '../components/WorkflowVisuals'
import { useActiveSection } from '../hooks/useActiveSection'
import '../styles/technical-readability.css'
import '../styles/project-navigation.css'

const sections = [
  { id: 'annoyances', num: '01', nav: 'Why I build', title: 'Why I made my own tools' },
  { id: 'models', num: '02', nav: 'Model stack', title: 'Current model stack' },
  { id: 'council', num: '03', nav: 'Council', title: 'How I get a second opinion' },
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
                  How I build with AI
                </h1>
                <p className="case-study-copy mt-4">
                  I usually start by talking through what’s bothering me while I’m using the app. A lot of the time it’s something as specific as the recording light being a little behind my voice.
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
                <section className="case-study-section scroll-mt-24" id="annoyances" aria-labelledby="annoyances-title">
                  <p className="case-study-kicker">01</p>
                  <h2 className="case-study-section-title mt-2" id="annoyances-title">
                    <a href="#annoyances">Why I made my own tools</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    I didn’t want to keep paying for voice-to-text, so I made <a href="https://github.com/btuckerc/dictation" className="text-accent underline underline-offset-4" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note">Dictation</a>. I use it to talk to my agents in T3 Code and Codex. If I’m away from my desk and one of them needs something, I can answer from my phone with <a href="https://github.com/btuckerc/herdwick" className="text-accent underline underline-offset-4" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-note">Herdwick</a>.
                  </p>
                </section>

                <section className="case-study-section scroll-mt-24" id="models" aria-labelledby="models-title">
                  <p className="case-study-kicker">02</p>
                  <h2 className="case-study-section-title mt-2" id="models-title">
                    <a href="#models">Current model stack</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    I’m pretty much all in on Astra 6.3. I’ll have one agent research something, another try it out, and sometimes a third look at it with fresh eyes. I use Neon for optimization and fine-tuning.
                  </p>
                  <p className="case-study-copy mt-4">
                    Here’s roughly what I’ve asked them to look at on a few of my projects.
                  </p>
                  <ModelStack detailed />
                </section>

                <section className="case-study-section scroll-mt-24" id="council" aria-labelledby="council-title">
                  <p className="case-study-kicker">03</p>
                  <h2 className="case-study-section-title mt-2" id="council-title">
                    <a href="#council">How I get a second opinion</a>
                  </h2>
                  <p className="case-study-copy mt-4">
                    I’ll give a few agents the same code and ask each one to look at something different. That’s what I mean by a council. I borrowed the idea from Theo Browne.
                  </p>
                  <p className="case-study-copy mt-4">
                    They can read the code but can’t edit it or see each other’s answers. I usually start with Astra and Neon. I’ll add another Astra for riskier changes. A full council is two of each.
                  </p>
                  <CouncilExample />
                  <p className="case-study-copy mt-4">
                    If an agent says something’s broken, I want to be able to reproduce it. Before a release I also have Astra check the exact commit I’m about to ship.
                  </p>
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
