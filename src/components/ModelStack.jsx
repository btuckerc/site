import '../styles/model-stack.css'

export default function ModelStack() {
  return (
    <dl className="model-stack" aria-label="Current model stack">
      <div><dt>GPT-6.3 Astra</dt><dd>My default for research, design and code</dd></div>
      <div><dt>Claude Opus</dt><dd>A second opinion on technical decisions</dd></div>
      <div><dt>Gemini 4 Neon</dt><dd>Optimization and performance review</dd></div>
    </dl>
  )
}
