'use client'

import { usePathname, useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { ChevronDown, Globe } from 'lucide-react'
import { cn } from '@/utilities/ui'

const locales = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' }
]

export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className }) => {
  const router = useRouter()
  const [currentLocale, setCurrentLocale] = useState('en')
  const [isOpen, setIsOpen] = useState(false)

  React.useEffect(() => {
      const match = document.cookie.match(/(^| )PAYLOAD_LOCALE=([^;]+)/)
      if (match && match[2] === 'ar') {
          setCurrentLocale('ar')
      }
  }, [])

  const switchLanguage = (code: string) => {
      // Set cookie
      document.cookie = `PAYLOAD_LOCALE=${code}; path=/; max-age=31536000`
      // Refresh to apply
      router.refresh()
      setIsOpen(false)
  }

  return (
    <div className={cn("relative group", className)}>
        <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors text-foreground"
        >
            <Globe className="w-4 h-4" />
            <span>{currentLocale.toUpperCase()}</span>
            <ChevronDown className="w-3 h-3" />
        </button>
        
        {isOpen && (
            <div className="absolute top-full right-0 mt-2 min-w-[120px] bg-popover/95 backdrop-blur-sm shadow-xl border border-border rounded-xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10 z-50 p-1">
                {locales.map(l => (
                    <button
                        key={l.code}
                        onClick={() => switchLanguage(l.code)}
                        className={cn("w-full text-left px-4 py-2 text-sm text-popover-foreground hover:bg-muted hover:text-accent-foreground rounded-lg transition-colors flex justify-between", {
                            "bg-muted font-bold text-primary": currentLocale === l.code
                        })}
                    >
                        {l.label}
                    </button>
                ))}
            </div>
        )}
    </div>
  )
}
