'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

type Props = {
  className?: string
  items?: { logo?: any; id?: string }[]
  direction?: 'left' | 'right'
  speed?: number
}

export const MarqueeBlock: React.FC<Props> = ({ className, items, direction = 'left', speed = 20 }) => {
  if (!items || items.length === 0) return null

  // Duplicate items to create seamless loop
  const duplicatedItems = [...items, ...items, ...items]

  return (
    <div className={cn("overflow-hidden flex w-full select-none gap-10 py-10", className)}>
        <motion.div 
            className="flex min-w-full shrink-0 gap-10 items-center justify-around"
            initial={{ x: 0 }}
            animate={{ x: direction === 'left' ? "-100%" : "0%" }}
            transition={{ 
                duration: speed, 
                repeat: Infinity, 
                ease: 'linear',
                repeatType: 'loop',
                // For right direction we might need logic adjustment or different keyframes
                // Simply looping from -100% to 0% creates right-to-left. 
                // For Left-to-Right, we'd start at -100% and go to 0. 
             }}
             style={{
                 x: direction === 'left' ? 0 : "-100%",
                 flexDirection: 'row',
             }}
        >
             {duplicatedItems.map((item, i) => (
                <div key={i} className="relative h-16 w-32 shrink-0 grayscale hover:grayscale-0 transition-all duration-300">
                     <Media resource={item.logo} fill className="object-contain" />
                </div>
            ))}
        </motion.div>
         <motion.div 
            className="flex min-w-full shrink-0 gap-10 items-center justify-around"
            initial={{ x: 0 }}
            animate={{ x: direction === 'left' ? "-100%" : "0%" }}
            transition={{ 
                duration: speed, 
                repeat: Infinity, 
                ease: 'linear',
                repeatType: 'loop',
             }}
             style={{
                 x: direction === 'left' ? 0 : "-100%",
                  flexDirection: 'row',
             }}
        >
             {duplicatedItems.map((item, i) => (
                <div key={i} className="relative h-16 w-32 shrink-0 grayscale hover:grayscale-0 transition-all duration-300">
                     <Media resource={item.logo} fill className="object-contain" />
                </div>
            ))}
        </motion.div>
    </div>
  )
}
