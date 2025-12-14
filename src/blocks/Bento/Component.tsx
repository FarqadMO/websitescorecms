'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import type { BentoBlock as Props } from '@/payload-types'

export const BentoComponent: React.FC<Props> = ({ cards }) => {
  return (
    <section className="py-24 container">
       <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[300px] gap-4">
           {cards?.map((card, i) => {
               const sizeClasses = {
                   standard: 'md:col-span-1 md:row-span-1',
                   wide: 'md:col-span-2 md:row-span-1',
                   tall: 'md:col-span-1 md:row-span-2',
                   big: 'md:col-span-2 md:row-span-2',
               }[card.size || 'standard']

               return (
                   <motion.div
                       key={i}
                       initial={{ opacity: 0, scale: 0.95 }}
                       whileInView={{ opacity: 1, scale: 1 }}
                       viewport={{ once: true }}
                       transition={{ delay: i * 0.05 }}
                       className={cn("relative group overflow-hidden rounded-3xl bg-muted border border-border/50 hover:border-primary/50 transition-colors", sizeClasses)}
                   >
                       {/* Content Layer */}
                       <div className="absolute inset-0 p-6 z-20 flex flex-col h-full pointer-events-none">
                            <div className="mb-auto">
                                <h3 className={cn("font-bold text-foreground", {
                                    'text-xl': card.size === 'standard',
                                    'text-2xl': card.size !== 'standard',
                                    'text-white drop-shadow-md': card.media // If media exists, text usually better white
                                })}>
                                    {card.title}
                                </h3>
                                {card.content && (
                                    <div className={cn("mt-2 text-sm text-muted-foreground line-clamp-3", {
                                        'text-white/80': card.media
                                    })}>
                                        <RichText data={card.content} enableGutter={false} />
                                    </div>
                                )}
                            </div>
                            
                            {card.links && card.links.length > 0 && (
                                <div className="mt-4 flex flex-wrap gap-2 pointer-events-auto">
                                    {card.links.map((link, k) => (
                                        <Link 
                                            key={k} 
                                            href={link.url || '#'}
                                            className="inline-flex items-center gap-1 text-xs font-medium bg-background/80 hover:bg-background backdrop-blur-sm px-3 py-1.5 rounded-full transition-colors text-foreground shadow-sm"
                                        >
                                            {link.label}
                                            <ArrowUpRight className="w-3 h-3" />
                                        </Link>
                                    ))}
                                </div>
                            )}
                       </div>

                       {/* Media Layer */}
                       {card.media && typeof card.media === 'object' && (
                           <div className="absolute inset-0 z-10">
                               <Media resource={card.media} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                           </div>
                       )}

                       {/* Hover Effect */}
                       <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none mix-blend-overlay" />
                   </motion.div>
               )
           })}
       </div>
    </section>
  )
}
