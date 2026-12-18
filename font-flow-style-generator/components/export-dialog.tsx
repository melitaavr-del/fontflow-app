'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Braces, Copy, Download, FileCode2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { buildCssVariables, buildFigmaTokens, downloadFile } from '@/lib/export'
import type { Pairing } from '@/lib/presets'

type ExportDialogProps = {
  open: boolean
  onClose: () => void
  palette: string[]
  pairings: Pairing[]
  styleName: string
  onCopy: (text: string, message: string) => void
}

type Format = 'css' | 'figma'

export function ExportDialog({ open, onClose, palette, pairings, styleName, onCopy }: ExportDialogProps) {
  const [format, setFormat] = useState<Format>('css')
  const [pairingIndex, setPairingIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const pairing = pairings[pairingIndex] ?? pairings[0]
  const code = useMemo(
    () => (format === 'css' ? buildCssVariables(palette, pairing) : buildFigmaTokens(palette, pairing)),
    [format, palette, pairing],
  )

  if (!open) return null

  const slug = styleName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        className="absolute inset-0 bg-background/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-title"
        className="toast-in relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-sky-300/20 bg-popover shadow-2xl shadow-black/50 sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-sky-300/10 p-5">
          <div>
            <h2 id="export-title" className="font-serif text-2xl text-foreground">
              Export <span className="italic text-primary">style</span>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {styleName} — ready for your codebase or design file.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            aria-label="Close export dialog"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto p-5">
          <div role="tablist" aria-label="Export format" className="grid grid-cols-2 gap-2 rounded-xl bg-background/60 p-1">
            {(
              [
                { id: 'css', label: 'CSS Variables', icon: FileCode2 },
                { id: 'figma', label: 'Figma Tokens (JSON)', icon: Braces },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={format === tab.id}
                onClick={() => setFormat(tab.id)}
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring ${
                  format === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <tab.icon className="size-4" aria-hidden="true" />
                {tab.label}
              </button>
            ))}
          </div>

          <fieldset>
            <legend className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Font pairing
            </legend>
            <div className="flex flex-wrap gap-2">
              {pairings.map((p, i) => (
                <button
                  key={p.heading.family}
                  type="button"
                  aria-pressed={pairingIndex === i}
                  onClick={() => setPairingIndex(i)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-ring ${
                    pairingIndex === i
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-sky-300/20 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {p.heading.family} + {p.body.family}
                </button>
              ))}
            </div>
          </fieldset>

          <pre
            tabIndex={0}
            className="max-h-72 overflow-auto rounded-xl border border-sky-300/10 bg-background/70 p-4 font-mono text-xs leading-relaxed text-foreground/90 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <code>{code}</code>
          </pre>
        </div>

        <div className="flex flex-col gap-2 border-t border-sky-300/10 p-5 sm:flex-row sm:justify-end">
          {format === 'figma' && (
            <Button
              type="button"
              variant="outline"
              onClick={() => downloadFile(`${slug}-tokens.json`, code, 'application/json')}
              className="rounded-xl border-sky-300/25 bg-transparent text-foreground hover:bg-accent"
            >
              <Download className="size-4" aria-hidden="true" />
              Download JSON
            </Button>
          )}
          <Button
            type="button"
            onClick={() =>
              onCopy(code, format === 'css' ? 'CSS variables copied' : 'Figma tokens copied')
            }
            className="rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Copy className="size-4" aria-hidden="true" />
            {format === 'css' ? 'Copy CSS variables' : 'Copy JSON'}
          </Button>
        </div>
      </div>
    </div>
  )
}
