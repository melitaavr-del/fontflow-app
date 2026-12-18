'use client'

import { useRef } from 'react'
import { Copy, Sparkles } from 'lucide-react'
import { previewColors } from '@/lib/color'
import { fontStack } from '@/lib/fonts'
import type { Pairing } from '@/lib/presets'

type FontCardProps = {
  pairing: Pairing
  palette: string[]
  index: number
  headline: string
  body: string
  onCopyPair: (text: string) => void
}

export function FontCard({ pairing, palette, index, headline, body, onCopyPair }: FontCardProps) {
  const ref = useRef<HTMLElement>(null)
  const colors = previewColors(palette)

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      className="lift group relative flex flex-col rounded-2xl border border-sky-300/15 bg-card p-3.5 backdrop-blur-xl"
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          padding: 1,
          background:
            'radial-gradient(320px circle at var(--x, 50%) var(--y, 0%), rgb(255 238 184 / 0.9), transparent 60%)',
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--x, 50%) var(--y, 0%), rgb(255 238 184 / 0.15), transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between pb-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Pairing {index + 1}
        </h3>
        <button
          type="button"
          onClick={() => onCopyPair(`Heading: ${pairing.heading.family}\nBody: ${pairing.body.family}`)}
          className="inline-flex size-7 items-center justify-center rounded-lg border border-sky-300/15 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
          aria-label={`Copy pair: ${pairing.heading.family} and ${pairing.body.family}`}
          title="Copy pair"
        >
          <Copy className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex flex-col gap-3 rounded-xl p-4 transition-colors duration-500"
        style={{ backgroundColor: colors.background, color: colors.text }}
      >
        <p
          className="text-2xl leading-[1.12] text-balance transition-[font-family] duration-300"
          style={{ fontFamily: fontStack(pairing.heading), fontWeight: 600 }}
        >
          {headline}
        </p>
        <p
          className="text-[13px] leading-relaxed text-pretty"
          style={{ fontFamily: fontStack(pairing.body), fontWeight: 400, opacity: 0.85 }}
        >
          {body}
        </p>
        <span className="h-1 w-10 rounded-full" style={{ backgroundColor: colors.accent }} />
      </div>

      <p className="relative mt-3 w-fit max-w-full rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
        {pairing.heading.family} + {pairing.body.family}
      </p>

      <p className="relative mt-3 flex gap-2 text-xs leading-relaxed text-muted-foreground">
        <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
        <span>{pairing.reasoning}</span>
      </p>
    </article>
  )
}
