import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { hexToHsl, getContrastColor } from '@/utilities/colorUtils'
import { getFontFamily, getGoogleFontsUrl } from '@/utilities/googleFonts'

type ColorScheme = {
  primary: string
  secondary: string
  accent: string
  success: string
  warning: string
  error: string
}

export const ThemeConfigurationProvider = async ({ children }: { children: React.ReactNode }) => {
  const payload = await getPayload({ config: configPromise })

  const themeSettings = await payload.findGlobal({
    slug: 'theme-settings',
    depth: 0,
  })

  // Parse color scheme
  let colorScheme: ColorScheme = {
    primary: '#1a1a1a',
    secondary: '#f0f0f0',
    accent: '#f0f0f0',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  }

  if (themeSettings.colorScheme) {
    try {
      const parsed = JSON.parse(themeSettings.colorScheme as string)
      if (parsed && typeof parsed === 'object') {
        colorScheme = { ...colorScheme, ...parsed }
      }
    } catch (e) {
      console.error('Failed to parse color scheme:', e)
    }
  }

  // Convert all colors to HSL and get foreground colors
  const primaryHSL = hexToHsl(colorScheme.primary)
  const primaryForeground = getContrastColor(colorScheme.primary)

  const secondaryHSL = hexToHsl(colorScheme.secondary)
  const secondaryForeground = getContrastColor(colorScheme.secondary)

  const accentHSL = hexToHsl(colorScheme.accent)
  const accentForeground = getContrastColor(colorScheme.accent)

  const successHSL = hexToHsl(colorScheme.success)
  const warningHSL = hexToHsl(colorScheme.warning)
  const errorHSL = hexToHsl(colorScheme.error)

  // Font configuration
  const fontHeading = (themeSettings.fontHeading as string) || 'inter'
  const fontBody = (themeSettings.fontBody as string) || 'inter'
  const baseSize = (themeSettings.baseSize as string) || '16'

  // Get font families with proper fallbacks
  const headingFontFamily = getFontFamily(fontHeading)
  const bodyFontFamily = getFontFamily(fontBody)

  // Generate Google Fonts URL for both fonts
  const googleFontsUrl = getGoogleFontsUrl([fontHeading, fontBody])

  return (
    <>
      {/* Load Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href={googleFontsUrl} rel="stylesheet" />

      <style>{`
        :root {
          /* Colors */
          --primary: ${primaryHSL};
          --primary-foreground: ${hexToHsl(primaryForeground)};
          --secondary: ${secondaryHSL};
          --secondary-foreground: ${hexToHsl(secondaryForeground)};
          --accent: ${accentHSL};
          --accent-foreground: ${hexToHsl(accentForeground)};
          --success: ${successHSL};
          --warning: ${warningHSL};
          --error: ${errorHSL};

          /* Typography */
          --font-heading: ${headingFontFamily};
          --font-body: ${bodyFontFamily};
          --font-size-base: ${baseSize}px;
        }

        /* Apply font families globally */
        body {
          font-family: var(--font-body);
          font-size: var(--font-size-base);
        }

        h1, h2, h3, h4, h5, h6 {
          font-family: var(--font-heading);
        }
      `}</style>
      <div data-theme={themeSettings.theme || 'minimal'}>
        {children}
      </div>
    </>
  )
}
