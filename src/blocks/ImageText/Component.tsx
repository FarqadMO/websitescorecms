/**
 * Image + Text Component - Frontend Rendering
 */

'use client'

import React from 'react'
import type { ImageTextBlock } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { AnimateBlock } from '@/components/AnimateBlock'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { DynamicIcon } from '@/components/DynamicIcon'
import { getSpacingClasses, getBackgroundClasses, getBackgroundStyles, getBorderClasses, getShadowClasses } from '@/utilities/designUtils'
import { Check } from 'lucide-react'

type Props = ImageTextBlock

export const ImageTextComponent: React.FC<Props> = (props) => {
  const {
    layout,
    image,
    imageSettings,
    eyebrow,
    heading,
    headingLevel,
    content,
    links,
    features,
    container,
    spacing,
    background,
    border,
    shadow,
    animation,
  } = props

  const containerClass = container?.enabled
    ? `container mx-auto max-w-${container?.maxWidth || 'xl'} px-4 md:px-8`
    : 'w-full px-4 md:px-8'

  const spacingClasses = getSpacingClasses(spacing)
  const backgroundClasses = getBackgroundClasses(background)
  const backgroundStyles = getBackgroundStyles(background)
  const borderClasses = getBorderClasses(border)
  const shadowClass = getShadowClasses(shadow)

  const sectionClasses = cn(
    'relative',
    spacingClasses || 'py-16 md:py-24',
    backgroundClasses,
    borderClasses,
    shadowClass,
  )

  const isHorizontal = ['image-right', 'image-left', 'overlapping'].includes(layout || '')
  const isReversed = layout === 'image-left'

  const HeadingTag = (headingLevel || 'h2') as keyof JSX.IntrinsicElements

  return (
    <AnimateBlock animation={animation}>
      <section className={sectionClasses} style={backgroundStyles}>
        <div className={containerClass}>
          <div
            className={cn('flex flex-col gap-8 lg:gap-12', {
              'lg:flex-row lg:items-center': isHorizontal,
              'lg:flex-row-reverse': isReversed,
            })}
          >
            {/* Content Column */}
            <div
              className={cn('flex flex-col gap-6', {
                'lg:w-1/2': isHorizontal,
              })}
            >
              {eyebrow && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium w-fit">
                  {eyebrow}
                </span>
              )}

              {heading && (
                <HeadingTag className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                  {heading}
                </HeadingTag>
              )}

              {content && (
                <div className="prose prose-lg max-w-none">
                  <RichText content={content} />
                </div>
              )}

              {features && features.length > 0 && (
                <ul className="space-y-3 mt-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      {feature.icon ? (
                        <DynamicIcon
                          name={feature.icon}
                          className="w-5 h-5 text-primary flex-shrink-0 mt-1"
                        />
                      ) : (
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      )}
                      <span className="text-base text-muted-foreground">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {links && links.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-4">
                  {links.map((link, index) => (
                    <CMSLink key={index} {...link.link} appearance={link.link?.appearance}>
                      {link.link?.label}
                    </CMSLink>
                  ))}
                </div>
              )}
            </div>

            {/* Image Column */}
            <div
              className={cn('relative', {
                'lg:w-1/2': isHorizontal,
              })}
            >
              <div
                className={cn(
                  'relative overflow-hidden',
                  `rounded-${imageSettings?.radius || 'xl'}`,
                  `shadow-${imageSettings?.shadow || 'lg'}`,
                )}
                style={{
                  aspectRatio: imageSettings?.aspectRatio || '16/9',
                }}
              >
                <Media
                  resource={image}
                  className={cn(
                    'w-full h-full',
                    `object-${imageSettings?.objectFit || 'cover'}`,
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </AnimateBlock>
  )
}
