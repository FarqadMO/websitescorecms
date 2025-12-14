'use client'

import React, { useState, useEffect } from 'react'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'
import { getSpacingClasses, getBackgroundClasses, getBackgroundStyles, getBorderClasses, getShadowClasses } from '@/utilities/designUtils'

export const ModernSplitHero: React.FC<Page['hero']> = ({ links, media, richText, spacing, background, border, shadow }) => {
  const { setHeaderTheme } = useHeaderTheme()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setHeaderTheme('light')
    setIsLoaded(true)
  }, [])

  const spacingClasses = getSpacingClasses(spacing)
  const backgroundClasses = getBackgroundClasses(background)
  const backgroundStyles = getBackgroundStyles(background)
  const borderClasses = getBorderClasses(border)
  const shadowClass = getShadowClasses(shadow)

  return (
    <div
      className={cn(
        "relative -mt-[10.4rem] min-h-screen flex items-center justify-center overflow-hidden",
        spacingClasses || "py-16 md:py-24",
        backgroundClasses,
        borderClasses,
        shadowClass
      )}
      style={backgroundStyles}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted -z-10" />

      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10 animate-pulse" style={{animationDelay: '1s'}} />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div
            className={`transition-all duration-1000 transform ${
              isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}
          >
            <div className="space-y-6">
              {richText && (
                <RichText
                  data={richText}
                  enableGutter={false}
                  className="prose dark:prose-invert max-w-none"
                />
              )}

              {Array.isArray(links) && links.length > 0 && (
                <ul className="flex flex-wrap gap-4 pt-4">
                  {links.map(({ link }, i) => (
                    <li key={i}>
                      <CMSLink {...link} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Image Content */}
          <div
            className={`transition-all duration-1000 transform delay-200 ${
              isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
            }`}
          >
            {media && typeof media === 'object' && (
              <div className="relative group">
                {/* Glow effect background */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                {/* Image container */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
                  <Media
                    resource={media}
                    fill
                    imgClassName="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Accent elements */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary/20 rounded-full -z-10" />
                <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-secondary/20 rounded-full -z-10" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
