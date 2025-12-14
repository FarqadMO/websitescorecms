import React from 'react'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { DynamicIcon } from '@/components/DynamicIcon'

type Props = {
  className?: string
  style?: 'default' | 'cards' | 'hover-glow' | 'glass' | 'mosaic'
  cards: {
    title: string
    description?: string
    iconType?: 'upload' | 'icon'
    icon?: any
    iconName?: string
    id?: string
  }[]
}

export const FeaturesBlock: React.FC<Props> = ({ className, cards, style = 'default' }) => {
  return (
    <div className={cn('container mx-auto px-4 py-16', className)}>
      <div className={cn("grid gap-8", {
        'grid-cols-1 md:grid-cols-3': style !== 'mosaic',
        'grid-cols-1 md:grid-cols-2 lg:grid-cols-4': style === 'mosaic'
      })}>
        {cards?.map((card, i) => (
          <div
            key={card.id || i}
            className={cn("p-6 rounded-xl transition-all duration-300 group", {
                'bg-card border shadow-sm hover:shadow-md': style === 'default',
                'bg-background border-2 border-border hover:border-primary': style === 'cards',
                'bg-gradient-to-br from-background to-muted border border-border/50 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.3)] hover:-translate-y-1': style === 'hover-glow',
                'bg-white/10 dark:bg-black/10 backdrop-blur-md border border-white/20 dark:border-white/10 hover:bg-white/20': style === 'glass',
                'bg-card border shadow-sm hover:shadow-md': style === 'mosaic',
                'md:col-span-2 lg:col-span-2': style === 'mosaic' && i % 5 === 0,
                'md:col-span-1 lg:col-span-1': style === 'mosaic' && i % 5 !== 0
            })}
          >
            <div className={cn("mb-6 h-12 w-12 flex items-center justify-center rounded-lg", {
                 'bg-primary/10 text-primary': style !== 'glass',
                 'bg-white/20 text-white': style === 'glass'
            })}>
               {card.iconType === 'icon' && card.iconName ? (
                   <DynamicIcon name={card.iconName} className="w-6 h-6" />
               ) : card.icon ? (
                   <Media resource={card.icon} imgClassName="object-contain" />
               ) : null}
            </div>

            <h3 className={cn("text-xl font-bold mb-3", {
                'text-white': style === 'glass'
            })}>{card.title}</h3>

            <p className={cn("text-muted-foreground leading-relaxed", {
                'text-white/70': style === 'glass'
            })}>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
