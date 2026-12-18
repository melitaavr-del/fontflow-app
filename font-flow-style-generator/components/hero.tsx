import { Sparkles } from 'lucide-react'

const delay = (s: number) => ({ '--delay': `${s}s` }) as React.CSSProperties

export function Hero() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-8 text-center sm:px-6 sm:pt-14">
      <p
        className="pop-in mb-5 inline-flex items-center gap-2 rounded-full border border-sky-300/15 bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-xl"
        style={delay(0.15)}
      >
        <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
        AI visual identity generator
      </p>

      <h1 className="font-serif text-5xl font-normal leading-[1.1] tracking-tight text-foreground sm:text-6xl md:text-7xl">
        <span className="headline-line">
          <span className="mask-up" style={delay(0.3)}>
            Fonts &amp; colors
          </span>
        </span>
        <span className="headline-line">
          <span className="mask-up" style={delay(0.5)}>
            from a <em className="blur-in font-normal italic text-primary">single image</em>.
          </span>
        </span>
      </h1>

      <p
        className="rise-in mx-auto mt-4 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
        style={delay(0.75)}
      >
        Upload an interior, logo, or mood photo. AI extracts a cohesive palette and 3 Google Font pairings in
        seconds.
      </p>
    </section>
  )
}
