import { distance, hexToRgb, mix, rgbToHex, rgbToHsl, type RGB } from './color'
import { PRESETS, type Preset } from './presets'

export type ImageAnalysis = {
  palette: string[]
  presetId: string
}

export function matchPresetByMood(mood: string): Preset | null {
  const text = mood.toLowerCase()
  if (!text.trim()) return null
  let best: Preset | null = null
  let bestScore = 0
  for (const preset of PRESETS) {
    const score = preset.keywords.reduce((sum, k) => (text.includes(k) ? sum + 1 : sum), 0)
    if (score > bestScore) {
      best = preset
      bestScore = score
    }
  }
  return best
}

export function nextPreset(currentId: string): Preset {
  const i = PRESETS.findIndex((p) => p.id === currentId)
  return PRESETS[(i + 1) % PRESETS.length]
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not read image'))
    img.src = src
  })
}

/** Quantizes the image into color buckets and returns 4 distinct, dominant colors. */
export async function analyzeImage(src: string): Promise<ImageAnalysis> {
  const img = await loadImage(src)
  const size = 72
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.drawImage(img, 0, 0, size, size)
  const { data } = ctx.getImageData(0, 0, size, size)

  const buckets = new Map<number, { r: number; g: number; b: number; count: number }>()
  let totalL = 0
  let totalS = 0
  let sinH = 0
  let cosH = 0
  let pixels = 0

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const hsl = rgbToHsl({ r, g, b })
    totalL += hsl.l
    totalS += hsl.s
    sinH += Math.sin((hsl.h * Math.PI) / 180) * hsl.s
    cosH += Math.cos((hsl.h * Math.PI) / 180) * hsl.s
    pixels++

    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4)
    const bucket = buckets.get(key)
    if (bucket) {
      bucket.r += r
      bucket.g += g
      bucket.b += b
      bucket.count++
    } else {
      buckets.set(key, { r, g, b, count: 1 })
    }
  }

  const avgL = pixels ? totalL / pixels : 0.5
  const avgS = pixels ? totalS / pixels : 0.3
  let avgH = (Math.atan2(sinH, cosH) * 180) / Math.PI
  if (avgH < 0) avgH += 360

  const ranked = [...buckets.values()]
    .map((b) => {
      const rgb: RGB = { r: b.r / b.count, g: b.g / b.count, b: b.b / b.count }
      const sat = rgbToHsl(rgb).s
      return { rgb, weight: b.count * (1 + sat * 0.6) }
    })
    .sort((a, b) => b.weight - a.weight)

  const picked: RGB[] = []
  for (const threshold of [70, 45, 25]) {
    for (const candidate of ranked) {
      if (picked.length >= 4) break
      if (picked.every((p) => distance(p, candidate.rgb) > threshold)) picked.push(candidate.rgb)
    }
    if (picked.length >= 4) break
  }

  const white: RGB = { r: 250, g: 247, b: 240 }
  const black: RGB = { r: 18, g: 22, b: 34 }
  const base = picked[0] ?? { r: 120, g: 120, b: 120 }
  while (picked.length < 4) {
    picked.push(picked.length % 2 === 0 ? mix(base, white, 0.75) : mix(base, black, 0.6))
  }

  let presetId = 'editorial'
  if (avgS > 0.5) presetId = 'bold'
  else if (avgH >= 70 && avgH <= 170 && avgS > 0.15) presetId = 'organic'
  else if (((avgH >= 10 && avgH < 70) || avgH >= 340) && avgS > 0.32) presetId = 'retro'
  else if (avgL > 0.68 && avgS < 0.35) presetId = 'soft'
  else if (avgL < 0.35) presetId = 'editorial'
  else if (avgS < 0.22) presetId = 'tech'
  else presetId = 'organic'

  return { palette: picked.map(rgbToHex), presetId }
}
