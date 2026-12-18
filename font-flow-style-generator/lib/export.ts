import { fontStack, googleFontsUrl } from './fonts'
import { PALETTE_ROLES, type Pairing } from './presets'

export function buildCssVariables(palette: string[], pairing: Pairing) {
  const colors = palette.map((hex, i) => `  --ff-color-${PALETTE_ROLES[i]}: ${hex};`).join('\n')
  return `@import url('${googleFontsUrl([pairing.heading, pairing.body])}');

:root {
${colors}
  --ff-font-heading: ${fontStack(pairing.heading)};
  --ff-font-body: ${fontStack(pairing.body)};
}

h1, h2, h3 {
  font-family: var(--ff-font-heading);
  color: var(--ff-color-primary);
}

body {
  font-family: var(--ff-font-body);
  background: var(--ff-color-neutral);
  color: var(--ff-color-primary);
}
`
}

export function buildFigmaTokens(palette: string[], pairing: Pairing) {
  const color: Record<string, { value: string; type: 'color' }> = {}
  palette.forEach((hex, i) => {
    color[PALETTE_ROLES[i]] = { value: hex, type: 'color' }
  })
  const firstWeight = (w?: string) => (w ? w.split(';')[0] : '400')
  const tokens = {
    color,
    fontFamilies: {
      heading: { value: pairing.heading.family, type: 'fontFamilies' },
      body: { value: pairing.body.family, type: 'fontFamilies' },
    },
    typography: {
      heading: {
        value: {
          fontFamily: '{fontFamilies.heading}',
          fontWeight: firstWeight(pairing.heading.weights),
          fontSize: '48',
          lineHeight: '1.1',
        },
        type: 'typography',
      },
      body: {
        value: {
          fontFamily: '{fontFamilies.body}',
          fontWeight: firstWeight(pairing.body.weights),
          fontSize: '16',
          lineHeight: '1.6',
        },
        type: 'typography',
      },
    },
  }
  return JSON.stringify(tokens, null, 2)
}

export function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}
