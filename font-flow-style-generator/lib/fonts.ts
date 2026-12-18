import type { FontSpec } from './presets'

const loaded = new Set<string>()

function familyParam(font: FontSpec) {
  const name = font.family.replace(/ /g, '+')
  return font.weights ? `family=${name}:wght@${font.weights}` : `family=${name}`
}

export function googleFontsUrl(fonts: FontSpec[]) {
  const unique = Array.from(new Map(fonts.map((f) => [f.family, f])).values())
  return `https://fonts.googleapis.com/css2?${unique.map(familyParam).join('&')}&display=swap`
}

/** Injects a Google Fonts stylesheet once per unique set of families. */
export function loadGoogleFonts(fonts: FontSpec[]) {
  if (typeof document === 'undefined') return
  // One stylesheet per family so a single unknown family can't break the rest.
  for (const font of new Map(fonts.map((f) => [f.family, f])).values()) {
    const url = googleFontsUrl([font])
    if (loaded.has(url)) continue
    loaded.add(url)
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = url
    document.head.appendChild(link)
  }
}

export function fontStack(font: FontSpec) {
  const fallback = font.category === 'sans-serif' ? 'sans-serif' : 'serif'
  return `'${font.family}', ${fallback}`
}
