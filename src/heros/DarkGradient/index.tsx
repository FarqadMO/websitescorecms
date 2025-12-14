'use client'

import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const DarkGradientHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  })

  return (
    <div
      className="relative -mt-[10.4rem] min-h-screen flex items-center justify-center text-white overflow-hidden bg-black"
      data-theme="dark"
    >
      {/* Dark Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-slate-900 z-0" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/30 blur-[120px]" />

      <div className="container relative z-10 flex flex-col items-center text-center">
        <div className="max-w-3xl space-y-8 animate-in fade-in zoom-in duration-1000 slide-in-from-bottom-8">
            <div className="prose prose-invert lg:prose-2xl max-w-none [&>h1]:bg-gradient-to-r [&>h1]:from-white [&>h1]:via-gray-200 [&>h1]:to-gray-400 [&>h1]:bg-clip-text [&>h1]:text-transparent">
               {richText && <RichText data={richText} enableGutter={false} />}
            </div>

            {Array.isArray(links) && links.length > 0 && (
                <ul className="flex justify-center gap-4">
                {links.map(({ link }, i) => (
                    <li key={i}>
                    <CMSLink {...link} appearance={i === 0 ? 'default' : 'outline'} />
                    </li>
                ))}
                </ul>
            )}
        </div>
        
        {/* Floating Media / UI Mockup */}
        {media && typeof media === 'object' && (
            <div className="mt-16 relative w-full max-w-5xl rounded-lg border border-white/10 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-16 delay-300 duration-1000">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                 <Media resource={media} className="w-full h-auto" />
            </div>
        )}
      </div>
    </div>
  )
}
