import { useState } from 'react'
import '../styles/model-stack.css'

// Paraphrases of project requests, not transcript excerpts.
const examples = [
  {
    id: 'angl-browser',
    name: 'angl browser',
    astra: 'I want to see what’s in a tab just by hovering over it. How would that look in the sidebar?',
    neon: 'If I move my mouse down the sidebar, are we taking a screenshot of every tab I pass?',
    detail: 'With previews on, angl waits 420 ms before it asks for a screenshot. If the tab’s asleep, I just get the title and icon. There’s no reason to load the whole page for that.',
  },
  {
    id: 'dictation',
    name: 'Dictation',
    astra: 'The recording light looks like a button. Can we get rid of the shine and have it move a little more as I talk?',
    neon: 'There’s a delay between when I start talking and when the light moves. Where’s that coming from?',
    detail: 'The other thing that bothered me was having to start a recording to see what I’d just changed in Settings. I wanted a preview right there under the controls.',
  },
  {
    id: 'herdwick',
    name: 'Herdwick',
    astra: 'If an agent’s waiting on me, how many times do I have to tap to see the question and answer it?',
    neon: 'Can I just keep scrolling back through a long chat without having to wait on each page to load?',
    detail: 'I can open a short conversation and everything feels pretty snappy. What I’m interested in is how it feels when I’ve had a few agents working for hours.',
  },
]

export default function ModelStack({ detailed = false }) {
  const [selected, setSelected] = useState(0)
  const example = examples[selected]

  return (
    <div className="model-stack" role="group" aria-label="Current model stack">
      <div className="model-projects" role="group" aria-label="Choose a project">
        {examples.map(({ id, name }, index) => (
          <button key={id} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <span aria-hidden="true">[</span>
            {name}
            <span aria-hidden="true">]</span>
          </button>
        ))}
      </div>
      <div className="model-branches" style={{ '--source': `${(selected + 0.5) * 100 / examples.length}%` }} aria-hidden="true" />
      <div className="model-requests" aria-live="polite" aria-atomic="true">
        <p className="sr-only">Example requests for {example.name}</p>
        <div className="model-item model-astra">
          <h3>GPT-6.3 Astra</h3>
          <span>Codex</span>
          <p>{example.astra}</p>
        </div>
        <div className="model-item model-neon">
          <h3>Gemini 4 Neon</h3>
          <span>Antigravity</span>
          <p>{example.neon}</p>
        </div>
        {detailed && <p className="model-note">{example.detail}</p>}
      </div>
    </div>
  )
}
