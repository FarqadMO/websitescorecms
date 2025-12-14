/**
 * Google Fonts Integration
 * Popular fonts curated for web use
 */

export const googleFonts = [
  // Sans Serif - Modern & Clean
  { label: 'Inter', value: 'inter', category: 'sans-serif' },
  { label: 'Roboto', value: 'roboto', category: 'sans-serif' },
  { label: 'Open Sans', value: 'open-sans', category: 'sans-serif' },
  { label: 'Lato', value: 'lato', category: 'sans-serif' },
  { label: 'Montserrat', value: 'montserrat', category: 'sans-serif' },
  { label: 'Poppins', value: 'poppins', category: 'sans-serif' },
  { label: 'Raleway', value: 'raleway', category: 'sans-serif' },
  { label: 'Outfit', value: 'outfit', category: 'sans-serif' },
  { label: 'Work Sans', value: 'work-sans', category: 'sans-serif' },
  { label: 'Nunito', value: 'nunito', category: 'sans-serif' },
  { label: 'PT Sans', value: 'pt-sans', category: 'sans-serif' },
  { label: 'Source Sans 3', value: 'source-sans-3', category: 'sans-serif' },
  { label: 'Rubik', value: 'rubik', category: 'sans-serif' },
  { label: 'DM Sans', value: 'dm-sans', category: 'sans-serif' },
  { label: 'Manrope', value: 'manrope', category: 'sans-serif' },
  { label: 'Plus Jakarta Sans', value: 'plus-jakarta-sans', category: 'sans-serif' },
  { label: 'Figtree', value: 'figtree', category: 'sans-serif' },
  { label: 'Sora', value: 'sora', category: 'sans-serif' },

  // Serif - Traditional & Elegant
  { label: 'Playfair Display', value: 'playfair-display', category: 'serif' },
  { label: 'Merriweather', value: 'merriweather', category: 'serif' },
  { label: 'Lora', value: 'lora', category: 'serif' },
  { label: 'PT Serif', value: 'pt-serif', category: 'serif' },
  { label: 'Crimson Text', value: 'crimson-text', category: 'serif' },
  { label: 'Cormorant', value: 'cormorant', category: 'serif' },
  { label: 'EB Garamond', value: 'eb-garamond', category: 'serif' },
  { label: 'Source Serif 4', value: 'source-serif-4', category: 'serif' },
  { label: 'Bitter', value: 'bitter', category: 'serif' },

  // Display - Bold & Impactful
  { label: 'Bebas Neue', value: 'bebas-neue', category: 'display' },
  { label: 'Oswald', value: 'oswald', category: 'display' },
  { label: 'Righteous', value: 'righteous', category: 'display' },
  { label: 'Abril Fatface', value: 'abril-fatface', category: 'display' },
  { label: 'Anton', value: 'anton', category: 'display' },
  { label: 'Staatliches', value: 'staatliches', category: 'display' },

  // Monospace - Code & Technical
  { label: 'Fira Code', value: 'fira-code', category: 'monospace' },
  { label: 'JetBrains Mono', value: 'jetbrains-mono', category: 'monospace' },
  { label: 'Source Code Pro', value: 'source-code-pro', category: 'monospace' },
  { label: 'IBM Plex Mono', value: 'ibm-plex-mono', category: 'monospace' },
  { label: 'Roboto Mono', value: 'roboto-mono', category: 'monospace' },
  { label: 'Space Mono', value: 'space-mono', category: 'monospace' },
]

/**
 * Convert font value to Google Fonts import format
 * Example: 'open-sans' -> 'Open+Sans'
 */
export function getFontImportName(value: string): string {
  return value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('+')
}

/**
 * Convert font value to CSS font-family format
 * Example: 'open-sans' -> "'Open Sans', sans-serif"
 */
export function getFontFamily(value: string, fallback: string = 'sans-serif'): string {
  const font = googleFonts.find(f => f.value === value)
  const fontName = value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return `'${fontName}', ${font?.category || fallback}`
}

/**
 * Generate Google Fonts URL for multiple fonts
 */
export function getGoogleFontsUrl(fonts: string[]): string {
  const fontParams = fonts
    .map(font => getFontImportName(font) + ':wght@300;400;500;600;700;800;900')
    .join('&family=')

  return `https://fonts.googleapis.com/css2?family=${fontParams}&display=swap`
}
