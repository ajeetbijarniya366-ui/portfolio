import GlowButton from '../components/ui/GlowButton'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.06] blur-[110px]" />
      <div className="section-shell relative text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-lime">404 / Lost in space</p>
        <h1 className="mt-5 font-display text-6xl font-extrabold tracking-tight sm:text-8xl">
          4<span className="text-gradient">0</span>4
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">This page doesn&apos;t exist — but the good stuff is just one click away.</p>
        <div className="mt-8 flex justify-center">
          <GlowButton to="home">
            Back to Home
          </GlowButton>
        </div>
      </div>
    </section>
  )
}
