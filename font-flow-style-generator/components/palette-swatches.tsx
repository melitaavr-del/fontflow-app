'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { readableOn } from '@/lib/color'
import { PALETTE_ROLES } from '@/lib/presets'

type PaletteSwatchesProps = {
  palette: string[]
  onCopy: (hex: string) => void
}

export function PaletteSwatches({ palette, onCopy }: PaletteSwatchesProps) {
  const [copied, setCopied] = useState<string | null>(null)

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {palette.map((hex, i) => (
        <li key={`${hex}-${i}`}>
          <button
            type="button"
            onClick={() => {
              onCopy(hex)
              setCopied(hex)
              setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1400)
            }}
            className="lift group w-full overflow-hidden rounded-2xl border border-sky-300/15 bg-card text-left backdrop-blur-xl focus-visible:outline-2 focus-visible:outline-ring"
            aria-label={`Copy ${PALETTE_ROLES[i]} color ${hex}`}
          >
            <span
              className="relative flex h-28 items-start justify-end p-3 transition-colors duration-500"
              style={{ backgroundColor: hex, color: readableOn(hex) }}
            >
              <span className="flex items-center gap-1 rounded-full bg-black/10 px-2 py-1 text-[11px] font-medium opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {copied === hex ? (
                  <Check className="size-3" aria-hidden="true" />
                ) : (
                  <Copy className="size-3" aria-hidden="true" />
                )}
                {copied === hex ? 'Copied' : 'Copy'}
              </span>
            </span>
            <span className="flex items-center justify-between px-3.5 py-3">
              <span className="font-mono text-sm font-medium tracking-wide text-foreground">{hex}</span>
              <span className="text-xs capitalize text-muted-foreground">{PALETTE_ROLES[i]}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
