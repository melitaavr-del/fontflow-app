const PALETTE_DOTS = ['#061844', '#FFEEB8', '#94A3B8']

const cardBase =
  'lift pointer-events-auto absolute hidden w-48 rounded-2xl border border-white/10 bg-[#0e2050]/90 p-4 shadow-2xl shadow-black/30 xl:block'

export function FloatingCards() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className={`${cardBase} right-full top-6 mr-10`} style={{ '--dur': '7s', '--tilt': '-4deg' } as React.CSSProperties}>
        <div className="float-y" style={{ '--dur': '7s', '--tilt': '0deg' } as React.CSSProperties}>
          <p className="font-serif text-6xl italic leading-none text-primary">Aa</p>
          <p className="mt-3 text-xs font-medium text-muted-foreground">Editorial Serif · 98% Match</p>
        </div>
      </div>

      <div className={`${cardBase} left-full top-20 ml-10`}>
        <div className="float-y" style={{ '--dur': '8s', '--delay': '-2s', '--tilt': '0deg' } as React.CSSProperties}>
          <div className="flex items-center gap-2">
            {PALETTE_DOTS.map((hex) => (
              <span
                key={hex}
                className="size-8 rounded-full border border-white/20"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <p className="mt-4 text-xs font-medium text-muted-foreground">Extracted Palette · CSS Ready</p>
        </div>
      </div>
    </div>
  )
}
