import { Link } from 'react-router-dom'

export default function Byline() {
  return (
    <p className="mt-2 text-sm text-muted">
      By <Link rel="author" to="/about" className="text-accent underline underline-offset-4">Tucker Craig</Link>
    </p>
  )
}
