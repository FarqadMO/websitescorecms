'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'
import { getSpacingClasses, getBackgroundClasses, getBackgroundStyles, getBorderClasses, getShadowClasses } from '@/utilities/designUtils'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, richText, spacing, background, border, shadow }) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  })

  const spacingClasses = getSpacingClasses(spacing)
  const backgroundClasses = getBackgroundClasses(background)
  const backgroundStyles = getBackgroundStyles(background)
  const borderClasses = getBorderClasses(border)
  const shadowClass = getShadowClasses(shadow)

  return (
    <div
      className={cn(
        "relative -mt-[10.4rem] flex items-center justify-center text-white",
        spacingClasses,
        backgroundClasses,
        borderClasses,
        shadowClass
      )}
      style={backgroundStyles}
      data-theme="dark"
    >
      <div className="container mb-8 z-10 relative flex items-center justify-center">
        <div className="max-w-[36.5rem] md:text-center">
          {richText && <RichText className="mb-6" data={richText} enableGutter={false} />}
          {Array.isArray(links) && links.length > 0 && (
            <ul className="flex md:justify-center gap-4">
              {links.map(({ link }, i) => {
                return (
                  <li key={i}>
                    <CMSLink {...link} />
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
      <div className="min-h-[80vh] select-none">
        {media && typeof media === 'object' && (
          <Media fill imgClassName="-z-10 object-cover" priority resource={media} />
        )}
      </div>
    </div>
  )
}
