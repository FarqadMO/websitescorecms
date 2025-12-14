import React from 'react'

import type { Page } from '@/payload-types'

import { HighImpactHero } from '@/heros/HighImpact'
import { LowImpactHero } from '@/heros/LowImpact'
import { MediumImpactHero } from '@/heros/MediumImpact'
import { ModernSplitHero } from '@/heros/ModernSplit'
import { GradientOverlayHero } from '@/heros/GradientOverlay'
import { DarkGradientHero } from '@/heros/DarkGradient'

const heroes = {
  highImpact: HighImpactHero,
  lowImpact: LowImpactHero,
  mediumImpact: MediumImpactHero,
  modernSplit: ModernSplitHero,
  gradientOverlay: GradientOverlayHero,
  darkGradient: DarkGradientHero,
}

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return <HeroToRender {...props} />
}
