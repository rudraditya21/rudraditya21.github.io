import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 text-center">
      <h1 className="m-0 text-[clamp(5rem,25vw,10rem)] leading-none tracking-[-.08em]">
        404
      </h1>
      <p className="mt-[18px] mb-[26px] text-muted">
        This page doesn't exist.
      </p>
      <Link
        href="/"
        className="border-b border-line-bright text-foreground"
      >
        Back home
      </Link>
    </div>
  )
}
