/**
 * Card Grid Component - Frontend Rendering
 */

'use client'

import React from 'react'
import type { CardGridBlock } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { AnimateBlock } from '@/components/AnimateBlock'
import { Media } from '@/components/Media'
import { DynamicIcon } from '@/components/DynamicIcon'
import { ArrowRight } from 'lucide-react'
import { getSpacingClasses, getBackgroundClasses, getBackgroundStyles, getBorderClasses, getShadowClasses } from '@/utilities/designUtils'

type Props = CardGridBlock

export const CardGridComponent: React.FC<Props> = (props) => {
  const {
    heading,
    description,
    gridColumns,
    cards,
    cardDefaults,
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

  const gridClasses = cn(
    'grid gap-6 md:gap-8',
    `grid-cols-${gridColumns?.mobile || '1'}`,
    `md:grid-cols-${gridColumns?.tablet || '2'}`,
    `lg:grid-cols-${gridColumns?.desktop || '3'}`,
  )

  const defaultPadding = `p-${cardDefaults?.padding || '6'}`
  const defaultBgClasses = getBackgroundClasses(cardDefaults?.background)
  const defaultBgStyles = getBackgroundStyles(cardDefaults?.background)
  const defaultBorderClasses = getBorderClasses(cardDefaults?.border)
  const defaultShadowClass = getShadowClasses(cardDefaults?.shadow)

  return (
    <AnimateBlock animation={animation}>
      <section className={sectionClasses} style={backgroundStyles}>
        <div className={containerClass}>
          {/* Section Header */}
          {(heading || description) && (
            <div className="text-center max-w-3xl mx-auto mb-12">
              {heading && (
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                  {heading}
                </h2>
              )}
              {description && (
                <p className="text-lg text-muted-foreground">{description}</p>
              )}
            </div>
          )}

          {/* Card Grid */}
          <div className={gridClasses}>
            {cards?.map((card, index) => {
              const cardBgClasses = getBackgroundClasses(card.cardStyle?.background) || defaultBgClasses
              const cardBgStyles = getBackgroundStyles(card.cardStyle?.background) || defaultBgStyles
              const cardBorderClasses = getBorderClasses(card.cardStyle?.border) || defaultBorderClasses
              const hoverEffect = card.cardStyle?.hoverEffect || 'lift'

              const cardClasses = cn(
                'group relative flex flex-col',
                defaultPadding,
                cardBgClasses || 'bg-card',
                cardBorderClasses || 'border border-border',
                defaultShadowClass || 'shadow-sm',
                'rounded-xl',
                'transition-all duration-300',
                {
                  'hover:-translate-y-2 hover:shadow-xl': hoverEffect === 'lift',
                  'hover:shadow-2xl hover:shadow-primary/20': hoverEffect === 'glow',
                  'hover:scale-105': hoverEffect === 'scale',
                  'hover:border-primary': hoverEffect === 'border',
                },
              )

              return (
                <AnimateBlock
                  key={index}
                  animation={{
                    type: 'fadeUp',
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                >
                  <div className={cardClasses} style={cardBgStyles}>
                    {/* Image or Icon */}
                    {card.image && (
                      <div className="mb-6 -mt-6 -mx-6 overflow-hidden rounded-t-xl">
                        <Media
                          resource={card.image}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {!card.image && card.icon && (
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <DynamicIcon name={card.icon} className="w-6 h-6 text-primary" />
                      </div>
                    )}

                    {/* Eyebrow */}
                    {card.eyebrow && (
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-2 block">
                        {card.eyebrow}
                      </span>
                    )}

                    {/* Title */}
                    {card.title && (
                      <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {card.title}
                      </h3>
                    )}

                    {/* Description */}
                    {card.description && (
                      <p className="text-muted-foreground mb-4 flex-grow">
                        {card.description}
                      </p>
                    )}

                    {/* Link */}
                    {card.link?.url && card.link?.label && (
                      <a
                        href={card.link.url}
                        className="inline-flex items-center gap-2 text-primary font-medium group/link hover:gap-3 transition-all"
                      >
                        {card.link.label}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </AnimateBlock>
              )
            })}
          </div>
        </div>
      </section>
    </AnimateBlock>
  )
}
