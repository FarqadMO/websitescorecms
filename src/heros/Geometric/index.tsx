'use client'

import React from 'react'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const GeometricHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-24 bg-background">
      
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
          <div className="absolute top-0 right-10 w-72 h-72 bg-secondary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
          
          {/* CSS Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        <div className="mb-8">
            {richText && <RichText data={richText} enableGutter={false} className="prose dark:prose-invert lg:prose-xl max-w-none" />}
        </div>
        
        {Array.isArray(links) && links.length > 0 && (
        <ul className="flex flex-wrap justify-center gap-4 mb-12">
            {links.map(({ link }, i) => (
            <li key={i}>
                <CMSLink {...link} />
            </li>
            ))}
        </ul>
        )}

        {media && typeof media === 'object' && (
             <div className="relative w-full max-w-5xl aspect-[16/9] rounded-xl overflow-hidden shadow-2xl border border-border/50 bg-background/50 backdrop-blur-sm">
                 <Media resource={media} fill imgClassName="object-cover opacity-90" />
             </div>
        )}
      </div>
    </div>
  )
}
