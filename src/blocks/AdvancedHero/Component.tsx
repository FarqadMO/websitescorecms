/**
 * Advanced Hero Component - Enterprise-Grade Frontend
 * Professional hero section matching the reference screenshot
 */

'use client'

import React from 'react'
import type { AdvancedHeroBlock } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { AnimateBlock } from '@/components/AnimateBlock'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { DynamicIcon } from '@/components/DynamicIcon'
import { getSpacingClasses, getBackgroundClasses, getBackgroundStyles, getBorderClasses, getShadowClasses } from '@/utilities/designUtils'

type Props = AdvancedHeroBlock

export const AdvancedHeroComponent: React.FC<Props> = (props) => {
  const {
    layout,
    contentAlignment,
    eyebrow,
    eyebrowIcon,
    heading,
    highlightedWords,
    description,
    links,
    media,
    statistics,
    featureHighlight,
    container,
    spacing,
    background,
    border,
    shadow,
    animation,
    blockId,
  } = props

  // Container wrapper
  const containerClass = container?.enabled
    ? `container mx-auto max-w-${container?.maxWidth || 'xl'} px-4 md:px-8`
    : 'w-full px-4 md:px-8'

  // Design utility classes
  const spacingClasses = getSpacingClasses(spacing)
  const backgroundClasses = getBackgroundClasses(background)
  const borderClasses = getBorderClasses(border)
  const shadowClass = getShadowClasses(shadow)

  const sectionClasses = cn(
    'relative overflow-hidden',
    spacingClasses || 'py-16 md:py-24 lg:py-32',
    backgroundClasses,
    borderClasses,
    shadowClass,
  )

  const sectionStyles = getBackgroundStyles(background)

  const contentAlignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  }[contentAlignment || 'left']

  const isSplitLayout = layout === 'split-image'
  const isLayered = layout === 'layered-images'

  return (
    <AnimateBlock animation={animation}>
      <section id={blockId || undefined} className={sectionClasses} style={sectionStyles}>
        <div className={containerClass}>
          <div
            className={cn('flex flex-col gap-8 lg:gap-12', {
              'lg:flex-row lg:items-center': isSplitLayout,
              'lg:flex-row-reverse lg:items-center':
                isSplitLayout && media?.imagePosition === 'left',
            })}
          >
            {/* Content Column */}
            <div
              className={cn('flex flex-col gap-6', contentAlignmentClass, {
                'lg:w-1/2': isSplitLayout,
                'max-w-3xl': !isSplitLayout,
              })}
            >
              {/* Eyebrow */}
              {eyebrow && (
                <div className="flex items-center gap-2 text-sm font-medium text-accent">
                  {eyebrowIcon && <DynamicIcon name={eyebrowIcon} className="w-4 h-4" />}
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                    {eyebrow}
                  </span>
                </div>
              )}

              {/* Main Heading with Highlights */}
              <div className="space-y-2">
                {heading && (
                  <div className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">
                    <HeadingWithHighlights
                      content={heading}
                      highlights={highlightedWords}
                    />
                  </div>
                )}
              </div>

              {/* Description */}
              {description && (
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                  {description}
                </p>
              )}

              {/* Links/CTAs */}
              {links && links.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-4">
                  {links.map((link, index) => (
                    <CMSLink key={index} {...link.link} appearance={link.link?.appearance}>
                      {link.link?.label}
                    </CMSLink>
                  ))}
                </div>
              )}

              {/* Statistics */}
              {statistics && statistics.length > 0 && (
                <div className="flex flex-wrap gap-8 mt-8 pt-8 border-t border-border">
                  {statistics.map((stat, index) => (
                    <div key={index} className="flex flex-col gap-1">
                      <div
                        className="text-3xl md:text-4xl font-bold"
                        style={{ color: stat.color || '#ef4444' }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Media Column */}
            {media?.primaryImage && (isSplitLayout || isLayered) && (
              <div
                className={cn('relative', {
                  'lg:w-1/2': isSplitLayout,
                  'w-full max-w-4xl mx-auto': !isSplitLayout,
                })}
              >
                {/* Primary Image */}
                <div
                  className={cn(
                    'relative overflow-hidden',
                    `rounded-${media.imageRadius || 'xl'}`,
                    `shadow-${media.imageShadow || 'xl'}`,
                  )}
                >
                  <Media
                    resource={media.primaryImage}
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Secondary/Layered Image */}
                {isLayered && media.secondaryImage && (
                  <div
                    className={cn(
                      'absolute bottom-4 left-4 w-64 h-48 md:w-80 md:h-60 overflow-hidden',
                      `rounded-${media.imageRadius || 'xl'}`,
                      `shadow-${media.imageShadow || 'xl'}`,
                      'border-4 border-white dark:border-gray-900',
                    )}
                  >
                    <Media
                      resource={media.secondaryImage}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Feature Highlight Card */}
                {featureHighlight?.enabled && (
                  <div className="absolute bottom-4 right-4 max-w-xs bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 border border-gray-200 dark:border-gray-800">
                    <div className="flex items-start gap-3">
                      {featureHighlight.icon && (
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                          <DynamicIcon
                            name={featureHighlight.icon}
                            className="w-5 h-5 text-accent"
                          />
                        </div>
                      )}
                      <div className="flex-1">
                        {featureHighlight.title && (
                          <h4 className="font-semibold text-lg mb-1">
                            {featureHighlight.title}
                          </h4>
                        )}
                        {featureHighlight.description && (
                          <p className="text-sm text-muted-foreground">
                            {featureHighlight.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </AnimateBlock>
  )
}

/**
 * Heading with Highlighted Words Component
 * Applies different highlight styles to specific words
 */
interface HeadingWithHighlightsProps {
  content: any
  highlights?: Array<{
    word?: string
    highlightStyle?: 'underline' | 'background' | 'gradient' | 'color'
    color?: string
  }>
}

const HeadingWithHighlights: React.FC<HeadingWithHighlightsProps> = ({
  content,
  highlights,
}) => {
  // Extract text from rich text content
  const getTextContent = (node: any): string => {
    if (typeof node === 'string') return node
    if (node?.text) return node.text
    if (node?.children) {
      return node.children.map(getTextContent).join('')
    }
    return ''
  }

  const textContent = getTextContent(content)

  // If no highlights, return normal rich text
  if (!highlights || highlights.length === 0) {
    return <RichText content={content} />
  }

  // Apply highlights
  let processedText = textContent

  highlights.forEach((highlight) => {
    if (!highlight.word) return

    const regex = new RegExp(`(${highlight.word})`, 'gi')
    processedText = processedText.replace(regex, (match) => {
      const style = highlight.highlightStyle || 'underline'
      const color = highlight.color || '#ef4444'

      switch (style) {
        case 'underline':
          return `<span class="relative inline-block">
            ${match}
            <span class="absolute bottom-0 left-0 w-full h-3 -z-10" style="background-color: ${color}; opacity: 0.3; border-radius: 4px;"></span>
          </span>`
        case 'background':
          return `<span class="px-2 rounded" style="background-color: ${color}; color: white;">${match}</span>`
        case 'gradient':
          return `<span class="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">${match}</span>`
        case 'color':
          return `<span style="color: ${color}; font-weight: 700;">${match}</span>`
        default:
          return match
      }
    })
  })

  return <div dangerouslySetInnerHTML={{ __html: processedText }} />
}
