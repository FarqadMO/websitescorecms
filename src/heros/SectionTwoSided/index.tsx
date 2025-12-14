'use client'

import React from 'react'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const SectionTwoSided: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <div className="relative flex items-center justify-center overflow-hidden py-24 lg:py-32 bg-background">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="flex flex-col gap-6 text-left">
                {richText && <RichText data={richText} enableGutter={false} className="prose dark:prose-invert max-w-none" />}
                
                {Array.isArray(links) && links.length > 0 && (
                <ul className="flex flex-wrap gap-4">
                    {links.map(({ link }, i) => (
                    <li key={i}>
                        <CMSLink {...link} />
                    </li>
                    ))}
                </ul>
                )}
            </div>

            {/* Media Content */}
            <div className="relative aspect-video lg:aspect-square w-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border">
                {media && typeof media === 'object' && (
                    <Media resource={media} fill imgClassName="object-cover" />
                )}
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl sm:rounded-3xl" />
            </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-3xl -z-10" />
    </div>
  )
}
