'use client'

import React from 'react'
import Link from 'next/link'
import { CMSLink } from '@/components/Link'
import { SearchIcon, ChevronDown } from 'lucide-react'
import { cn } from '@/utilities/ui'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

export const NavMenu: React.FC<{ navItems: any[] }> = ({ navItems }) => {
    return (
        <div className="flex items-center gap-6">
            {navItems.map((item: any, i: number) => {
                const { link, submenu } = item
                const hasSubmenu = submenu && submenu.length > 0
        
                if (hasSubmenu) {
                    return (
                        <div key={i} className="relative group z-50">
                            <div className="flex items-center gap-1 cursor-pointer py-2 text-sm font-medium transition-colors hover:text-primary text-foreground">
                                <CMSLink {...link} appearance="reference" className="!no-underline" />
                                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 text-muted-foreground" />
                            </div>
                            
                            <div className="absolute top-full -left-4 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                <div className="min-w-[240px] bg-popover/95 backdrop-blur-sm shadow-xl border border-border rounded-xl p-2 overflow-hidden ring-1 ring-black/5 dark:ring-white/10">
                                    {submenu.map((subItem: any, j: number) => (
                                        <CMSLink 
                                            key={j} 
                                            {...subItem.link} 
                                            appearance="link" 
                                            className="block w-full px-4 py-2.5 text-sm text-popover-foreground hover:bg-muted hover:text-accent-foreground rounded-lg transition-colors !no-underline" 
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )
                }
        
                return (
                    <CMSLink 
                        key={i} 
                        {...link} 
                        appearance="link" 
                        className="text-sm font-medium transition-colors hover:text-primary text-foreground !no-underline" 
                    />
                )
            })}
        </div>
    )
}

export const NavActions: React.FC = () => {
    return (
        <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <Link href="/search" className="text-muted-foreground hover:text-primary transition-colors p-2">
                <span className="sr-only">Search</span>
                <SearchIcon className="w-5 h-5" />
            </Link>
        </div>
    )
}

export const HeaderNav: React.FC<{ data: any; className?: string }> = ({ data, className }) => {
  const navItems = data?.navItems || []

  return (
    <nav className={cn("flex items-center gap-6", className)}>
      <NavMenu navItems={navItems} />
      
      <div className="h-6 w-px bg-border mx-2 hidden md:block" />

      <NavActions />
    </nav>
  )
}
