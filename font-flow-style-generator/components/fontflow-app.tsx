'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { AmbientBackground } from '@/components/ambient-background'
import { ExportDialog } from '@/components/export-dialog'
import { FloatingCards } from '@/components/floating-cards'
import { FontCard } from '@/components/font-card'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/hero'
import { Navbar } from '@/components/navbar'
import { PaletteSwatches } from '@/components/palette-swatches'
import { Pricing } from '@/components/pricing'
import { Toaster, type Toast } from '@/components/toaster'
import { UploadZone } from '@/components/upload-zone'
import { Button } from '@/components/ui/button'
import { imageToDataUrl, requestStyle, styleToPreset } from '@/lib/ai-client'
import { copyText } from '@/lib/export'
import { loadGoogleFonts } from '@/lib/fonts'
import { analyzeImage, matchPresetByMood, nextPreset } from '@/lib/generate'
import { PRESETS, type Preset } from '@/lib/presets'

type Result = {
  preset: Preset
  palette: string[]
  label: string
}

const FREE_GENERATIONS = 3

export function FontFlowApp() {
  const [result, setResult] = useState<Result>({
    preset: PRESETS[0],
    palette: PRESETS[0].palette,
    label: PRESETS[0].name,
  })
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [mood, setMood] = useState('')
  const [loading, setLoading] = useState(false)
  const [remaining, setRemaining] = useState(FREE_GENERATIONS)
  const [exportOpen, setExportOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)

  const notify = useCallback((message: string) => {
    const id = ++toastId.current
    setToasts((t) => [...t.slice(-2), { id, message }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200)
  }, [])

  const copy = useCallback(
    async (text: string, message: string) => {
      const ok = await copyText(text)
      notify(ok ? message : 'Copy failed — select and copy manually')
    },
    [notify],
  )

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    loadGoogleFonts(result.preset.pairings.flatMap((p) => [p.heading, p.body]))
  }, [result.preset])

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl)
    }
  }, [imageUrl])

  const handleImage = (file: File | null) => {
    setImageUrl(file ? URL.createObjectURL(file) : null)
  }

  const generate = async () => {
    if (loading) return
    if (remaining <= 0) {
      notify('No free generations left — upgrade to Pro')
      return
    }
    if (!imageUrl && !mood.trim()) {
      notify('Upload an image or describe a mood first')
      return
    }
    setLoading(true)

    try {
      const image = imageUrl ? await imageToDataUrl(imageUrl) : undefined
      const style = await requestStyle({ image, mood: mood.trim() || undefined })
      const preset = styleToPreset(style, `ai-${Date.now()}`)
      loadGoogleFonts(preset.pairings.flatMap((p) => [p.heading, p.body]))
      setResult({ preset, palette: style.palette, label: style.styleName })
      setRemaining((n) => n - 1)
      setLoading(false)
      notify('New style generated with AI')
      return
    } catch {
      notify('AI is unavailable — using a curated style')
    }

    const wait = new Promise((r) => setTimeout(r, 800))
    let preset: Preset | null = matchPresetByMood(mood)
    let palette: string[] | null = null

    if (imageUrl) {
      try {
        const analysis = await analyzeImage(imageUrl)
        palette = analysis.palette
        preset = preset ?? PRESETS.find((p) => p.id === analysis.presetId) ?? null
      } catch {
        notify('Could not read that image — using a curated preset')
      }
    }

    preset = preset ?? nextPreset(result.preset.id)
    loadGoogleFonts(preset.pairings.flatMap((p) => [p.heading, p.body]))
    await wait

    setResult({
      preset,
      palette: palette ?? preset.palette,
      label: palette ? `${preset.name} · from your image` : preset.name,
    })
    setRemaining((n) => n - 1)
    setLoading(false)
    notify('New style generated')
  }

  return (
    <div id="top" className="relative min-h-screen">
      <AmbientBackground />
      <Navbar remaining={remaining} />

      <main className="pb-24">
        <Hero />
        <div className="relative mx-auto w-full max-w-2xl">
          <FloatingCards />
          <UploadZone
            imageUrl={imageUrl}
            mood={mood}
            loading={loading}
            disabled={remaining <= 0}
            onImageChange={handleImage}
            onMoodChange={setMood}
            onGenerate={generate}
          />
        </div>

        <section
          className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6"
          aria-labelledby="results-title"
          aria-busy={loading}
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Your visual identity
              </p>
              <h2 id="results-title" className="mt-1 font-serif text-3xl text-foreground sm:text-4xl">
                {result.label}
              </h2>
            </div>
            <Button
              onClick={() => setExportOpen(true)}
              size="lg"
              className="lift h-11 rounded-xl bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <Download className="size-4" aria-hidden="true" />
              Export Style
            </Button>
          </div>

          <div className={`transition-opacity duration-300 ${loading ? 'opacity-40' : 'opacity-100'}`}>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              Color palette <span className="font-normal text-muted-foreground">— click a swatch to copy</span>
            </h3>
            <PaletteSwatches
              palette={result.palette}
              onCopy={(hex) => copy(hex, `${hex} copied to clipboard`)}
            />

            <h3 className="mb-3 mt-10 text-sm font-semibold text-foreground">
              Font pairings <span className="font-normal text-muted-foreground">— live Google Fonts</span>
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {result.preset.pairings.map((pairing, i) => (
                <FontCard
                  key={`${result.preset.id}-${pairing.heading.family}`}
                  pairing={pairing}
                  palette={result.palette}
                  index={i}
                  headline={result.preset.headlineSample}
                  body={result.preset.bodySample}
                  onCopyPair={(text) => copy(text, 'Font pair copied to clipboard')}
                />
              ))}
            </div>
          </div>
        </section>

        <Pricing onStartFree={scrollToTop} />
      </main>

      <SiteFooter onCopied={notify} />

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        palette={result.palette}
        pairings={result.preset.pairings}
        styleName={result.label}
        onCopy={copy}
      />
      <Toaster toasts={toasts} />
    </div>
  )
}
