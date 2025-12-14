'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

import type { StatementBlock as Props } from '@/payload-types'

export const StatementComponent: React.FC<Props> = ({ statement, links, settings }) => {
  const bgClass = {
      default: 'bg-background text-foreground',
      primary: 'bg-primary text-primary-foreground',
      dark: 'bg-zinc-900 text-white',
      gradient: 'bg-gradient-to-br from-primary via-purple-500 to-secondary text-white'
  }[settings?.background || 'default']

  return (
    <section className={cn("py-24 lg:py-40 overflow-hidden relative", bgClass)}>
        <div className="container relative z-10">
            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-4xl mx-auto text-center"
            >
                <div className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight [&>h1]:!text-current [&>h2]:!text-current">
                     <RichText data={statement} enableGutter={false} />
                </div>
                
                {links && (links as any).length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="mt-12 flex justify-center gap-4"
                    >
                         {(links as any).map((group, i) => {
                             return <CMSLink key={i} {...group.link} appearance={settings?.background === 'default' ? 'default' : 'secondary'} />
                         })}
                    </motion.div>
                )}
            </motion.div>
        </div>

        {/* Decor */}
        {settings?.background === 'gradient' && (
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none" />
        )}
    </section>
  )
}
