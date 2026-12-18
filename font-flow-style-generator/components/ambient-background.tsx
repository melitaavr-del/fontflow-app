const PATH_COUNT = 18

function buildPaths(position: 1 | -1) {
  return Array.from({ length: PATH_COUNT }, (_, i) => ({
    id: `${position}-${i}`,
    d: `M${-380 + i * 5 * position} ${-189 + i * 6}C${-380 + i * 5 * position} ${-189 + i * 6} ${-312 + i * 5 * position} ${216 - i * 6} ${152 + i * 5 * position} ${343 - i * 6}C${616 + i * 5 * position} ${470 - i * 6} ${684 + i * 5 * position} ${875 - i * 6} ${684 + i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
    duration: 22 + (i % 7) * 4,
    delay: -(i * 1.7),
  }))
}

function FloatingPaths({ position }: { position: 1 | -1 }) {
  return (
    <svg
      className="absolute inset-0 size-full text-sky-300"
      viewBox="0 0 696 316"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {buildPaths(position).map((p) => (
        <path
          key={p.id}
          d={p.d}
          stroke="currentColor"
          strokeWidth={p.width}
          strokeOpacity={0.12 + p.width * 0.1}
          className="bg-path"
          style={
            {
              '--dur': `${p.duration}s`,
              '--delay': `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </svg>
  )
}

const BEAMS = [
  { left: '12%', width: '14vw', rotate: '18deg', dur: 11, delay: 0, opacity: 0.5 },
  { left: '34%', width: '9vw', rotate: '10deg', dur: 14, delay: -4, opacity: 0.38 },
  { left: '52%', width: '16vw', rotate: '-6deg', dur: 12, delay: -7, opacity: 0.5 },
  { left: '72%', width: '10vw', rotate: '-14deg', dur: 15, delay: -2, opacity: 0.4 },
  { left: '88%', width: '13vw', rotate: '-20deg', dur: 13, delay: -9, opacity: 0.45 },
]

function LightBeams() {
  return (
    <div className="absolute inset-x-0 top-0 h-[85vh] overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_35%,transparent_100%)]">
      {BEAMS.map((b) => (
        <div
          key={b.left}
          className="light-beam absolute -top-[20%] h-[140%] blur-xl"
          style={
            {
              left: b.left,
              width: b.width,
              '--rotate': b.rotate,
              '--dur': `${b.dur}s`,
              '--delay': `${b.delay}s`,
              '--beam-opacity': b.opacity,
              background:
                'linear-gradient(to bottom, rgb(255 238 184 / 0.85) 0%, rgb(125 175 255 / 0.4) 45%, transparent 90%)',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      <div
        className="bg-wave absolute -top-1/3 left-1/2 h-[70vh] w-[120vw] -translate-x-1/2 opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgb(56 107 214 / 0.45) 0%, rgb(15 37 87 / 0.2) 45%, transparent 70%)',
        }}
      />
      <div
        className="bg-wave absolute -bottom-1/3 right-0 h-[60vh] w-[90vw] opacity-40 blur-3xl"
        style={
          {
            '--dur': '26s',
            background:
              'radial-gradient(ellipse at center, rgb(255 238 184 / 0.16) 0%, rgb(6 24 68 / 0) 65%)',
          } as React.CSSProperties
        }
      />
      <LightBeams />
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
    </div>
  )
}
