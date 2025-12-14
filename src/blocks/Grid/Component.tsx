/**
 * Grid Block Component - Frontend Rendering
 * Professional grid system with full responsive support
 */

'use client'

import React from 'react'
import type { GridBlock as GridBlockType } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { AnimateBlock } from '@/components/AnimateBlock'
import RichText from '@/components/RichText'
import { getSpacingClasses, getBackgroundClasses, getBackgroundStyles, getBorderClasses, getShadowClasses } from '@/utilities/designUtils'

type Props = GridBlockType

export const GridBlockComponent: React.FC<Props> = (props) => {
  const {
    gridSettings,
    items,
    container,
    spacing,
    background,
    border,
    shadow,
    animation,
    blockId,
  } = props

  // Build grid template columns classes
  const gridColsClasses = cn(
    `grid-cols-${gridSettings?.columnsMobile || 1}`,
    `md:grid-cols-${gridSettings?.columnsTablet || 2}`,
    `lg:grid-cols-${gridSettings?.columns || 2}`,
  )

  // Gap classes
  const gapClass = `gap-${gridSettings?.gap || '6'}`

  // Container wrapper
  const containerClass = container?.enabled
    ? `container mx-auto max-w-${container?.maxWidth || 'xl'}`
    : 'w-full'

  // Design utility classes
  const spacingClasses = getSpacingClasses(spacing)
  const backgroundClasses = getBackgroundClasses(background)
  const borderClasses = getBorderClasses(border)
  const shadowClass = getShadowClasses(shadow)

  const blockClasses = cn(
    containerClass,
    spacingClasses,
    backgroundClasses,
    borderClasses,
    shadowClass,
  )

  const blockStyles = getBackgroundStyles(background)

  const gridClasses = cn(
    'grid',
    gridColsClasses,
    gapClass,
    {
      'items-start': gridSettings?.alignItems === 'start',
      'items-center': gridSettings?.alignItems === 'center',
      'items-end': gridSettings?.alignItems === 'end',
      'items-stretch': gridSettings?.alignItems === 'stretch',
      'justify-items-start': gridSettings?.justifyItems === 'start',
      'justify-items-center': gridSettings?.justifyItems === 'center',
      'justify-items-end': gridSettings?.justifyItems === 'end',
      'justify-items-stretch': gridSettings?.justifyItems === 'stretch',
    },
  )

  return (
    <AnimateBlock animation={animation}>
      <section id={blockId || undefined} className={blockClasses} style={blockStyles}>
        <div className={gridClasses}>
          {items?.map((item, index) => {
            const colSpanClasses = cn(
              `col-span-${item.columnSpan?.mobile || 1}`,
              `md:col-span-${item.columnSpan?.tablet || 1}`,
              `lg:col-span-${item.columnSpan?.desktop || 1}`,
            )

            const rowSpanClass = item.rowSpan && item.rowSpan > 1 ? `row-span-${item.rowSpan}` : ''

            const itemBgClasses = getBackgroundClasses(item.itemDesign?.background)
            const itemBgStyles = getBackgroundStyles(item.itemDesign?.background)
            const itemBorderClasses = getBorderClasses(item.itemDesign?.border)
            const itemShadowClass = getShadowClasses(item.itemDesign?.shadow)
            const itemPadding = item.itemDesign?.padding ? `p-${item.itemDesign.padding}` : 'p-4'

            const itemClasses = cn(
              colSpanClasses,
              rowSpanClass,
              itemPadding,
              itemBgClasses,
              itemBorderClasses,
              itemShadowClass,
            )

            return (
              <AnimateBlock key={index} animation={item.animation}>
                <div className={itemClasses} style={itemBgStyles}>
                  {item.content && (
                    <RichText data={item.content} />
                  )}
                </div>
              </AnimateBlock>
            )
          })}
        </div>
      </section>
    </AnimateBlock>
  )
}
