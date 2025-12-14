'use client'

import React from 'react'
import * as LucideIcons from 'lucide-react'

// Allow any string to key into the library
type IconName = keyof typeof LucideIcons

interface Props {
  name: string
  className?: string
}

export const DynamicIcon: React.FC<Props> = ({ name, className }) => {
  // 1. Convert to PascalCase if user typed kebab-case (e.g. "rocket-icon" -> "RocketIcon")?
  // Actually, Lucide names are PascalCase. e.g. "Rocket", "Home".
  // Let's assume input is correct, or try to normalize.
  
  const IconComponent = (LucideIcons as any)[name]

  if (!IconComponent) {
     // Fallback or empty
     return <LucideIcons.HelpCircle className={className} />
  }

  return <IconComponent className={className} />
}
