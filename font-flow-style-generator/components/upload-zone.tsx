'use client'

import { useId, useRef, useState } from 'react'
import { ImagePlus, Loader2, Wand2, X } from 'lucide-react'
import { ShimmerButton } from '@/components/shimmer-button'
import { MOOD_SUGGESTIONS } from '@/lib/presets'

type UploadZoneProps = {
  imageUrl: string | null
  mood: string
  loading: boolean
  disabled: boolean
  onImageChange: (file: File | null) => void
  onMoodChange: (mood: string) => void
  onGenerate: () => void
}

export function UploadZone({
  imageUrl,
  mood,
  loading,
  disabled,
  onImageChange,
  onMoodChange,
  onGenerate,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const moodId = useId()
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const accept = (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (PNG, JPG, WEBP).')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Image is larger than 10 MB. Try a smaller file.')
      return
    }
    setError(null)
    onImageChange(file)
  }

  return (
    <section
      id="top"
      className="rise-in mx-auto mt-10 w-full max-w-2xl px-4 sm:px-6"
      style={{ '--delay': '0.24s' } as React.CSSProperties}
      aria-label="Generate a style"
    >
      <div className="lift rounded-2xl border border-sky-300/15 bg-card p-3 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-4">
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            accept(e.dataTransfer.files?.[0])
          }}
          className={`relative flex min-h-52 items-center justify-center overflow-hidden rounded-xl border border-dashed transition-colors ${
            dragging ? 'border-primary bg-primary/10' : 'border-sky-300/25 bg-background/40'
          }`}
        >
          {imageUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Your uploaded reference" className="h-60 w-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  onImageChange(null)
                  if (inputRef.current) inputRef.current.value = ''
                }}
                className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
                aria-label="Remove image"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/55 backdrop-blur-sm">
                  <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
                    Reading colors &amp; mood…
                  </span>
                </div>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex size-full min-h-52 flex-col items-center justify-center gap-3 px-6 text-center focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-sky-300/20 bg-accent text-primary">
                <ImagePlus className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-foreground">
                Drag &amp; drop an image, or <span className="text-primary underline underline-offset-4">browse</span>
              </span>
              <span className="text-xs text-muted-foreground">PNG, JPG or WEBP up to 10 MB</span>
            </button>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            tabIndex={-1}
            aria-label="Upload a reference image"
            onChange={(e) => accept(e.target.files?.[0])}
          />
        </div>
        {error && (
          <p role="alert" className="mt-2 px-1 text-sm text-destructive">
            {error}
          </p>
        )}

        <form
          className="mt-3 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            onGenerate()
          }}
        >
          <div className="flex-1">
            <label htmlFor={moodId} className="sr-only">
              Describe a mood
            </label>
            <input
              id={moodId}
              type="text"
              value={mood}
              onChange={(e) => onMoodChange(e.target.value)}
              placeholder="Or describe a mood, e.g. Quiet luxury editorial magazine"
              className="h-11 w-full rounded-xl border border-sky-300/20 bg-background/50 px-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/60 focus-visible:outline-2 focus-visible:outline-ring/40"
            />
          </div>
          <ShimmerButton type="submit" disabled={loading || disabled} radius="xl" className="h-11 px-6">
            {loading ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Wand2 className="size-4" aria-hidden="true" />
            )}
            {loading ? 'Generating…' : 'Generate Style'}
          </ShimmerButton>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
          <span className="text-xs text-muted-foreground">Try:</span>
          {MOOD_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onMoodChange(s)}
              className="rounded-full border border-sky-300/15 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
