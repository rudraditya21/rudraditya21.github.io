import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="not-found">
      <h1
        className="not-found-title"
      >
        404
      </h1>
      <p
        className="not-found-copy"
      >
        This page doesn't exist.
      </p>
      <Link
        href="/"
        className="not-found-link"
      >
        Back home
      </Link>
    </div>
  )
}
