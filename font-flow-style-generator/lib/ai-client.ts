import type { StyleResult } from '@/app/api/generate/route'
import type { Preset } from './presets'

const MAX_SIDE = 768

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not read image'))
    img.src = src
  })
}

/** Downscales to keep the upload small and fast, returned as a JPEG data URL. */
export async function imageToDataUrl(src: string): Promise<string> {
  const img = await loadImage(src)
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.82)
}

export async function requestStyle(input: { image?: string; mood?: string }): Promise<StyleResult> {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error('Generation failed')
  return res.json()
}

export function styleToPreset(style: StyleResult, id: string): Preset {
  const pairings = style.pairings.map((p) => ({
    heading: { family: p.headingFamily, category: p.headingCategory },
    body: { family: p.bodyFamily, category: p.bodyCategory },
    reasoning: p.reasoning,
  })) as Preset['pairings']

  return {
    id,
    name: style.styleName,
    keywords: [],
    palette: style.palette,
    headlineSample: style.headlineSample,
    bodySample: style.bodySample,
    pairings,
  }
}
