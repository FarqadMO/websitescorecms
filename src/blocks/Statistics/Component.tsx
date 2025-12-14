'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import { cn } from '@/utilities/ui'

import type { StatisticsBlock as Props } from '@/payload-types'

const Counter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: "-10px" })

    // Use spring for smoother counting
    const springValue = useSpring(0, {
        duration: duration * 1000,
        bounce: 0,
    })

    // Transform to integer string
    const displayValue = useTransform(springValue, (current) => Math.round(current).toString())

    useEffect(() => {
        if (inView) {
            springValue.set(value)
        }
    }, [inView, value, springValue])

    return <motion.span ref={ref}>{displayValue}</motion.span>
}

export const StatisticsComponent: React.FC<Props> = ({ stats, style = 'minimal' }) => {
  if (!stats) return null

  return (
    <section className="py-16 md:py-24">
        <div className="container">
            <div className={cn("grid gap-8", {
                "grid-cols-2 md:grid-cols-4": stats.length >= 4,
                "grid-cols-1 md:grid-cols-3": stats.length === 3,
                "grid-cols-1 md:grid-cols-2": stats.length === 2,
            })}>
                {stats.map((stat, i) => (
                    <div
                        key={i}
                        className={cn("flex flex-col items-center text-center p-6", {
                            "rounded-2xl border border-border/50 bg-card dark:bg-zinc-800/50 shadow-sm hover:shadow-md transition-all dark:border-zinc-700/50": style === 'cards',
                        })}
                    >
                        <div className={cn("text-4xl md:text-6xl font-bold mb-2 flex items-center justify-center gap-1", {
                            "text-primary dark:text-cyan-400": style === 'minimal',
                            "text-foreground dark:text-gray-100": style === 'cards',
                            "text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 dark:from-cyan-400 dark:to-blue-400": style === 'gradient'
                        })}>
                             {stat.prefix && <span className={cn("text-2xl md:text-4xl", { "text-foreground dark:text-gray-100": style !== 'gradient' })}>{stat.prefix}</span>}
                             <Counter value={stat.value} />
                             {stat.suffix && <span className={cn("text-2xl md:text-4xl", { "text-foreground dark:text-gray-100": style !== 'gradient' })}>{stat.suffix}</span>}
                        </div>
                        <h3 className="text-lg font-medium text-foreground dark:text-gray-100">{stat.label}</h3>
                        {stat.description && (
                            <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2 max-w-[200px]">{stat.description}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}
