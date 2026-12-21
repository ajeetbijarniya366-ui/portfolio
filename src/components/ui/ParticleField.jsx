const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  delay: `${(i % 9) * 0.7}s`,
  duration: `${5 + (i % 7)}s`,
  opacity: 0.18 + (i % 5) * 0.08,
}))

export default function ParticleField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute animate-drift rounded-full bg-lime"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDelay: p.delay,
            animationDuration: p.duration,
            boxShadow: '0 0 12px rgba(182,255,92,0.8)',
          }}
        />
      ))}
    </div>
  )
}
