import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import ContactForm from '../components/ContactForm'
import PageMeta from '../components/PageMeta'

const Contact = () => {
  return (
    <>
      <PageMeta route="/contact" />
      <div className="tui-page-shell min-h-svh">
        <div className="tui-rail tui-enter">
          <Breadcrumb items={[{ label: 'home', to: '/' }, { label: 'contact' }]} />

          <header className="mb-6">
            <h1 className="tui-page-title text-3xl font-bold leading-tight text-fg sm:text-4xl">
              Contact Tucker Craig
            </h1>
            <p className="mt-3 max-w-3xl leading-7 text-muted">
              Have a question about one of my <Link to="/projects" className="text-accent underline underline-offset-4">projects</Link>?
              Email me or use the form below. If something broke, tell me which app and device you’re using,
              what you tried and what happened. Leave out passwords, private keys and personal files.
            </p>
          </header>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            <div className="lg:col-span-1">
              <div className="tui-panel tui-contact-panel h-full p-5 sm:p-7 font-mono">
                <div className="space-y-6">
                  <div>
                    <h2 className="case-study-kicker font-semibold mb-3">email</h2>
                    <a
                      href="mailto:btuckerc.dev@gmail.com"
                      className="tui-link-chip tui-link-chip-block"
                    >
                      btuckerc.dev@gmail.com
                    </a>
                  </div>

                  <div className="border-t border-line pt-5">
                    <h2 className="case-study-kicker font-semibold mb-3">app support</h2>
                    <div className="space-y-2.5">
                      <Link className="tui-link-chip tui-link-chip-block" to="/herdwick/support">Herdwick setup and help</Link>
                      <p className="text-sm leading-6 text-muted">
                        Connect your iPhone or iPad to a Mac or Linux machine over SSH.
                        See what stays on your device in the <Link to="/privacy/herdwick" className="text-accent underline underline-offset-4">Herdwick privacy policy</Link>.
                      </p>
                      <Link className="tui-link-chip tui-link-chip-block" to="/inkjoin/support">Inkjoin rules and help</Link>
                      <p className="text-sm leading-6 text-muted">
                        Learn how to read a clue, download a daily puzzle for offline play or restore a purchase on another device.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-line pt-5">
                    <h2 className="case-study-kicker font-semibold mb-3">links</h2>
                    <div className="space-y-2.5">
                      <a
                        href="https://tuckercraig.com/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-describedby="new-tab-note"
                        className="tui-link-chip tui-link-chip-block"
                      >
                        tuckercraig.com
                      </a>
                      <a
                        href="https://tuxmakes.dev/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-describedby="new-tab-note"
                        className="tui-link-chip tui-link-chip-block"
                      >
                        tuxmakes.dev
                      </a>
                      <a
                        href="https://www.linkedin.com/in/tucker-craig/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-describedby="new-tab-note"
                        className="tui-link-chip tui-link-chip-block"
                      >
                        linkedin
                      </a>
                      <a
                        href="https://github.com/btuckerc"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-describedby="new-tab-note"
                        className="tui-link-chip tui-link-chip-block"
                      >
                        github
                      </a>
                      <a
                        href="https://x.com/tuxmakes"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-describedby="new-tab-note"
                        className="tui-link-chip tui-link-chip-block"
                      >
                        x (@TuxMakes)
                      </a>
                      <a
                        href="https://www.instagram.com/tuxmakes/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-describedby="new-tab-note"
                        className="tui-link-chip tui-link-chip-block"
                      >
                        instagram
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact
