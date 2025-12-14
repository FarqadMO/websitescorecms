import React from 'react'

import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

type Props = {
  className?: string
  richText: any
  links?: any[]
  media?: any
  type?: 'simple' | 'split' | 'video'
}

export const HeroBlock: React.FC<Props> = ({ className, richText, links, media, type = 'simple' }) => {
  return (
    <div className={cn('container mx-auto px-4 py-12', className)}>
      <div className={cn('flex flex-col gap-8', {
          'text-center items-center': type === 'simple',
          'md:flex-row md:items-center md:gap-16': type === 'split',
      })}>
        <div className="flex-1">
            <RichText content={richText} enableGutter={false} />
            {Array.isArray(links) && links.length > 0 && (
            <ul className={cn('flex gap-4 mt-8', {
                'justify-center': type === 'simple' || type === 'video',
            })}>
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
        {['split', 'video'].includes(type) && media && (
            <div className="flex-1">
                <Media resource={media} className="rounded-lg shadow-xl" />
            </div>
        )}
      </div>
      {type === 'video' && (
          // Placeholder for video background implementation logic
          <div className="absolute inset-0 -z-10 overflow-hidden">
             {/* Video implementation would go here */}
          </div>
      )}
    </div>
  )
}
