'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

type AnimationType = 'none' | 'fadeIn' | 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'zoomIn'

interface Props {
  children: React.ReactNode
  animation?: {
    type?: AnimationType
    duration?: number
    delay?: number
  }
  className?: string
}

const variants = {
  none:   { hidden: {}, visible: {} },
  fadeIn: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  fadeUp: { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } },
  fadeDown: { hidden: { opacity: 0, y: -50 }, visible: { opacity: 1, y: 0 } },
  fadeLeft: { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } },
  fadeRight: { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } },
  zoomIn: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
}

export const AnimateBlock: React.FC<Props> = ({ children, animation, className }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  if (!animation || !animation.type || animation.type === 'none') {
    return <div className={className}>{children}</div>
  }

  const { type = 'none', duration = 0.5, delay = 0 } = animation

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants[type]}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
