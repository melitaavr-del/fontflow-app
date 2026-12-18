export type FontSpec = {
  family: string
  /** Google Fonts weight axis, e.g. "400;600". Omit for single-weight families. */
  weights?: string
  category: 'serif' | 'sans-serif' | 'display'
}

export type Pairing = {
  heading: FontSpec
  body: FontSpec
  reasoning: string
}

export type Preset = {
  id: string
  name: string
  keywords: string[]
  palette: string[]
  headlineSample: string
  bodySample: string
  pairings: [Pairing, Pairing, Pairing]
}

export const PALETTE_ROLES = ['primary', 'secondary', 'accent', 'neutral'] as const

export const PRESETS: Preset[] = [
  {
    id: 'editorial',
    name: 'Quiet Luxury Editorial',
    keywords: ['luxury', 'editorial', 'magazine', 'elegant', 'refined', 'quiet', 'classic', 'fashion', 'premium', 'serif'],
    palette: ['#2B2A33', '#8A6F4E', '#C9B79C', '#F1EBDD'],
    headlineSample: 'Where quiet design begins',
    bodySample:
      'A calm, considered rhythm of space and type lets every detail breathe, so the story feels expensive without ever raising its voice.',
    pairings: [
      {
        heading: { family: 'Cormorant Garamond', weights: '500;600', category: 'serif' },
        body: { family: 'Jost', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'High-contrast Garamond letterforms echo fashion mastheads, while geometric Jost keeps the copy crisp and modern.',
      },
      {
        heading: { family: 'Playfair Display', weights: '500;700', category: 'serif' },
        body: { family: 'Inter', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Playfair brings dramatic editorial presence; neutral Inter stays out of the way and holds long paragraphs together.',
      },
      {
        heading: { family: 'DM Serif Display', category: 'serif' },
        body: { family: 'DM Sans', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'A shared design lineage makes this the safest pairing: soft, warm display serif with an approachable geometric sans.',
      },
    ],
  },
  {
    id: 'tech',
    name: 'Calm Modern Tech',
    keywords: ['tech', 'modern', 'minimal', 'startup', 'saas', 'clean', 'futuristic', 'digital', 'app', 'software', 'ai'],
    palette: ['#101820', '#4F6D7A', '#C0D6DF', '#EEF3F5'],
    headlineSample: 'Build with clarity, ship with calm',
    bodySample:
      'Precise spacing, quiet contrast and a confident grotesque make complex products feel effortless to understand and trust.',
    pairings: [
      {
        heading: { family: 'Space Grotesk', weights: '500;700', category: 'sans-serif' },
        body: { family: 'Inter', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Space Grotesk adds quirky technical character to headings; Inter delivers maximum legibility in interface text.',
      },
      {
        heading: { family: 'Sora', weights: '500;700', category: 'sans-serif' },
        body: { family: 'Manrope', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Wide, open Sora feels forward-looking, and Manrope mirrors its geometry at small sizes for a seamless system.',
      },
      {
        heading: { family: 'Outfit', weights: '500;700', category: 'sans-serif' },
        body: { family: 'Work Sans', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Friendly round forms in Outfit soften the tech feel; Work Sans is sturdy and neutral for dense UI copy.',
      },
    ],
  },
  {
    id: 'organic',
    name: 'Warm Botanical',
    keywords: ['organic', 'nature', 'botanical', 'earthy', 'green', 'plant', 'natural', 'wellness', 'eco', 'forest', 'cozy', 'warm', 'cafe', 'coffee'],
    palette: ['#3D4A3A', '#A3B18A', '#B5835A', '#E9E4D6'],
    headlineSample: 'Grown slowly, made with care',
    bodySample:
      'Soft greens, clay tones and gentle curves bring a hand-made warmth to your brand, like morning light on a linen tablecloth.',
    pairings: [
      {
        heading: { family: 'Fraunces', weights: '500;700', category: 'serif' },
        body: { family: 'Nunito Sans', weights: '400;600', category: 'sans-serif' },
        reasoning:
          'Fraunces has wonky, soft-serif charm that feels hand-crafted; Nunito Sans keeps the reading experience friendly.',
      },
      {
        heading: { family: 'Lora', weights: '500;700', category: 'serif' },
        body: { family: 'Karla', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Calligraphic Lora gives an organic, bookish tone, balanced by the slightly quirky grotesque warmth of Karla.',
      },
      {
        heading: { family: 'Libre Baskerville', weights: '400;700', category: 'serif' },
        body: { family: 'Source Sans 3', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'A trustworthy, traditional serif for heritage and craft stories with a highly readable humanist sans beneath.',
      },
    ],
  },
  {
    id: 'bold',
    name: 'Bold & Playful',
    keywords: ['bold', 'playful', 'fun', 'vibrant', 'colorful', 'energetic', 'kids', 'pop', 'bright', 'youth', 'creative', 'neon'],
    palette: ['#1B1B3A', '#FF5D73', '#FFC857', '#2EC4B6'],
    headlineSample: 'Make some joyful noise',
    bodySample:
      'Punchy color blocks, oversized type and a friendly voice turn every screen into a small celebration your audience wants to share.',
    pairings: [
      {
        heading: { family: 'Syne', weights: '600;800', category: 'sans-serif' },
        body: { family: 'DM Sans', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Syne stretches into expressive, art-gallery shapes at heavy weights; DM Sans calms things down for body copy.',
      },
      {
        heading: { family: 'Bricolage Grotesque', weights: '500;800', category: 'sans-serif' },
        body: { family: 'Figtree', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Quirky ink-trap details give Bricolage personality, while Figtree adds approachable, modern clarity.',
      },
      {
        heading: { family: 'Poppins', weights: '600;700', category: 'sans-serif' },
        body: { family: 'Lexend', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Geometric Poppins is instantly upbeat and Lexend is tuned for reading ease, a reliable, high-energy duo.',
      },
    ],
  },
  {
    id: 'retro',
    name: 'Vintage Americana',
    keywords: ['retro', 'vintage', 'diner', '70s', '60s', '80s', 'nostalgic', 'americana', 'poster', 'old', 'heritage', 'craft'],
    palette: ['#2F4858', '#7A2E1D', '#E4B363', '#F2E6CF'],
    headlineSample: 'Fresh from the corner counter',
    bodySample:
      'Sun-faded reds, mustard accents and sturdy display type bring back the signage, matchbooks and posters of a golden age.',
    pairings: [
      {
        heading: { family: 'Abril Fatface', category: 'display' },
        body: { family: 'Lato', weights: '400;700', category: 'sans-serif' },
        reasoning:
          'Abril Fatface nails the heavy Didone poster look of the era, with Lato as a clean, friendly supporting voice.',
      },
      {
        heading: { family: 'Bebas Neue', category: 'display' },
        body: { family: 'Barlow', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Tall condensed capitals read like vintage signage; Barlow adds a highway-sign sturdiness to the copy.',
      },
      {
        heading: { family: 'Yeseva One', category: 'display' },
        body: { family: 'Josefin Sans', weights: '400;600', category: 'sans-serif' },
        reasoning:
          'Yeseva has a lush, art-deco swagger, offset by the elegant geometry of Josefin Sans for supporting text.',
      },
    ],
  },
  {
    id: 'soft',
    name: 'Soft Pastel Atelier',
    keywords: ['soft', 'pastel', 'feminine', 'romantic', 'dreamy', 'gentle', 'beauty', 'blush', 'wedding', 'delicate', 'light'],
    palette: ['#4A3B52', '#9C8FB8', '#E9B7C0', '#F8EBE4'],
    headlineSample: 'Delicate details, softly told',
    bodySample:
      'Blush, lilac and cream tones paired with graceful letterforms create an airy, intimate mood that feels personal and handmade.',
    pairings: [
      {
        heading: { family: 'Italiana', category: 'serif' },
        body: { family: 'Nunito', weights: '400;600', category: 'sans-serif' },
        reasoning:
          'Italiana is slender and graceful, ideal for beauty and bridal; rounded Nunito keeps the tone warm and gentle.',
      },
      {
        heading: { family: 'Marcellus', category: 'serif' },
        body: { family: 'Lato', weights: '300;400', category: 'sans-serif' },
        reasoning:
          'Marcellus has classical Roman proportions with a soft touch, and light Lato lets the pastels do the talking.',
      },
      {
        heading: { family: 'Gloock', category: 'serif' },
        body: { family: 'Hanken Grotesk', weights: '400;500', category: 'sans-serif' },
        reasoning:
          'Gloock adds a plush, contemporary serif statement while Hanken Grotesk gives refined, easy-to-read details.',
      },
    ],
  },
]

export const MOOD_SUGGESTIONS = ['Quiet luxury editorial magazine', 'Retro diner poster', 'Fresh botanical studio']
