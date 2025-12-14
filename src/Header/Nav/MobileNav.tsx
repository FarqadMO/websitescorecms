'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { Logo } from '@/components/Logo/Logo'

import { LanguageSwitcher } from '@/components/LanguageSwitcher'

export const MobileNav: React.FC<{ data: any, siteIdentity?: any }> = ({ data, siteIdentity }) => {
  const [isOpen, setIsOpen] = useState(false)
  const navItems = data?.navItems || []

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2.5 -mr-1 text-foreground hover:text-primary hover:bg-muted/50 rounded-lg transition-colors"
        aria-label="Open Menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-background border-l border-border shadow-2xl z-50 flex flex-col h-full"
            >
              <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
                <div className="relative w-[100px] md:w-[120px] h-[35px] md:h-[40px] flex items-center overflow-hidden">
                    <Logo loading="eager" priority="high" className="invert dark:invert-0" data={siteIdentity} />
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2.5 -mr-1 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 px-6 flex flex-col gap-6">
                {navItems.map((item: any, i: number) => {
                    const { link, submenu } = item
                    const hasSubmenu = submenu && submenu.length > 0

                    if (hasSubmenu) {
                        return (
                            <div key={i} className="flex flex-col gap-3">
                                <div className="font-semibold text-lg">{link.label}</div>
                                <div className="pl-4 flex flex-col gap-3 border-l-2 border-border/50">
                                    {submenu.map((subItem: any, j: number) => (
                                        <CMSLink
                                            key={j}
                                            {...subItem.link}
                                            appearance="link"
                                            className="text-muted-foreground hover:text-primary transition-colors block py-1"
                                            onClick={() => setIsOpen(false)}
                                        />
                                    ))}
                                </div>
                            </div>
                        )
                    }

                    return (
                        <CMSLink
                            key={i}
                            {...link}
                            appearance="link"
                            className="text-lg font-semibold hover:text-primary transition-colors block border-b border-border/50 pb-4 last:border-0"
                            onClick={() => setIsOpen(false)}
                        />
                    )
                })}
              </div>

              <div className="p-6 border-t border-border bg-muted/20 flex items-center justify-between">
                 <Link href="/search" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <span>Search</span>
                 </Link>
                 <LanguageSwitcher />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
