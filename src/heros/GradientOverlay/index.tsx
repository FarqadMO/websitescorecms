'use client'

import React, { useState, useEffect } from 'react'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const GradientOverlayHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  const { setHeaderTheme } = useHeaderTheme()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setHeaderTheme('dark')
    setIsLoaded(true)
  }, [])

  return (
    <div className="relative -mt-[10.4rem] min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 -z-10">
        {media && typeof media === 'object' && (
          <Media
            resource={media}
            fill
            imgClassName="object-cover"
            priority
          />
        )}
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent -z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent -z-10" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div
            className={`transition-all duration-1000 transform ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}
          >
            {richText && (
              <RichText
                data={richText}
                enableGutter={false}
                className="prose prose-invert max-w-none text-white"
              />
            )}
          </div>

          {/* CTA Buttons */}
          {Array.isArray(links) && links.length > 0 && (
            <ul
              className={`flex flex-wrap gap-4 mt-8 transition-all duration-1000 transform delay-300 ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
            >
              {links.map(({ link }, i) => (
                <li key={i}>
                  <CMSLink {...link} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Floating accent shapes */}
      <div className="absolute top-20 right-10 w-40 h-40 border border-white/10 rounded-full blur-xl -z-10" />
      <div className="absolute bottom-32 left-10 w-64 h-64 border border-white/5 rounded-full blur-2xl -z-10" />
    </div>
  )
}
