/**
 * Design Utility Functions
 * Convert Payload field values to Tailwind CSS classes
 */

import React from 'react'
import { designTokens } from '@/design-system/tokens'
import { cn } from './ui'

/**
 * Spacing utilities - converts spacing field to Tailwind classes
 */
export const getSpacingClasses = (spacing?: any): string => {
  if (!spacing) return ''

  const classes: string[] = []

  // Padding
  if (spacing.paddingTop) classes.push(`pt-${spacing.paddingTop}`)
  if (spacing.paddingRight) classes.push(`pr-${spacing.paddingRight}`)
  if (spacing.paddingBottom) classes.push(`pb-${spacing.paddingBottom}`)
  if (spacing.paddingLeft) classes.push(`pl-${spacing.paddingLeft}`)

  // Margin
  if (spacing.marginTop) classes.push(`mt-${spacing.marginTop}`)
  if (spacing.marginRight) classes.push(`mr-${spacing.marginRight}`)
  if (spacing.marginBottom) classes.push(`mb-${spacing.marginBottom}`)
  if (spacing.marginLeft) classes.push(`ml-${spacing.marginLeft}`)

  return classes.join(' ')
}

/**
 * Background utilities - converts background field to Tailwind classes and inline styles
 */
export const getBackgroundClasses = (background?: any): string => {
  if (!background || background.type === 'none') return ''

  const classes: string[] = []

  if (background.type === 'color' && background.color) {
    // Check if it's a theme color or hex
    if (background.color.startsWith('#')) {
      // Will need inline style
      classes.push('bg-[var(--custom-bg)]')
    } else {
      classes.push(`bg-${background.color}`)
    }
  }

  if (background.type === 'gradient') {
    if (background.gradient && background.gradient !== 'custom') {
      classes.push('bg-gradient-to-br')
    }
  }

  if (background.type === 'image' && background.image) {
    classes.push('bg-cover', `bg-${background.imagePosition || 'center'}`)
    if (background.imageSize) {
      classes.push(`bg-${background.imageSize}`)
    }
  }

  return classes.join(' ')
}

/**
 * Get background inline styles for gradients and custom colors
 */
export const getBackgroundStyles = (background?: any): React.CSSProperties => {
  const styles: React.CSSProperties = {}

  if (!background) return styles

  if (background.type === 'color' && background.color?.startsWith('#')) {
    styles.backgroundColor = background.color
  }

  if (background.type === 'gradient') {
    if (background.gradient === 'custom' && background.customGradient) {
      styles.background = background.customGradient
    } else if (background.gradient && designTokens.gradients[background.gradient as keyof typeof designTokens.gradients]) {
      styles.background = designTokens.gradients[background.gradient as keyof typeof designTokens.gradients]
    }
  }

  if (background.type === 'image' && typeof background.image === 'object' && background.image?.url) {
    styles.backgroundImage = `url(${background.image.url})`
  }

  // Overlay
  if (background.overlay?.enabled) {
    const overlayColor = background.overlay.color || '#000000'
    const overlayOpacity = (parseInt(background.overlay.opacity || '50') / 100).toFixed(2)
    styles.position = 'relative'
  }

  return styles
}

/**
 * Border utilities - converts border field to Tailwind classes
 */
export const getBorderClasses = (border?: any): string => {
  if (!border) return ''

  const classes: string[] = []

  // Border style and width
  if (border.style && border.style !== 'none') {
    classes.push(`border-${border.style}`)
    if (border.width) {
      if (border.width === 1) {
        classes.push('border')
      } else {
        classes.push(`border-${border.width}`)
      }
    }
    if (border.color) {
      if (border.color.startsWith('#')) {
        classes.push('border-[var(--custom-border)]')
      } else {
        classes.push(`border-${border.color}`)
      }
    }
  }

  // Border radius
  if (border.radius) {
    if (border.radius.customCorners) {
      if (border.radius.topLeft) classes.push(`rounded-tl-${border.radius.topLeft}`)
      if (border.radius.topRight) classes.push(`rounded-tr-${border.radius.topRight}`)
      if (border.radius.bottomRight) classes.push(`rounded-br-${border.radius.bottomRight}`)
      if (border.radius.bottomLeft) classes.push(`rounded-bl-${border.radius.bottomLeft}`)
    } else if (border.radius.preset && border.radius.preset !== 'none') {
      classes.push(`rounded-${border.radius.preset}`)
    }
  }

  return classes.join(' ')
}

/**
 * Get border inline styles for custom colors
 */
export const getBorderStyles = (border?: any): React.CSSProperties => {
  const styles: React.CSSProperties = {}

  if (border?.color?.startsWith('#')) {
    styles.borderColor = border.color
  }

  return styles
}

/**
 * Shadow utilities - converts shadow field to Tailwind classes
 */
export const getShadowClasses = (shadow?: any): string => {
  if (!shadow || !shadow.preset || shadow.preset === 'none') return ''

  if (shadow.preset === 'custom' && shadow.customShadow) {
    return 'shadow-[var(--custom-shadow)]'
  }

  return `shadow-${shadow.preset}`
}

/**
 * Get shadow inline styles
 */
export const getShadowStyles = (shadow?: any): React.CSSProperties => {
  const styles: React.CSSProperties = {}

  if (shadow?.preset === 'custom' && shadow.customShadow) {
    styles.boxShadow = shadow.customShadow
  }

  return styles
}

/**
 * Layout utilities - converts layout field to Tailwind classes
 */
export const getLayoutClasses = (layout?: any): string => {
  if (!layout) return ''

  const classes: string[] = ['flex']

  if (layout.direction) {
    classes.push(`flex-${layout.direction}`)
  }

  if (layout.align) {
    classes.push(`items-${layout.align}`)
  }

  if (layout.justify) {
    classes.push(`justify-${layout.justify}`)
  }

  if (layout.gap) {
    classes.push(`gap-${layout.gap}`)
  }

  if (layout.wrap) {
    classes.push('flex-wrap')
  }

  return classes.join(' ')
}

/**
 * Typography utilities - converts typography field to Tailwind classes
 */
export const getTypographyClasses = (typography?: any): string => {
  if (!typography) return ''

  const classes: string[] = []

  if (typography.size) {
    classes.push(`text-${typography.size}`)
  }

  if (typography.weight) {
    classes.push(`font-${typography.weight}`)
  }

  if (typography.color) {
    if (typography.color.startsWith('#')) {
      classes.push('text-[var(--custom-text)]')
    } else {
      classes.push(`text-${typography.color}`)
    }
  }

  return classes.join(' ')
}

/**
 * Get typography inline styles
 */
export const getTypographyStyles = (typography?: any): React.CSSProperties => {
  const styles: React.CSSProperties = {}

  if (typography?.color?.startsWith('#')) {
    styles.color = typography.color
  }

  return styles
}

/**
 * Container utilities
 */
export const getContainerClasses = (container?: any): string => {
  if (!container?.enabled) return 'w-full'

  const maxWidth = container.maxWidth || 'xl'
  return cn('container mx-auto', `max-w-${maxWidth}`)
}

/**
 * Combined design utilities - returns all classes and styles
 */
export const getDesignClasses = (design?: any): {
  classes: string
  styles: React.CSSProperties
} => {
  if (!design) return { classes: '', styles: {} }

  const classes = cn(
    getSpacingClasses(design.spacing),
    getBackgroundClasses(design.background),
    getBorderClasses(design.border),
    getShadowClasses(design.shadow),
    getLayoutClasses(design.layout),
    getTypographyClasses(design.typography),
  )

  const styles = {
    ...getBackgroundStyles(design.background),
    ...getBorderStyles(design.border),
    ...getShadowStyles(design.shadow),
    ...getTypographyStyles(design.typography),
  }

  return { classes, styles }
}

/**
 * Responsive utilities - generates responsive class variants
 */
export const getResponsiveClasses = (
  property: string,
  values: { mobile?: string; tablet?: string; desktop?: string },
): string => {
  const classes: string[] = []

  if (values.mobile) classes.push(`${property}-${values.mobile}`)
  if (values.tablet) classes.push(`md:${property}-${values.tablet}`)
  if (values.desktop) classes.push(`lg:${property}-${values.desktop}`)

  return classes.join(' ')
}
